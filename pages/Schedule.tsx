
import React from 'react';
import { calendarData } from '../data';
import { CalendarDay, CalendarGame, GameStatus } from '../types';

const getStatusColor = (status: GameStatus) => {
    switch (status) {
        case GameStatus.FINAL: return 'border-emerald-500';
        case GameStatus.SCHEDULED: return 'border-amber-500';
        case GameStatus.CANCELED: return 'border-red-500';
        default: return 'border-gray-500';
    }
}

const CalendarGameCard: React.FC<{ game: CalendarGame }> = ({ game }) => (
    <div className={`cursor-pointer rounded-lg border-l-4 bg-surface-dark p-2 hover:bg-slate-800 ${getStatusColor(game.status)}`}>
        <p className="text-xs font-semibold text-white truncate">{game.title}</p>
        <p className="text-xs text-slate-400">{game.time}</p>
    </div>
);

const CalendarDayCell: React.FC<{ day: CalendarDay }> = ({ day }) => (
    <div className={`relative min-h-[140px] bg-background-dark p-2 ${day.isCurrentMonth ? 'text-white' : 'text-slate-500'}`}>
        {day.date}
        <div className="mt-1 space-y-1">
            {day.games.map(game => <CalendarGameCard key={game.id} game={game} />)}
        </div>
    </div>
);


const Schedule: React.FC = () => {
    const calendarHeaders = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return (
        <main className="flex-1 overflow-y-auto">
            <div className="p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex flex-col gap-2">
                        <h1 className="text-white text-3xl font-bold leading-tight tracking-[-0.03em]">Game Schedule</h1>
                        <p className="text-slate-400 text-base font-normal leading-normal">View and manage all games across different seasons.</p>
                    </div>
                    <div className="flex items-center gap-2 rounded-xl border border-border-color bg-surface-dark p-1">
                        <button className="p-2 text-slate-300 hover:text-white rounded-lg"><span className="material-symbols-outlined text-xl">chevron_left</span></button>
                        <button className="p-2 text-slate-300 hover:text-white rounded-lg"><span className="material-symbols-outlined text-xl">chevron_right</span></button>
                        <div className="w-px h-6 bg-border-color mx-1"></div>
                        <button className="py-2 px-3 text-white text-sm font-medium rounded-lg">Today</button>
                        <div className="w-px h-6 bg-border-color mx-1"></div>
                        <p className="px-2 text-white font-semibold">October 2023</p>
                    </div>
                </div>

                <div className="grid grid-cols-7 gap-px border-l border-t border-border-color bg-border-color mt-6 font-display">
                    {calendarHeaders.map(header => (
                        <div key={header} className="bg-surface-dark p-3 text-center text-sm font-semibold text-slate-300">{header}</div>
                    ))}
                    {calendarData.map((day, index) => <CalendarDayCell key={index} day={day} />)}
                </div>
            </div>
        </main>
    );
};

export default Schedule;
