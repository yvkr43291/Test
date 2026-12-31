
const http = require("http");

const PORT = process.env.PORT || 3000;

const OWNER = "yvkr43291";
const REPO = "Test";
const WORKFLOW = "playwright-TS.yml";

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

    // Health check
    if (req.method === "GET" && req.url === "/") {
        res.writeHead(200);
        return res.end(JSON.stringify({
            success: true,
            message: "Playwright Backend is running"
        }));
    }

    // GitHub Actions dispatch
    if (req.method === "POST" && req.url === "/dispatch") {
        try {
            const token = process.env.GITHUB_TOKEN;

            if (!token) {
                throw new Error(
                    "GITHUB_TOKEN is missing in Render environment variables"
                );
            }

            let body = "";

            for await (const chunk of req) {
                body += chunk;
            }

            const data = JSON.parse(body);

            // Accept both frontend naming conventions
            const branch =
                data.branch_name || data.branch || "main";

            const testSuite =
                data.test_suite || data.testSuite || "BVT";

            const environment =
                data.environment || "Test";

            // Validate branch
            if (!["main", "KrishnTest"].includes(branch)) {
                res.writeHead(400);
                return res.end(JSON.stringify({
                    success: false,
                    error: "Invalid branch: " + branch
                }));
            }

            // Validate suite
            if (!["BVT", "Smoke", "Regression", "All"].includes(testSuite)) {
                res.writeHead(400);
                return res.end(JSON.stringify({
                    success: false,
                    error: "Invalid test suite: " + testSuite
                }));
            }

            console.log("Starting GitHub workflow dispatch");
            console.log("Branch:", branch);
            console.log("Test Suite:", testSuite);

            const githubResponse = await fetch(
                `https://api.github.com/repos/${OWNER}/${REPO}/actions/workflows/${WORKFLOW}/dispatches`,
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        Accept: "application/vnd.github+json",
                        "Content-Type": "application/json",
                        "X-GitHub-Api-Version": "2022-11-28"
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

            if (!githubResponse.ok) {
                const errorText = await githubResponse.text();

                console.error(
                    "GitHub API error:",
                    githubResponse.status,
                    errorText
                );

                res.writeHead(githubResponse.status);
                return res.end(JSON.stringify({
                    success: false,
                    status: githubResponse.status,
                    error: errorText
                }));
            }

            console.log("GitHub Actions triggered successfully");

            res.writeHead(202);
            return res.end(JSON.stringify({
                success: true,
                message: "GitHub Actions triggered successfully",
                branch,
                testSuite,
                environment
            }));

        } catch (error) {
            console.error("Backend error:", error);

            res.writeHead(500);
            return res.end(JSON.stringify({
                success: false,
                error: error.message
            }));
        }
    }

    res.writeHead(404);
    res.end(JSON.stringify({
        success: false,
        error: "Endpoint not found"
    }));
});

server.listen(PORT, () => {
    console.log(`Backend running on port ${PORT}`);
});
