
const express = require("express");
const cors = require("cors");
const AdmZip = require("adm-zip");

const app = express();
const PORT = process.env.PORT || 3000;

const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const GITHUB_REPOSITORY =
  process.env.GITHUB_REPOSITORY || "yvkr43291/Test";
const WORKFLOW_FILE =
  process.env.WORKFLOW_FILE || "playwright-TS.yml";

const FRONTEND_ORIGIN =
  process.env.FRONTEND_ORIGIN || "https://yvkr43291.github.io";

app.use(cors({
  origin(origin, callback) {
    if (!origin || origin === FRONTEND_ORIGIN) {
      return callback(null, true);
    }
    return callback(new Error(`CORS blocked origin: ${origin}`));
  }
}));

app.use(express.json());

let lastDispatch = null;

// GitHub API helper
async function githubRequest(path, options = {}) {
  if (!GITHUB_TOKEN) {
    throw new Error("GITHUB_TOKEN is not configured.");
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
    const details = await response.text();
    throw new Error(
      `GitHub API ${response.status}: ${details}`
    );
  }

  if (response.status === 204) return null;

  return response.json();
}

// Backend health check
app.get("/", (req, res) => {
  res.json({
    message: "Playwright chatbot backend is running."
  });
});

app.get("/health", (req, res) => {
  res.json({
    ok: true,
    repository: GITHUB_REPOSITORY
  });
});

// Trigger GitHub Actions
app.post("/api/run-bvt", async (req, res) => {
  const branch =
    req.body.branch || req.body.branch_name || "main";

  const testSuite =
    req.body.testSuite || req.body.test_suite || "BVT";

  const environment = req.body.environment || "Test";

  const allowedBranches = ["main", "KrishnTest"];
  const allowedSuites = [
    "Smoke",
    "BVT",
    "Regression",
    "All"
  ];
  const allowedEnvironments = [
    "Development",
    "Test",
    "Production"
  ];

  if (!allowedBranches.includes(branch)) {
    return res.status(400).json({
      error: `Invalid branch: ${branch}`
    });
  }

  if (!allowedSuites.includes(testSuite)) {
    return res.status(400).json({
      error: `Invalid test suite: ${testSuite}`
    });
  }

  if (!allowedEnvironments.includes(environment)) {
    return res.status(400).json({
      error: `Invalid environment: ${environment}`
    });
  }

  try {
    const dispatchedAt = new Date().toISOString();

    await githubRequest(
      `/repos/${GITHUB_REPOSITORY}/actions/workflows/${WORKFLOW_FILE}/dispatches`,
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
      dispatchedAt,
      workflowUrl:
        `https://github.com/${GITHUB_REPOSITORY}/actions/workflows/${WORKFLOW_FILE}`
    };

    res.status(202).json({
      success: true,
      message: `${testSuite} execution requested.`,
      ...lastDispatch
    });

  } catch (error) {
    console.error("Workflow dispatch failed:", error);

    res.status(502).json({
      error: error.message
    });
  }
});

// Get latest execution status and test results
app.get("/api/latest-run", async (req, res) => {
  if (!lastDispatch) {
    return res.status(404).json({
      message: "No execution requested yet."
    });
  }

  try {
    const {
      branch,
      dispatchedAt,
      testSuite,
      environment
    } = lastDispatch;

    const query = new URLSearchParams({
      event: "workflow_dispatch",
      branch,
      per_page: "10"
    });

    const runsData = await githubRequest(
      `/repos/${GITHUB_REPOSITORY}/actions/workflows/${WORKFLOW_FILE}/runs?${query}`
    );

    const dispatchTime =
      new Date(dispatchedAt).getTime();

    const run = (runsData.workflow_runs || []).find(
      item =>
        item.head_branch === branch &&
        new Date(item.created_at).getTime() >=
          dispatchTime - 15000
    );

    if (!run) {
      return res.status(202).json({
        status: "queued",
        conclusion: null,
        message: "Waiting for GitHub Actions run.",
        branch,
        testSuite,
        environment
      });
    }

    const result = {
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
      return res.json(result);
    }

    // Download Playwright JSON artifact
    const artifactsData = await githubRequest(
      `/repos/${GITHUB_REPOSITORY}/actions/runs/${run.id}/artifacts?per_page=100`
    );

    const artifact =
      (artifactsData.artifacts || []).find(
        item =>
          item.name === "playwright-results" &&
          !item.expired
      );

    if (!artifact) {
      return res.json({
        ...result,
        resultsAvailable: false,
        message: "playwright-results artifact not found."
      });
    }

    const zipResponse = await fetch(
      `https://api.github.com/repos/${GITHUB_REPOSITORY}/actions/artifacts/${artifact.id}/zip`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          Authorization: `Bearer ${GITHUB_TOKEN}`,
          "X-GitHub-Api-Version": "2022-11-28"
        }
      }
    );

    if (!zipResponse.ok) {
      throw new Error(
        `Artifact download failed: ${zipResponse.status}`
      );
    }

    const zipBuffer = Buffer.from(
      await zipResponse.arrayBuffer()
    );

    const zip = new AdmZip(zipBuffer);

    const jsonEntry = zip.getEntries().find(
      entry =>
        !entry.isDirectory &&
        entry.entryName.toLowerCase().endsWith("results.json")
    );

    if (!jsonEntry) {
      return res.json({
        ...result,
        resultsAvailable: false,
        message: "results.json not found inside artifact."
      });
    }

    const report = JSON.parse(
      jsonEntry.getData().toString("utf8")
    );

    const stats = report.stats || {};

    const passedNormally = Number(stats.expected || 0);
    const flaky = Number(stats.flaky || 0);
    const failed = Number(stats.unexpected || 0);
    const skipped = Number(stats.skipped || 0);

    res.json({
      ...result,
      resultsAvailable: true,
      total:
        passedNormally + flaky + failed + skipped,
      passed: passedNormally + flaky,
      passedNormally,
      flaky,
      failed,
      skipped
    });

  } catch (error) {
    console.error("Result retrieval failed:", error);

    res.status(502).json({
      error: error.message
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(
    `Playwright chatbot backend running on port ${PORT}`
  );
});
