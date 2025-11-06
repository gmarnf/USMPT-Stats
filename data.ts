
import { Kpi, Game, TeamStanding, Player, User, CalendarMonth, GameStatus } from './types';

export const kpis: Kpi[] = [
  { title: 'Overall Win/Loss Ratio', value: '68%', change: 2.5, changeType: 'increase' },
  { title: 'Avg Points Per Game', value: '85.2', change: -1.2, changeType: 'decrease' },
  { title: 'Top Scoring Team', value: "U18 Men's", change: 5.0, changeType: 'increase' },
  { title: 'Attendance Rate', value: '92%', change: 1.5, changeType: 'increase' },
];

export const upcomingGames: Game[] = [
  {
    id: '1',
    team1: { name: "U18 Men's", logo: 'https://picsum.photos/seed/u18mens/40/40' },
    team2: { name: 'Rival Knights', logo: 'https://picsum.photos/seed/knights/40/40' },
    date: 'Oct 28',
    time: '7:00 PM',
  },
  {
    id: '2',
    team1: { name: "U16 Women's", logo: 'https://picsum.photos/seed/u16womens/40/40' },
    team2: { name: 'City Strikers', logo: 'https://picsum.photos/seed/strikers/40/40' },
    date: 'Oct 29',
    time: '5:30 PM',
  },
];

export const teamStandings: TeamStanding[] = [
  { teamName: "U18 Men's", record: '10 - 2', winPercentage: '83.3%' },
  { teamName: "U18 Women's", record: '8 - 4', winPercentage: '66.7%' },
  { teamName: "U16 Men's", record: '7 - 5', winPercentage: '58.3%' },
  { teamName: "U16 Women's", record: '9 - 3', winPercentage: '75.0%' },
];

export const statKpis: Kpi[] = [
    { title: 'Win/Loss Record', value: '12 - 4', change: 6, changeType: 'increase' },
    { title: 'Avg. Points Per Game', value: '88.5', change: -1.2, changeType: 'decrease' },
    { title: 'Avg. Points Against', value: '81.2', change: 3.1, changeType: 'increase' },
    { title: 'Team Field Goal %', value: '45.7%', change: -0.8, changeType: 'decrease' },
];

export const performanceData = [
    { name: 'Game 1', PPG: 78 }, { name: 'Game 2', PPG: 92 },
    { name: 'Game 3', PPG: 85 }, { name: 'Game 4', PPG: 95 },
    { name: 'Game 5', PPG: 81 }, { name: 'Game 6', PPG: 101 },
    { name: 'Game 7', PPG: 88 }, { name: 'Game 8', PPG: 79 },
    { name: 'Game 9', PPG: 94 }, { name: 'Game 10', PPG: 89 },
];

export const playerLeaders: Player[] = [
    { id: '1', name: 'J. Smith', totalPoints: 285, number: 0, position: '', stats: { ppg: 0, rpg: 0}, avatar: '' },
    { id: '2', name: 'A. Garcia', totalPoints: 264, number: 0, position: '', stats: { ppg: 0, rpg: 0}, avatar: '' },
    { id: '3', name: 'M. Lee', totalPoints: 246, number: 0, position: '', stats: { ppg: 0, rpg: 0}, avatar: '' },
    { id: '4', name: 'R. Patel', totalPoints: 225, number: 0, position: '', stats: { ppg: 0, rpg: 0}, avatar: '' },
    { id: '5', name: 'K. Chen', totalPoints: 204, number: 0, position: '', stats: { ppg: 0, rpg: 0}, avatar: '' },
];
export const maxPlayerPoints = Math.max(...playerLeaders.map(p => p.totalPoints || 0));

