"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Loader2, GitBranch, Shield, FileText, CheckCircle, AlertTriangle, ArrowRight } from "lucide-react";
import clsx from "clsx";
import { DeepInsights } from "./components/DeepInsights";

interface AnalysisResult {
  score: number;
  details: {
    readme: string;
    tests: string;
    cicd: string;
    license: string;
    structure: string;
  };
  summary: string;
  roadmap: string[];
  metadata: {
    stars: number;
  };
  deepInsights: {
    codeQuality: "High" | "Medium" | "Low";
    applicability: string;
    maintainability: string;
  };
  stats: {
    commits: number;
    openPRs: number;
    branches: number;
    contributors: number;
    lastCommitDate: string;
  };
}

export default function Home() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState("");

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Analysis failed");
      setResult(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#343541] text-gray-100 flex flex-col items-center justify-center p-4 relative overflow-hidden font-sans">

      <div className="w-full max-w-3xl flex flex-col items-center z-10">

        {/* Header - ChatGPT Style (Centered, Simple) */}
        {!result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <h1 className="text-4xl font-bold tracking-tight text-white mb-8">
              Analyze your GitHub Repository
            </h1>
          </motion.div>
        )}

        {/* Input Area - Floats up when result is present */}
        <motion.div
          layout
          className={clsx(
            "w-full transition-all duration-500",
            result ? "fixed top-6 left-1/2 -translate-x-1/2 max-w-3xl px-4 z-50 py-2 sm:py-0" : "max-w-2xl px-4"
          )}
        >
          <form onSubmit={handleAnalyze} className="relative w-full shadow-2xl">
            <div className="relative flex items-center bg-[#40414f] rounded-xl border border-white/10 overflow-hidden focus-within:border-gray-500/50 transition-colors">
              <input
                type="text"
                placeholder="Enter your repo link"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="w-full bg-transparent border-none text-white px-6 py-4 text-base focus:outline-none placeholder-gray-400"
              />
              <button
                type="submit"
                disabled={loading || !url.trim()}
                className="absolute right-3 p-2 text-gray-400 hover:bg-[#545563] hover:text-white rounded-md transition-colors disabled:opacity-50 disabled:hover:bg-transparent"
              >
                {loading ? (
                  <Loader2 className="animate-spin w-5 h-5" />
                ) : (
                  <ArrowRight className="w-5 h-5" />
                )}
              </button>
            </div>
            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="text-red-400 text-sm mt-2 text-center"
              >
                {error}
              </motion.div>
            )}
          </form>
        </motion.div>

        {/* Results Area */}
        <AnimatePresence mode="wait">
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="w-full mt-24 pb-20 space-y-8"
            >
              {/* Score & Summary */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-1 bg-[#444654] p-6 rounded-lg border border-white/5 flex flex-col items-center justify-center text-center">
                  <div className="text-6xl font-bold text-emerald-400 mb-2">{result.score}</div>
                  <div className="text-sm text-gray-400 uppercase tracking-widest">Health Score</div>
                </div>
                <div className="md:col-span-2 bg-[#444654] p-6 rounded-lg border border-white/5 flex flex-col">
                  <h3 className="text-xl font-semibold mb-4 text-gray-200 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-emerald-400" /> Analysis Summary
                  </h3>
                  <div className="text-gray-300 leading-relaxed text-sm md:text-base flex-grow">
                    <TypewriterText text={result.summary} />
                  </div>
                </div>
              </div>

              {/* Deep Insights */}
              <DeepInsights stats={result.stats} insights={result.deepInsights} />

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <StatItem label="Tests" value={result.details.tests} icon={Shield} good={result.details.tests === "Present"} />
                <StatItem label="CI/CD" value={result.details.cicd} icon={GitBranch} good={result.details.cicd === "Present"} />
                <StatItem label="License" value={result.details.license} icon={CheckCircle} good={result.details.license === "Present"} />
                <StatItem label="Readme" value={result.details.readme} icon={FileText} good={result.details.readme !== "Poor" && result.details.readme !== "Missing"} />
              </div>

              {/* Roadmap */}
              <div className="bg-[#444654] p-6 rounded-lg border border-white/5">
                <h3 className="text-xl font-semibold mb-6 text-gray-200 flex items-center gap-2">
                  <ArrowRight className="w-5 h-5 text-blue-400" /> Improvement Roadmap
                </h3>
                <div className="grid grid-cols-1 gap-4">
                  {result.roadmap.map((step, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + (i * 0.1) }}
                      className="group flex gap-4 p-4 rounded-lg bg-[#343541] border border-white/5 hover:border-white/10 hover:bg-[#3e3f4b] transition-all cursor-default"
                    >
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#444654] group-hover:bg-[#505260] flex items-center justify-center font-mono text-sm text-gray-400 transition-colors">
                        {i + 1}
                      </div>
                      <p className="text-gray-300 pt-1 text-sm md:text-base group-hover:text-gray-100 transition-colors">{step}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </main>
  );
}

function StatItem({ label, value, icon: Icon, good }: any) {
  return (
    <div className="bg-[#444654] p-4 rounded-lg flex flex-col items-center text-center border border-white/5">
      <Icon className={clsx("w-6 h-6 mb-2", good ? "text-emerald-400" : "text-gray-400")} />
      <span className="text-xs text-gray-400 uppercase tracking-widest mb-1">{label}</span>
      <span className={clsx("font-semibold text-sm", good ? "text-gray-200" : "text-gray-500")}>
        {value}
      </span>
    </div>
  )
}

function TypewriterText({ text }: { text: string }) {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    setDisplayedText("");
    let i = 0;
    const intervalId = setInterval(() => {
      setDisplayedText((prev) => prev + text.charAt(i));
      i++;
      if (i >= text.length) clearInterval(intervalId);
    }, 20); // Typing speed

    return () => clearInterval(intervalId);
  }, [text]);

  return <span>{displayedText}</span>;
}
