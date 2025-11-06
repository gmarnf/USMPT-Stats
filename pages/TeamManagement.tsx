
import React from 'react';
import { teamRoster } from '../data';
import { Player } from '../types';

const PlayerRow: React.FC<{ player: Player }> = ({ player }) => (
    <tr>
        <td className="whitespace-nowrap py-4 pl-6 pr-3">
            <div className="flex items-center gap-3">
                <img className="h-9 w-9 rounded-full object-cover" src={player.avatar} alt={`Photo of player ${player.name}`} />
                <span className="font-medium text-white">{player.name}</span>
            </div>
        </td>
        <td className="whitespace-nowrap px-3 py-4 text-[#E0E0E0]">{player.number}</td>
        <td className="whitespace-nowrap px-3 py-4 text-[#E0E0E0]">{player.position}</td>
        <td className="whitespace-nowrap px-3 py-4 text-[#E0E0E0]">{player.stats.ppg}</td>
        <td className="whitespace-nowrap px-3 py-4 text-[#E0E0E0]">{player.stats.rpg}</td>
        <td className="whitespace-nowrap py-4 pl-3 pr-6 text-right">
            <div className="flex items-center justify-end gap-3">
                <button className="text-primary hover:text-primary/80"><span className="material-symbols-outlined text-xl">edit</span></button>
                <button className="text-primary hover:text-primary/80"><span className="material-symbols-outlined text-xl">visibility</span></button>
            </div>
        </td>
    </tr>
);

const TeamManagement: React.FC = () => {
    return (
        <main className="flex-1 overflow-y-auto p-8 bg-background-dark text-[#E0E0E0]">
            <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <div className="h-16 w-16 flex-shrink-0 rounded-xl bg-cover bg-center" style={{ backgroundImage: `url('https://picsum.photos/seed/warriorslogo/64/64')` }}></div>
                    <div>
                        <h2 className="text-3xl font-bold text-white">Warriors</h2>
                        <p className="text-text-secondary">U18 Men's Team</p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center justify-center gap-2 rounded-lg border border-white/20 px-4 py-2 text-sm font-medium text-white hover:bg-white/5">
                        <span className="material-symbols-outlined text-lg">edit</span>Edit Team
                    </button>
                </div>
            </header>

            <div className="mb-6 border-b border-white/10">
                <nav className="-mb-px flex space-x-6">
                    <a href="#" className="whitespace-nowrap border-b-2 border-primary px-1 py-3 text-sm font-medium text-primary">Overview</a>
                    <a href="#" className="whitespace-nowrap border-b-2 border-transparent px-1 py-3 text-sm font-medium text-text-secondary hover:border-white/30 hover:text-white">Roster</a>
                </nav>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="rounded-xl bg-surface-dark p-5">
                    <h3 className="mb-1 text-sm font-medium text-text-secondary">Season Record</h3>
                    <p className="text-3xl font-bold text-white">12-3</p>
                    <p className="text-sm text-green-400">5-game win streak</p>
                </div>
                <div className="rounded-xl bg-surface-dark p-5">
                    <h3 className="mb-1 text-sm font-medium text-text-secondary">Points Per Game</h3>
                    <p className="text-3xl font-bold text-white">88.5</p>
                    <p className="text-sm text-text-secondary">Opponent Avg: 75.2</p>
                </div>
                <div className="rounded-xl bg-surface-dark p-5">
                    <h3 className="mb-1 text-sm font-medium text-text-secondary">Upcoming Game</h3>
                    <p className="text-xl font-bold text-white">vs. Spartans</p>
                    <p className="text-sm text-text-secondary">Oct 28, 7:00 PM</p>
                </div>
            </div>

            <div className="mt-8 rounded-xl bg-surface-dark">
                <div className="flex items-center justify-between p-5">
                    <h3 className="text-lg font-semibold text-white">Player Roster</h3>
                    <button className="flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white hover:bg-primary/90">
                        <span className="material-symbols-outlined text-xl">person_add</span>Add Player
                    </button>
                </div>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-white/10 text-sm">
                        <thead className="bg-white/5">
                            <tr>
                                <th scope="col" className="py-3.5 pl-6 pr-3 text-left font-semibold text-white">Player</th>
                                <th scope="col" className="px-3 py-3.5 text-left font-semibold text-white">#</th>
                                <th scope="col" className="px-3 py-3.5 text-left font-semibold text-white">Position</th>
                                <th scope="col" className="px-3 py-3.5 text-left font-semibold text-white">PPG</th>
                                <th scope="col" className="px-3 py-3.5 text-left font-semibold text-white">RPG</th>
                                <th scope="col" className="relative py-3.5 pl-3 pr-6"><span className="sr-only">Actions</span></th>
</tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            {teamRoster.map(player => <PlayerRow key={player.id} player={player} />)}
                        </tbody>
                    </table>
                </div>
            </div>
        </main>
    );
};

export default TeamManagement;