export const recentGames: Game[] = [
    { id: 'rg1', team1: { name: 'Our Team', logo: '' }, team2: { name: 'Rival Raptors', logo: '' }, date: '2024-05-18', time: '', score: '92 - 85', status: 'Final' },
    { id: 'rg2', team1: { name: 'Our Team', logo: '' }, team2: { name: 'Downtown Dynamos', logo: '' }, date: '2024-05-12', time: '', score: '78 - 89', status: 'Final' },
    { id: 'rg3', team1: { name: 'Our Team', logo: '' }, team2: { name: 'City Comets', logo: '' }, date: '2024-05-05', time: '', score: '101 - 95', status: 'Final' },
    { id: 'rg4', team1: { name: 'Our Team', logo: '' }, team2: { name: 'Coastal Cyclones', logo: '' }, date: '2024-04-28', time: '', score: '98 - 96', status: 'Final' },
];

export const calendarData: CalendarMonth = [
    ...Array.from({ length: 7 }, (_, i) => ({ date: 24 + i, isCurrentMonth: false, games: [] })),
    ...Array.from({ length: 31 }, (_, i) => ({ date: i + 1, isCurrentMonth: true, games: [] })),
    ...Array.from({ length: 4 }, (_, i) => ({ date: i + 1, isCurrentMonth: false, games: [] })),
];

calendarData[10].games = [{ id: 'cg1', title: 'Lakers vs Warriors', time: '7:00 PM - Final', status: GameStatus.FINAL }];
calendarData[18].games = [
    { id: 'cg2', title: 'Clippers vs Suns', time: '8:30 PM - Scheduled', status: GameStatus.SCHEDULED },
    { id: 'cg3', title: 'Nuggets vs Kings', time: '9:00 PM - Scheduled', status: GameStatus.SCHEDULED },
];
calendarData[30].games = [{ id: 'cg4', title: 'Mavs vs Jazz', time: '6:00 PM - Canceled', status: GameStatus.CANCELED }];

export const teamRoster: Player[] = [
    { id: 'p1', name: 'Alex Johnson', number: 23, position: 'Shooting Guard', stats: { ppg: 21.4, rpg: 5.1 }, avatar: 'https://picsum.photos/seed/alex/40/40' },
    { id: 'p2', name: 'Ben Carter', number: 11, position: 'Point Guard', stats: { ppg: 12.8, rpg: 8.9 }, avatar: 'https://picsum.photos/seed/ben/40/40' },
    { id: 'p3', name: 'Chris Davis', number: 42, position: 'Center', stats: { ppg: 15.2, rpg: 11.3 }, avatar: 'https://picsum.photos/seed/chris/40/40' },
];

export const liveGamePlayers: Player[] = [
    { id: 'lgp1', name: 'M. Jordan', number: 23, position: '', stats: { ppg: 28, rpg: 12, fouls: 2 }, avatar: 'https://picsum.photos/seed/jordan/64/64' },
    { id: 'lgp2', name: 'S. Pippen', number: 33, position: '', stats: { ppg: 18, rpg: 7, fouls: 3 }, avatar: 'https://picsum.photos/seed/pippen/64/64' },
];

export const liveGameAwayPlayers: Player[] = [
    { id: 'lgp3', name: 'L. Bird', number: 33, position: '', stats: { ppg: 31, rpg: 10, fouls: 1 }, avatar: 'https://picsum.photos/seed/bird/64/64' },
    { id: 'lgp4', name: 'M. Johnson', number: 32, position: '', stats: { ppg: 22, rpg: 6, fouls: 4 }, avatar: 'https://picsum.photos/seed/johnson/64/64' },
];

export const users: User[] = [
    { id: 'u1', name: 'Alex Johnson', email: 'alex.johnson@example.com', role: 'Admin', avatar: 'https://picsum.photos/seed/user1/40/40' },
    { id: 'u2', name: 'Maria Garcia', email: 'maria.garcia@example.com', role: 'Coach', avatar: 'https://picsum.photos/seed/user2/40/40' },
    { id: 'u3', name: 'David Smith', email: 'david.smith@example.com', role: 'Player', avatar: 'https://picsum.photos/seed/user3/40/40' },
    { id: 'u4', name: 'Sophia Williams', email: 'sophia.w@example.com', role: 'Player', avatar: 'https://picsum.photos/seed/user4/40/40' },
    { id: 'u5', name: 'James Brown', email: 'james.brown@example.com', role: 'Coach', avatar: 'https://picsum.photos/seed/user5/40/40' },
];
