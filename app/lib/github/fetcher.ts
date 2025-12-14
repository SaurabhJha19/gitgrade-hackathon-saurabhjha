import { Octokit } from "octokit";

export const octokit = new Octokit({
    auth: process.env.GITHUB_TOKEN,
});

export interface RepoDetails {
    name: string;
    owner: string;
    structure: string[];
    readme: string | null;
    fileExtensions: Record<string, number>;
    hasTests: boolean;
    hasCiCd: boolean;
    hasLicense: boolean;
    stats: {
        commits: number; // Approximate (e.g. last 100 limit or from header if available)
        openPRs: number;
        branches: number;
        contributors: number; // specific number
        lastCommitDate: string;
    }
    metadata: {
        stars: number;
        forks: number;
        openIssues: number;
        description: string | null;
        language: string | null;
        defaultBranch: string;
    };
}

export async function fetchRepoData(owner: string, repo: string): Promise<RepoDetails> {
    const { data: repoData } = await octokit.rest.repos.get({ owner, repo });
    const { data: treeData } = await octokit.rest.git.getTree({
        owner,
        repo,
        tree_sha: repoData.default_branch,
        recursive: "1",
    });

    const structure = treeData.tree.map((item) => item.path).filter((p): p is string => !!p);
    console.log(`DEBUG: Fetched ${structure.length} files for ${owner}/${repo}`);
    if (structure.length > 0) console.log("DEBUG Example files:", structure.slice(0, 5));

    // Basic Heuristics
    const fileExtensions: Record<string, number> = {};
    let hasTests = false;
    let hasCiCd = false;

    structure.forEach((path) => {
        const ext = path.split(".").pop();
        if (ext) {
            fileExtensions[ext] = (fileExtensions[ext] || 0) + 1;
        }
        const lower = path.toLowerCase();
        if (lower.includes("test") || lower.includes("spec") || lower.startsWith("__tests__")) hasTests = true;
        if (lower.startsWith(".github/workflows") || lower.includes("circleci") || lower.includes("travis")) hasCiCd = true;
    });

    // Try to fetch README
    let readme: string | null = null;
    try {
        const { data: readmeData } = await octokit.rest.repos.getReadme({ owner, repo });
        readme = Buffer.from(readmeData.content, "base64").toString("utf-8");
    } catch (e) {
        console.log("No README found or error fetching it.");
    }

    // Fetch additional stats
    let commitsCount = 0;
    let lastCommitDate = "";
    let openPRs = 0;
    let branches = 0;
    let contributors = 0;

    try {
        const [commitsRes, prsRes, branchesRes, contribRes] = await Promise.all([
            octokit.rest.repos.listCommits({ owner, repo, per_page: 1 }),
            octokit.rest.pulls.list({ owner, repo, state: "open", per_page: 1 }),
            octokit.rest.repos.listBranches({ owner, repo, per_page: 1 }), // Just to get a rough idea or we need to iterate for count. Api doesn't give total count directly easily without header hacking.
            octokit.rest.repos.listContributors({ owner, repo, per_page: 1, anon: "true" })
        ]);

        // Attempting to extract counts from Link headers or fallbacks
        // Note: GitHub API doesn't always return total counts in headers for all endpoints. 
        // For hackathon/MVP, we'll use a different trick or accpet we might just get "N+" or recent.
        // Actually, for commits, we can use the size of the array if we fetched more, but to be efficient we fetched 1.
        // We can check 'link' header for last page to estimate count.

        const extractCountFromLink = (linkHeader: string | undefined): number | null => {
            if (!linkHeader) return null;
            const matches = linkHeader.match(/page=(\d+)>; rel="last"/);
            return matches ? parseInt(matches[1]) : null;
        };

        // Commits count
        // For accurate commit count, checking the first parent of the last commit or using `link` header
        // `listCommits` link header works for repo size < reasonable limit.

        // Retry commits with a slightly better strategy if needed, but for now:
        const commitsPageCount = extractCountFromLink(commitsRes.headers.link);
        commitsCount = commitsPageCount ? commitsPageCount * 1 : (commitsRes.data.length > 0 ? 1 : 0); // This is extremely rough (page count * per_page). If per_page is 1, then page count IS the item count.

        if (commitsRes.data.length > 0) {
            lastCommitDate = commitsRes.data[0].commit.author?.date || "";
        }

        // PRs
        const prsPageCount = extractCountFromLink(prsRes.headers.link);
        openPRs = prsPageCount ? prsPageCount : (prsRes.data.length > 0 ? 1 : 0);

        // Branches
        const branchesPageCount = extractCountFromLink(branchesRes.headers.link);
        branches = branchesPageCount ? branchesPageCount : (branchesRes.data.length > 0 ? 1 : 0);

        // Contributors
        const contribPageCount = extractCountFromLink(contribRes.headers.link);
        contributors = contribPageCount ? contribPageCount : (contribRes.data.length > 0 ? 1 : 0);

    } catch (e) {
        console.log("Error fetching deep stats:", e);
    }

    return {
        name: repo,
        owner,
        structure,
        readme,
        fileExtensions,
        hasTests,
        hasCiCd,
        hasLicense: !!repoData.license,
        stats: {
            commits: commitsCount,
            openPRs,
            branches,
            contributors,
            lastCommitDate
        },
        metadata: {
            stars: repoData.stargazers_count,
            forks: repoData.forks_count,
            openIssues: repoData.open_issues_count,
            description: repoData.description,
            language: repoData.language,
            defaultBranch: repoData.default_branch,
        },
    };
}
