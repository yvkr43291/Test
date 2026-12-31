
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

    // GitHub Actions workflow dispatch
    if (req.method === "POST" && req.url === "/dispatch") {
        try {
            const token = process.env.GITHUB_TOKEN;

            if (!token) {
                throw new Error("GITHUB_TOKEN is missing in Render");
            }

            let body = "";

            for await (const chunk of req) {
                body += chunk;
            }

            const data = JSON.parse(body);

            const branch = data.branch || "main";
            const testSuite = data.testSuite || "BVT";
            const environment = data.environment || "Test";

            if (!["main", "KrishnTest"].includes(branch)) {
                res.writeHead(400);
                return res.end(JSON.stringify({
                    success: false,
                    error: "Invalid branch"
                }));
            }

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
                const error = await githubResponse.text();

                console.error("GitHub API error:", error);

                res.writeHead(githubResponse.status);
                return res.end(JSON.stringify({
                    success: false,
                    error: error
                }));
            }

            res.writeHead(202);
            return res.end(JSON.stringify({
                success: true,
                message: "GitHub Actions triggered successfully",
                branch,
                testSuite
            }));

        } catch (error) {
            console.error("Dispatch error:", error);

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
