import { GoogleGenerativeAI } from "@google/generative-ai";
import { RepoDetails } from "../github/fetcher";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export interface AIAnalysis {
    summary: string;
    roadmap: string[];
    deepInsights: {
        codeQuality: "High" | "Medium" | "Low";
        applicability: string;
        maintainability: string;
    };
}

export async function generateAIAnalysis(repo: RepoDetails): Promise<AIAnalysis> {
    if (!process.env.GEMINI_API_KEY) {
        return {
            summary: "AI Analysis unavailable (API Key missing).",
            roadmap: ["Add an API Key to see personalized recommendations."],
            deepInsights: {
                codeQuality: "Low",
                applicability: "Unknown (API Missing)",
                maintainability: "Unknown (API Missing)"
            }
        };
    }

    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const prompt = `
    Analyze this GitHub repository based on its metadata and structure.
    
    Repository: ${repo.owner}/${repo.name}
    Metadata: ${JSON.stringify(repo.metadata)}
    Stats: ${JSON.stringify(repo.stats)}
    Structure (Partial): ${repo.structure.slice(0, 100).join(", ")}
    Has Tests: ${repo.hasTests}
    Has CI/CD: ${repo.hasCiCd}
    
    Act as a senior software engineer reviewing a candidate's project.
    1. Write a concise, specific summary (approx 2-3 sentences).
    2. Provide 3-5 high-impact roadmap recommendations.
    3. Evaluate "Deep Insights":
        - Code Quality: High, Medium, or Low (based on structure, tests, linter config).
        - Applicability: Is this a real-world tool, a toy project, or a library?
        - Maintainability: Comment on commit frequency/consistency (Last commit: ${repo.stats?.lastCommitDate}) and contribution health.
    
    Return the response as JSON with keys: "summary" (string), "roadmap" (string[]), and "deepInsights" ({ codeQuality: string, applicability: string, maintainability: string }).
  `;

    try {
        const result = await model.generateContent(prompt);
        const text = result.response.text();
        const jsonStr = text.replace(/```json/g, "").replace(/```/g, "").trim();
        return JSON.parse(jsonStr);
    } catch (error: any) {
        console.error("AI Generation Error:", error.message);
        return generateFallbackAnalysis(repo);
    }
}

function generateFallbackAnalysis(repo: RepoDetails): AIAnalysis {
    const roadmap: string[] = [];

    // Improved Fallback Summary
    let summary = "";
    if (repo.metadata.description) {
        summary = `The repository "${repo.name}" is described as: "${repo.metadata.description}". `;
    } else {
        summary = `"${repo.name}" is a ${repo.metadata.language || "software"} repository. `;
    }

    if (repo.structure.length < 5) {
        summary += "It appears to be a small prototype or script collection with minimal structure.";
        roadmap.push("Expand the project structure (separate src/ and tests/).");
    } else {
        summary += "It has a standard project structure.";
    }

    if (!repo.hasTests) {
        summary += " Automated testing is currently missing.";
        roadmap.push("Add unit tests (e.g., Jest, PyTest) to verify functionality.");
    }

    if (!repo.hasCiCd) {
        roadmap.push("Set up GitHub Actions for CI/CD to automate checks.");
    }

    if (!repo.readme || repo.readme.length < 200) {
        roadmap.push("Enhance the README with installation and usage instructions.");
    }

    // Always ensure at least 3 items
    if (roadmap.length < 3) {
        roadmap.push("Add code comments and documentation for better maintainability.");
        roadmap.push("Check for and resolve any linting errors.");
    }

    return {
        summary: summary.trim(),
        roadmap: roadmap.slice(0, 5),
        deepInsights: {
            codeQuality: repo.hasTests ? "Medium" : "Low",
            applicability: "Prototype or Learning Project (Fallback)",
            maintainability: `Commits: ${repo.stats?.commits || "Unknown"}. Last: ${repo.stats?.lastCommitDate || "Unknown"}.`
        }
    };
}
