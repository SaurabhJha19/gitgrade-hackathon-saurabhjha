import { NextRequest, NextResponse } from "next/server";
import { fetchRepoData } from "@/app/lib/github/fetcher";
import { calculateHeuristicScore } from "@/app/lib/github/heuristics";
import { generateAIAnalysis } from "@/app/lib/ai/analyzer";

export async function POST(req: NextRequest) {
    try {
        const { url } = await req.json();

        // Basic validation
        if (!url || !url.includes("github.com")) {
            return NextResponse.json({ error: "Invalid GitHub URL" }, { status: 400 });
        }

        const parts = url.split("github.com/")[1].split("/");
        if (parts.length < 2) {
            return NextResponse.json({ error: "Invalid Repository Format" }, { status: 400 });
        }
        const [owner, repo] = parts;

        // 1. Fetch Data
        const repoData = await fetchRepoData(owner, repo);

        // 2. Calculate Score
        const scoreData = calculateHeuristicScore(repoData);

        // 3. AI Analysis
        const aiData = await generateAIAnalysis(repoData);

        return NextResponse.json({
            ...scoreData,
            ...aiData,
            stats: repoData.stats,
            metadata: repoData.metadata,
        });
    } catch (error: any) {
        console.error("Analysis Failed:", error);
        return NextResponse.json({ error: error.message || "Something went wrong" }, { status: 500 });
    }
}
