
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
    origin: "https://yvkr43291.github.io"
}));

app.use(express.json());

const OWNER = "yvkr43291";
const REPO = "Test";
const WORKFLOW = "playwright-TS.yml";

const headers = {
    Accept: "application/vnd.github+json",
    Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
    "X-GitHub-Api-Version": "2022-11-28"
};

// Trigger BVT execution
app.post("/api/run-bvt", async (req, res) => {
    try {
        const {
            branch = "main",
            testSuite = "BVT",
            environment = "Test"
        } = req.body;

        if (!["main", "KrishnTest"].includes(branch)) {
            return res.status(400).json({
                error: "Invalid branch"
            });
        }

        if (!["BVT", "Smoke", "Regression", "All"].includes(testSuite)) {
            return res.status(400).json({
                error: "Invalid test suite"
            });
        }

        if (!["Development", "Test", "Production"].includes(environment)) {
            return res.status(400).json({
                error: "Invalid environment"
            });
        }

        const dispatchTime = new Date().toISOString();

        const response = await fetch(
            `https://api.github.com/repos/${OWNER}/${REPO}/actions/workflows/${WORKFLOW}/dispatches`,
            {
                method: "POST",
                headers,
                body: JSON.stringify({
                    ref: "main",
                    inputs: {
                        branch_name: branch,
                        test_suite: testSuite,
                        environment
                    }
                })
            }
        );

        if (!response.ok) {
            const error = await response.text();
            throw new Error(error);
        }

        res.status(202).json({
            success: true,
            message: "GitHub Actions execution triggered",
            dispatchTime,
            branch,
            testSuite,
            environment,
            actionsUrl: `https://github.com/${OWNER}/${REPO}/actions/workflows/${WORKFLOW}`
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Check latest workflow execution
app.get("/api/latest-run", async (req, res) => {
    try {
        const response = await fetch(
            `https://api.github.com/repos/${OWNER}/${REPO}/actions/workflows/${WORKFLOW}/runs?per_page=1`,
            { headers }
        );

        if (!response.ok) {
            throw new Error(await response.text());
        }

        const data = await response.json();
        const run = data.workflow_runs?.[0];

        if (!run) {
            return res.status(404).json({
                error: "No workflow execution found"
            });
        }

        res.json({
            runId: run.id,
            status: run.status,
            conclusion: run.conclusion,
            htmlUrl: run.html_url,
            branch: run.head_branch
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

app.listen(PORT, () => {
    console.log(`Playwright backend running on port ${PORT}`);
});
