import { RepoDetails } from "./fetcher";

export interface ScoreBreakdown {
    score: number;
    details: {
        readme: "Excellent" | "Good" | "Fair" | "Poor" | "Missing";
        tests: "Present" | "Missing";
        cicd: "Present" | "Missing";
        license: "Present" | "Missing";
        structure: "Standard" | "Messy" | "Minimal" | "Complex";
    };
}

export function calculateHeuristicScore(data: RepoDetails): ScoreBreakdown {
    let score = 0;
    const details: ScoreBreakdown["details"] = {
        readme: "Missing",
        tests: "Missing",
        cicd: "Missing",
        license: "Missing",
        structure: "Minimal", // Default assumption for small repos
    };

    // README
    if (data.readme) {
        if (data.readme.length > 2000) {
            score += 30;
            details.readme = "Excellent";
        } else if (data.readme.length > 1000) {
            score += 20;
            details.readme = "Good";
        } else if (data.readme.length > 200) {
            score += 10;
            details.readme = "Fair";
        } else {
            score += 5;
            details.readme = "Poor";
        }
    }

    // Tests
    if (data.hasTests) {
        score += 25;
        details.tests = "Present";
    }

    // CI/CD
    if (data.hasCiCd) {
        score += 15;
        details.cicd = "Present";
    }

    // License
    if (data.hasLicense) {
        score += 10;
        details.license = "Present";
    }

    // Structure / Files
    // Base points for having content
    if (data.structure.length > 0) {
        score += 20; // Base score for just existing
    }

    // Bonus for structured file organization
    if (data.structure.length > 5) {
        score += 10;
    }

    return {
        score: Math.min(score, 100),
        details,
    };
}
