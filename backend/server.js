{
    method: "POST",
    headers: {
      "Accept": "application/vnd.github+json",
      "Authorization": `Bearer ${process.env.GITHUB_TOKEN}`,
      "X-GitHub-Api-Version": "2022-11-28"
    },
    body: JSON.stringify({
      ref: "main",
      inputs: {
        branch_name: "main",
        test_suite: "BVT",
        environment: "Test"
      }
    })
  }
);

if (!response.ok) {
  throw new Error(await response.text());
}