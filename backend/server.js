```javascript
const http = require("http");

const PORT = process.env.PORT || 3000;

const OWNER = "yvkr43291";
const REPO = "Test";
const WORKFLOW = "playwright-TS.yml";

const API = `https://api.github.com/repos/${OWNER}/${REPO}`;

function send(res, status, data) {
    res.writeHead(status);
    res.end(JSON.stringify(data));
}

function getHeaders() {
    const token = process.env.GITHUB_TOKEN;

    if (!token) {
        throw new Error("GITHUB_TOKEN is missing in Render");
    }

    return {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28"
    };
}

async function githubGet(url) {
    const response = await fetch(url, {
        headers: getHeaders()
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            `GitHub API ${response.status}: ${
                data.message || "Request failed"
            }`
        );
    }

    return data;
}

// Find the newly dispatched workflow run
async function waitForWorkflowRun(branch, startedAt) {

    const url =
        `${API}/actions/workflows/${WORKFLOW}/runs` +
        `?branch=${encodeURIComponent(branch)}` +
        `&event=workflow_dispatch&per_page=20`;

    for (let attempt = 1; attempt <= 15; attempt++) {

        console.log(
            `Searching workflow run... ${attempt}/15`
        );

        const data = await githubGet(url);

        const run = data.workflow_runs.find(run =>
            run.head_branch === branch &&
            run.event === "workflow_dispatch" &&
            new Date(run.created_at).getTime() >= startedAt - 15000
        );

        if (run) {
            console.log("Workflow run found:", run.id);
            return run;
        }

        await new Promise(resolve =>
            setTimeout(resolve, 2000)
        );
    }

    return null;
}

const server = http.createServer(async (req, res) => {

    res.setHeader(
        "Access-Control-Allow-Origin",
        "https://yvkr43291.github.io"
    );

    res.setHeader(
        "Access-Control-Allow-Methods",
        "GET, POST, OPTIONS"
    );

    res.setHeader(
        "Access-Control-Allow-Headers",
        "Content-Type"
    );

    if (req.method === "OPTIONS") {
        res.writeHead(204);
        return res.end();
    }

    res.setHeader("Content-Type", "application/json");

    try {

        // 1. Health check
        if (req.method === "GET" && req.url === "/") {
            return send(res, 200, {
                success: true,
                message: "Playwright Backend is running"
            });
        }

        // 2. Trigger GitHub Actions
        if (req.method === "POST" && req.url === "/dispatch") {

            let body = "";

            for await (const chunk of req) {
                body += chunk;
            }

            const data = JSON.parse(body);

            const branch =
                data.branch_name || data.branch || "main";

            const testSuite =
                data.test_suite || data.testSuite || "BVT";

            const environment = data.environment || "Test";

            if (!["main", "KrishnTest"].includes(branch)) {
                return send(res, 400, {
                    success: false,
                    error: "Invalid branch"
                });
            }

            if (!["BVT", "Smoke", "Regression", "All"].includes(testSuite)) {
                return send(res, 400, {
                    success: false,
                    error: "Invalid test suite"
                });
            }

            // Capture time before dispatch
            const startedAt = Date.now();

            console.log("Starting workflow dispatch...");
            console.log("Branch:", branch);
            console.log("Suite:", testSuite);

            // Trigger GitHub workflow
            const response = await fetch(
                `${API}/actions/workflows/${WORKFLOW}/dispatches`,
                {
                    method: "POST",
                    headers: {
                        ...getHeaders(),
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        ref: branch,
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

                return send(res, response.status, {
                    success: false,
                    error
                });
            }

            console.log("GitHub dispatch accepted.");

            // Wait until GitHub registers the workflow run
            const run = await waitForWorkflowRun(
                branch,
                startedAt
            );

            if (!run) {
                return send(res, 202, {
                    success: true,
                    runFound: false,
                    message:
                        "Workflow accepted, but run is not visible yet. Retry GET /runs.",
                    branch,
                    testSuite,
                    environment
                });
            }

            // Return actual workflow run information
            return send(res, 200, {
                success: true,
                runFound: true,
                message: "Playwright workflow started successfully",
                suite: testSuite,
                branch,
                environment,
                run: {
                    id: run.id,
                    name: run.name,
                    status: run.status,
                    conclusion: run.conclusion,
                    html_url: run.html_url,
                    created_at: run.created_at
                }
            });
        }

        // 3. Get recent workflow runs
        if (req.method === "GET" && req.url === "/runs") {

            const data = await githubGet(
                `${API}/actions/workflows/${WORKFLOW}/runs?per_page=10`
            );

            return send(res, 200, {
                success: true,
                total: data.total_count,
                runs: data.workflow_runs.map(run => ({
                    id: run.id,
                    name: run.name,
                    event: run.event,
                    status: run.status,
                    conclusion: run.conclusion,
                    branch: run.head_branch,
                    created_at: run.created_at,
                    updated_at: run.updated_at,
                    html_url: run.html_url
                }))
            });
        }

        // 4. Get specific workflow run
        const runMatch = req.url.match(/^\/runs\/(\d+)$/);

        if (req.method === "GET" && runMatch) {

            const runId = runMatch[1];

            const data = await githubGet(
                `${API}/actions/runs/${runId}`
            );

            return send(res, 200, {
                success: true,
                run: {
                    id: data.id,
                    status: data.status,
                    conclusion: data.conclusion,
                    branch: data.head_branch,
                    created_at: data.created_at,
                    updated_at: data.updated_at,
                    html_url: data.html_url
                }
            });
        }

        // 5. Get jobs for a specific run
        const jobsMatch =
            req.url.match(/^\/runs\/(\d+)\/jobs$/);

        if (req.method === "GET" && jobsMatch) {

            const runId = jobsMatch[1];

            const data = await githubGet(
                `${API}/actions/runs/${runId}/jobs`
            );

            return send(res, 200, {
                success: true,
                jobs: data.jobs.map(job => ({
                    id: job.id,
                    name: job.name,
                    status: job.status,
                    conclusion: job.conclusion,
                    started_at: job.started_at,
                    completed_at: job.completed_at
                }))
            });
        }

        // 6. Invalid endpoint
        return send(res, 404, {
            success: false,
            error: "Endpoint not found"
        });

    } catch (error) {

        console.error("Backend error:", error);

        return send(res, 500, {
            success: false,
            error: error.message
        });
    }
});

server.listen(PORT, () => {
    console.log(`Backend running on port ${PORT}`);
});