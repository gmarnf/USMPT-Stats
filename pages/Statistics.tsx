
import React, { useState, useCallback } from 'react';
import KpiCard from '../components/KpiCard';
import PerformanceChart from '../components/PerformanceChart';
import { statKpis, playerLeaders, maxPlayerPoints, recentGames } from '../data';
import { Player, Game } from '../types';
import { getAIInsights } from '../services/geminiService';

const PlayerLeaderboardItem: React.FC<{ player: Player }> = ({ player }) => (
    <div className="flex justify-between items-center gap-2">
        <span className="text-sm text-white">{player.name}</span>
        <div className="h-2 w-full bg-surface-accent rounded-full overflow-hidden">
            <div className="h-full bg-primary" style={{ width: `${((player.totalPoints || 0) / maxPlayerPoints) * 100}%` }}></div>
        </div>
        <span className="text-sm font-bold text-white">{player.totalPoints}</span>
    </div>
);

const RecentGameRow: React.FC<{ game: Game }> = ({ game }) => (
    <tr className="border-b border-border-color">
        <td className="p-3 text-white">{game.date}</td>
        <td className="p-3 text-white font-medium">{game.team2.name}</td>
        <td className="p-3 text-white text-center">{game.score}</td>
        <td className="p-3 text-center">
            {game.score && (
                <span className={`px-2 py-1 text-xs font-bold rounded-full ${parseInt(game.score.split(' - ')[0]) > parseInt(game.score.split(' - ')[1]) ? 'bg-success/20 text-success' : 'bg-danger/20 text-danger'}`}>
                    {parseInt(game.score.split(' - ')[0]) > parseInt(game.score.split(' - ')[1]) ? 'W' : 'L'}
                </span>
            )}
        </td>
        <td className="p-3 text-right">
            <button className="text-primary font-bold hover:underline">View Details</button>
        </td>
    </tr>
);

const AiInsights: React.FC = () => {
    const [insights, setInsights] = useState<string>('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGetInsights = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const result = await getAIInsights();
            setInsights(result);
        } catch (err: any) {
            setError(err.message || 'An unexpected error occurred.');
            setInsights('');
        } finally {
            setIsLoading(false);
        }
    }, []);

    return (
        <div className="lg:col-span-3 flex flex-col gap-4 rounded-xl bg-surface-dark p-6 border border-border-color">
            <div className="flex justify-between items-center">
                <h3 className="text-lg font-bold text-white">AI-Powered Insights</h3>
                <button
                    onClick={handleGetInsights}
                    disabled={isLoading}
                    className="flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white hover:bg-primary/90 disabled:bg-primary/50 disabled:cursor-not-allowed"
                >
                    <span className="material-symbols-outlined text-xl">auto_awesome</span>
                    {isLoading ? 'Generating...' : 'Generate Insights'}
                </button>
            </div>
            {error && <div className="p-4 bg-danger/20 text-danger rounded-lg">{error}</div>}
            {insights && <div className="prose prose-invert max-w-none text-text-secondary whitespace-pre-wrap" dangerouslySetInnerHTML={{ __html: insights.replace(/(\*\*|__)(.*?)\1/g, '<strong>$2</strong>').replace(/\n/g, '<br />') }} />}
        </div>
    );
};

const Statistics: React.FC = () => {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
                <div className="flex min-w-72 flex-col gap-2">
                    <h1 className="text-white text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">Statistics Dashboard</h1>
                    <p className="text-text-secondary text-base font-normal leading-normal">Analyze past game statistics and player performance trends.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {statKpis.map(kpi => <KpiCard key={kpi.title} kpi={kpi} isPrimary={true} />)}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 flex flex-col gap-4 rounded-xl bg-surface-dark p-6 border border-border-color">
                        <h3 className="text-lg font-bold text-white">Season Performance Trend</h3>
                        <p className="text-sm text-text-secondary">Points Per Game (PPG) over the last 10 games.</p>
                        <PerformanceChart />
                    </div>

                    <div className="flex flex-col gap-4 rounded-xl bg-surface-dark p-6 border border-border-color">
                        <h3 className="text-lg font-bold text-white">Player Stats Leaders</h3>
                        <p className="text-sm text-text-secondary">Top 5 players by total points this season.</p>
                        <div className="flex flex-col gap-4 mt-2">
                            {playerLeaders.map(player => <PlayerLeaderboardItem key={player.id} player={player} />)}
                        </div>
                    </div>
                    
                    <AiInsights />

                    <div className="lg:col-span-3 flex flex-col gap-4 rounded-xl bg-surface-dark p-6 border border-border-color">
                        <h3 className="text-lg font-bold text-white">Recent Games</h3>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="text-text-secondary border-b border-border-color">
                                    <tr>
                                        <th className="p-3 font-medium">Date</th>
                                        <th className="p-3 font-medium">Opponent</th>
                                        <th className="p-3 font-medium text-center">Score</th>
                                        <th className="p-3 font-medium text-center">Result</th>
                                        <th className="p-3 font-medium text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentGames.map(game => <RecentGameRow key={game.id} game={game} />)}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Statistics;
