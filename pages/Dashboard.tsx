
import React from 'react';
import KpiCard from '../components/KpiCard';
import { kpis, upcomingGames, teamStandings } from '../data';
import { Game, TeamStanding } from '../types';

const UpcomingGameCard: React.FC<{ game: Game }> = ({ game }) => (
    <div className="flex flex-col gap-4 rounded-lg p-4 border border-white/10 bg-white/5">
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
                <img src={game.team1.logo} alt={`${game.team1.name} logo`} className="size-8 rounded-full" />
                <span className="text-white font-semibold">{game.team1.name}</span>
            </div>
            <span className="text-white/50 text-sm">vs</span>
            <div className="flex items-center gap-3">
                <span className="text-white font-semibold">{game.team2.name}</span>
                <img src={game.team2.logo} alt={`${game.team2.name} logo`} className="size-8 rounded-full" />
            </div>
        </div>
        <div className="border-t border-white/10 pt-4 flex justify-between items-center text-sm">
            <div className="text-white/70 flex items-center gap-2">
                <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>calendar_today</span>
                <span>{game.date}, {game.time}</span>
            </div>
            <button className="text-primary hover:underline font-semibold">View Details</button>
        </div>
    </div>
);

const TeamStandingsRow: React.FC<{ standing: TeamStanding }> = ({ standing }) => (
    <tr className="border-b border-white/10">
        <th scope="row" className="px-6 py-4 font-medium text-white whitespace-nowrap">{standing.teamName}</th>
        <td className="px-6 py-4 text-center">{standing.record}</td>
        <td className="px-6 py-4 text-center">{standing.winPercentage}</td>
        <td className="px-6 py-4 text-center">
            <a href="#" className="font-medium text-primary hover:underline">View Team</a>
        </td>
    </tr>
);

const Dashboard: React.FC = () => {
    return (
        <div className="p-4 md:p-6 lg:p-8 space-y-8">
            <div className="flex flex-wrap justify-between items-center gap-3">
                <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] min-w-72">Dashboard</h1>
            </div>

            <div>
                <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">Club Key Metrics</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {kpis.map(kpi => <KpiCard key={kpi.title} kpi={{...kpi, changeType: kpi.change > 0 ? 'increase' : 'decrease'}} />)}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-6">
                <div className="lg:col-span-1 space-y-4">
                    <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4">Upcoming Games</h2>
                    <div className="space-y-4">
                        {upcomingGames.map(game => <UpcomingGameCard key={game.id} game={game} />)}
                    </div>
                </div>

                <div className="lg:col-span-2 space-y-4">
                    <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4">Team Standings</h2>
                    <div className="overflow-x-auto rounded-lg border border-white/10 bg-white/5">
                        <table className="w-full text-sm text-left text-white/70">
                            <thead className="text-xs text-white uppercase bg-white/10">
                                <tr>
                                    <th scope="col" className="px-6 py-3">Team Name</th>
                                    <th scope="col" className="px-6 py-3 text-center">Record (W-L)</th>
                                    <th scope="col" className="px-6 py-3 text-center">Win %</th>
                                    <th scope="col" className="px-6 py-3 text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {teamStandings.map(standing => <TeamStandingsRow key={standing.teamName} standing={standing} />)}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
