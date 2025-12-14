import React from 'react';
import { Activity, GitBranch, GitPullRequest, Users, ShieldCheck, Zap, Heart } from 'lucide-react';
import { AIAnalysis } from '@/app/lib/ai/analyzer';
import { RepoDetails } from '@/app/lib/github/fetcher';

interface DeepInsightsProps {
    stats: RepoDetails['stats'];
    insights: AIAnalysis['deepInsights'];
}

export function DeepInsights({ stats, insights }: DeepInsightsProps) {
    if (!stats || !insights) return null;

    return (
        <div className="mt-8 space-y-6">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent flex items-center gap-2">
                <Activity className="w-6 h-6 text-purple-400" />
                Deep Insights
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Repo Activity Stats */}
                <div className="p-4 bg-white/5 border border-white/10 rounded-xl space-y-2 backdrop-blur-sm hover:border-white/20 transition-all">
                    <div className="flex items-center gap-2 text-gray-400 mb-2">
                        <GitBranch className="w-4 h-4" />
                        <span className="text-sm font-medium">Project Health</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-gray-300">Branches</span>
                        <span className="font-mono text-xl">{stats.branches}</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-gray-300">Open PRs</span>
                        <span className="font-mono text-xl">{stats.openPRs}</span>
                    </div>
                </div>

                {/* Contribution Stats */}
                <div className="p-4 bg-white/5 border border-white/10 rounded-xl space-y-2 backdrop-blur-sm hover:border-white/20 transition-all">
                    <div className="flex items-center gap-2 text-gray-400 mb-2">
                        <Users className="w-4 h-4" />
                        <span className="text-sm font-medium">Community & Activity</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-gray-300">Contributors</span>
                        <span className="font-mono text-xl">{stats.contributors === 0 ? "1+" : stats.contributors}</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-gray-300">Last Commit</span>
                        <span className="text-xs text-gray-400 text-right">
                            {stats.lastCommitDate ? new Date(stats.lastCommitDate).toLocaleDateString() : "Unknown"}
                        </span>
                    </div>
                </div>

                {/* AI Quality Metrics */}
                <div className="p-4 bg-white/5 border border-white/10 rounded-xl space-y-3 backdrop-blur-sm hover:border-white/20 transition-all">
                    <div className="flex items-center gap-2 text-gray-400 mb-1">
                        <ShieldCheck className="w-4 h-4" />
                        <span className="text-sm font-medium">AI Quality Assessment</span>
                    </div>

                    <div className="flex justify-between items-center border-b border-white/5 pb-2">
                        <span className="text-gray-300 text-sm">Code Quality</span>
                        <span className={`px-2 py-0.5 rounded text-xs font-bold ${insights.codeQuality === 'High' ? 'bg-green-500/20 text-green-400' :
                                insights.codeQuality === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                                    'bg-red-500/20 text-red-400'
                            }`}>
                            {insights.codeQuality}
                        </span>
                    </div>

                    <div className="flex flex-col gap-1">
                        <span className="text-gray-300 text-sm flex items-center gap-1">
                            <Zap className="w-3 h-3 text-yellow-500" /> Applicability
                        </span>
                        <p className="text-xs text-gray-400 leading-tight">
                            {insights.applicability}
                        </p>
                    </div>
                </div>

                {/* Maintainability Block (Full Width if desired, or 4th card) - merging into card above for layout balance or separate */}
                <div className="md:col-span-2 lg:col-span-3 p-4 bg-white/5 border border-white/10 rounded-xl space-y-2 backdrop-blur-sm hover:border-white/20 transition-all">
                    <div className="flex items-center gap-2 text-gray-400">
                        <Heart className="w-4 h-4 text-pink-500" />
                        <span className="text-sm font-medium">Maintainability & Verdict</span>
                    </div>
                    <p className="text-sm text-gray-300">
                        {insights.maintainability}
                    </p>
                </div>

            </div>
        </div>
    );
}
