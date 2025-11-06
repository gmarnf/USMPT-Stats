
import React from 'react';
import { liveGamePlayers, liveGameAwayPlayers } from '../data';
import { Player } from '../types';

const PlayerActionCard: React.FC<{ player: Player }> = ({ player }) => (
    <div className="flex flex-col gap-3 rounded-lg bg-white/5 p-4">
        <div className="flex gap-4 justify-between items-center">
            <div className="flex items-center gap-4">
                <img className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-12 w-12" src={player.avatar} alt={`Photo of ${player.name}`} />
                <div className="flex flex-col justify-center">
                    <p className="text-white text-base font-medium leading-normal">#{player.number} {player.name}</p>
                    <p className="text-gray-400 text-sm font-normal leading-normal">PTS: {player.stats.ppg} | REB: {player.stats.rpg} | F: {player.stats.fouls}</p>
                </div>
            </div>
            <button className="text-primary hover:text-white text-sm font-medium leading-normal px-3 py-1.5 rounded-md bg-primary/10 hover:bg-primary/20 transition-colors">Sub Out</button>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 pt-2 border-t border-white/10">
            <button className="bg-primary/20 hover:bg-primary/30 text-white font-semibold py-2 px-2 rounded-lg text-sm">+1 PT</button>
            <button className="bg-primary/20 hover:bg-primary/30 text-white font-semibold py-2 px-2 rounded-lg text-sm">+2 PTS</button>
            <button className="bg-primary/20 hover:bg-primary/30 text-white font-semibold py-2 px-2 rounded-lg text-sm">+3 PTS</button>
            <button className="bg-white/10 hover:bg-white/20 text-white font-semibold py-2 px-2 rounded-lg text-sm">REB</button>
            <button className="bg-white/10 hover:bg-white/20 text-white font-semibold py-2 px-2 rounded-lg text-sm">AST</button>
            <button className="bg-red-500/20 hover:bg-red-500/30 text-red-400 font-semibold py-2 px-2 rounded-lg text-sm">FOUL</button>
        </div>
    </div>
);

const LiveGame: React.FC = () => {
    return (
        <main className="p-4 sm:p-6">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
                <div className="flex flex-col gap-2 rounded-lg p-6 border border-white/10 justify-center items-center md:col-span-2">
                    <p className="text-white text-base font-medium leading-normal">HOME</p>
                    <p className="text-white tracking-light text-5xl font-bold leading-tight">88</p>
                </div>
                <div className="flex flex-col gap-2 rounded-lg p-6 border border-white/10 justify-center items-center">
                    <p className="text-white text-base font-medium leading-normal">QUARTER</p>
                    <p className="text-white tracking-light text-5xl font-bold leading-tight">4</p>
                    <p className="text-white tracking-light text-3xl font-bold leading-tight pt-2">02:34</p>
                </div>
                <div className="flex flex-col gap-2 rounded-lg p-6 border border-white/10 justify-center items-center md:col-span-2">
                    <p className="text-white text-base font-medium leading-normal">AWAY</p>
                    <p className="text-white tracking-light text-5xl font-bold leading-tight">85</p>
                </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-lg p-4 bg-white/5 text-center">
                    <p className="text-gray-400 text-sm font-medium leading-normal">HOME TIMEOUTS</p>
                    <p className="text-white tracking-light text-2xl font-bold leading-tight">2</p>
                </div>
                <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-lg p-4 bg-white/5 text-center">
                    <p className="text-gray-400 text-sm font-medium leading-normal">HOME FOULS</p>
                    <p className="text-white tracking-light text-2xl font-bold leading-tight">4</p>
                </div>
                <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-lg p-4 bg-white/5 text-center">
                    <p className="text-gray-400 text-sm font-medium leading-normal">AWAY TIMEOUTS</p>
                    <p className="text-white tracking-light text-2xl font-bold leading-tight">3</p>
                </div>
                <div className="flex min-w-[158px flex-1 flex-col gap-2 rounded-lg p-4 bg-white/5 text-center">
                    <p className="text-gray-400 text-sm font-medium leading-normal">AWAY FOULS</p>
                    <p className="text-white tracking-light text-2xl font-bold leading-tight">3</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="flex flex-col">
                    <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">Home Team Roster</h2>
                    <div className="flex flex-col space-y-2">
                        {liveGamePlayers.map(p => <PlayerActionCard key={p.id} player={p} />)}
                    </div>
                </div>
                <div className="flex flex-col">
                    <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">Away Team Roster</h2>
                    <div className="flex flex-col space-y-2">
                        {liveGameAwayPlayers.map(p => <PlayerActionCard key={p.id} player={p} />)}
                    </div>
                </div>
            </div>
        </main>
    );
};

export default LiveGame;
