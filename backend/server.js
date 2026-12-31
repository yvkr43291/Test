
const express = require("express");
const cors = require("cors");
const AdmZip = require("adm-zip");

const app = express();
const PORT = process.env.PORT || 3000;

const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const REPOSITORY =
  process.env.GITHUB_REPOSITORY || "yvkr43291/Test";
const WORKFLOW_FILE =
  process.env.WORKFLOW_FILE || "playwright-TS.yml";

const FRONTEND_ORIGIN =
  process.env.FRONTEND_ORIGIN || "https://yvkr43291.github.io";

app.use(cors({
  origin: FRONTEND_ORIGIN
}));

app.use(express.json());

let lastDispatch = null;

async function githubRequest(path, options = {}) {
  if (!GITHUB_TOKEN) {
    throw new Error("GITHUB_TOKEN is missing in Render environment variables.");
  }

  const response = await fetch(
    `https://api.github.com${path}`,
    {
      ...options,
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${GITHUB_TOKEN}`,
        "X-GitHub-Api-Version": "2022-11-28",
        ...(options.headers || {})
      }
    }
  );

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(
      `GitHub API error ${response.status}: ${errorText}`
    );
  }

  if (response.status === 204) return null;

  return response.json();
}

// Health check
app.get("/", (req, res) => {
  res.json({
    message: "Playwright Chatbot Backend is running"
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    repository: REPOSITORY
  });
});

// Trigger Playwright workflow
app.post("/api/run-bvt", async (req, res) => {
  try {
    const branch =
      req.body.branch || req.body.branch_name || "main";

    const testSuite =
      req.body.testSuite || req.body.test_suite || "BVT";

    const environment =
      req.body.environment || "Test";

    const validBranches = ["main", "KrishnTest"];
    const validSuites = [
      "Smoke",
      "BVT",
      "Regression",
      "All"
    ];
    const validEnvironments = [
      "Development",
      "Test",
      "Production"
    ];

    if (!validBranches.includes(branch)) {
      return res.status(400).json({
        error: "Invalid branch"
      });
    }

    if (!validSuites.includes(testSuite)) {
      return res.status(400).json({
        error: "Invalid test suite"
      });
    }

    if (!validEnvironments.includes(environment)) {
      return res.status(400).json({
        error: "Invalid environment"
      });
    }

    const dispatchedAt = new Date().toISOString();

    await githubRequest(
      `/repos/${REPOSITORY}/actions/workflows/${WORKFLOW_FILE}/dispatches`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ref: branch,
          inputs: {
            branch_name: branch,
            test_suite: testSuite,
            environment: environment
          }
        })
      }
    );

    lastDispatch = {
      branch,
      testSuite,
      environment,
      dispatchedAt
    };

    res.status(202).json({
      success: true,
      message: `${testSuite} tests have been triggered.`,
      branch,
      testSuite,
      environment,
      dispatchedAt,
      workflowUrl:
        `https://github.com/${REPOSITORY}/actions/workflows/${WORKFLOW_FILE}`
    });

  } catch (error) {
    console.error("Workflow trigger error:", error);

    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get execution status and JSON test results
app.get("/api/latest-run", async (req, res) => {
  try {
    if (!lastDispatch) {
      return res.status(404).json({
        message: "No test execution has been requested yet."
      });
    }

    const {
      branch,
      testSuite,
      environment,
      dispatchedAt
    } = lastDispatch;

    const query = new URLSearchParams({
      event: "workflow_dispatch",
      branch,
      per_page: "20"
    });

    const runsData = await githubRequest(
      `/repos/${REPOSITORY}/actions/workflows/${WORKFLOW_FILE}/runs?${query}`
    );

    const dispatchTimestamp =
      new Date(dispatchedAt).getTime();

    const run = (runsData.workflow_runs || []).find(item =>
      item.head_branch === branch &&
      new Date(item.created_at).getTime() >=
        dispatchTimestamp - 20000
    );

    if (!run) {
      return res.status(202).json({
        status: "queued",
        message: "Waiting for GitHub Actions to start...",
        branch,
        testSuite,
        environment
      });
    }

    const runDetails = {
      runId: run.id,
      runNumber: run.run_number,
      status: run.status,
      conclusion: run.conclusion,
      branch: run.head_branch,
      testSuite,
      environment,
      htmlUrl: run.html_url
    };

    if (run.status !== "completed") {
      return res.json(runDetails);
    }

    // Find the JSON results artifact
    const artifactsData = await githubRequest(
      `/repos/${REPOSITORY}/actions/runs/${run.id}/artifacts?per_page=100`
    );

    const artifact = (artifactsData.artifacts || []).find(item =>
      item.name === "playwright-results" &&
      !item.expired
    );

    if (!artifact) {
      return res.json({
        ...runDetails,
        resultsAvailable: false,
        message: "Playwright JSON results artifact is not available."
      });
    }

    // Download artifact ZIP
    const artifactResponse = await fetch(
      `https://api.github.com/repos/${REPOSITORY}/actions/artifacts/${artifact.id}/zip`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          Authorization: `Bearer ${GITHUB_TOKEN}`,
          "X-GitHub-Api-Version": "2022-11-28"
        }
      }
    );

    if (!artifactResponse.ok) {
      throw new Error(
        `Artifact download failed: ${artifactResponse.status}`
      );
    }

    const zipBuffer = Buffer.from(
      await artifactResponse.arrayBuffer()
    );

    const zip = new AdmZip(zipBuffer);

    const jsonFile = zip.getEntries().find(entry =>
      !entry.isDirectory &&
      entry.entryName.endsWith("results.json")
    );

    if (!jsonFile) {
      return res.json({
        ...runDetails,
        resultsAvailable: false,
        message: "results.json was not found in the artifact."
      });
    }

    const report = JSON.parse(
      jsonFile.getData().toString("utf8")
    );

    const stats = report.stats || {};

    const passed = Number(stats.expected || 0);
    const failed = Number(stats.unexpected || 0);
    const flaky = Number(stats.flaky || 0);
    const skipped = Number(stats.skipped || 0);

    const total = passed + failed + flaky + skipped;

    return res.json({
      ...runDetails,
      resultsAvailable: true,
      total,
      passed,
      failed,
      flaky,
      skipped
    });

  } catch (error) {
    console.error("Result retrieval error:", error);

    res.status(500).json({
      error: error.message
    });
  }
});

// Start backend
app.listen(PORT, () => {
  console.log(
    `Playwright backend running on port ${PORT}`
  );
});
