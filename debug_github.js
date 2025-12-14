const { Octokit } = require("octokit");

async function run() {
    const octokit = new Octokit();
    const owner = "SaurabhJha19";
    const repo = "Drone-Simulation-Route-Optimization";

    console.log(`Fetching ${owner}/${repo}...`);
    try {
        const { data: repoData } = await octokit.rest.repos.get({ owner, repo });
        console.log("Repo Data:", {
            stars: repoData.stargazers_count,
            branch: repoData.default_branch,
            language: repoData.language,
        });

        const { data: treeData } = await octokit.rest.git.getTree({
            owner,
            repo,
            tree_sha: repoData.default_branch,
            recursive: "1",
        });
        console.log("Tree Files:", treeData.tree.length);
        console.log("First 5 files:", treeData.tree.slice(0, 5).map(i => i.path));
    } catch (e) {
        console.error("Error:", e);
    }
}

run();
