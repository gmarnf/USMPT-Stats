
export interface Kpi {
  title: string;
  value: string;
  change: number;
  changeType: 'increase' | 'decrease';
}

export interface Game {
  id: string;
  team1: { name: string; logo: string };
  team2: { name: string; logo: string };
  date: string;
  time: string;
  status?: 'Final' | 'Scheduled' | 'Canceled';
  score?: string;
}

export interface TeamStanding {
  teamName: string;
  record: string;
  winPercentage: string;
}

export interface Player {
  id: string;
  name: string;
  number: number;
  position: string;
  stats: {
    ppg: number;
    rpg: number;
    apg?: number;
    fg?: number;
    fouls?: number;
  };
  avatar: string;
  totalPoints?: number;
}

export interface User {
    id: string;
    name: string;
    email: string;
    role: 'Admin' | 'Coach' | 'Player';
    avatar: string;
}

export enum GameStatus {
  FINAL = 'Final',
  SCHEDULED = 'Scheduled',
  CANCELED = 'Canceled',
}

export interface CalendarGame {
  id: string;
  title: string;
  time: string;
  status: GameStatus;
}

export interface CalendarDay {
  date: number;
  isCurrentMonth: boolean;
  games: CalendarGame[];
}

export type CalendarMonth = CalendarDay[];
