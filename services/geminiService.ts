
import { GoogleGenAI } from "@google/genai";
import { performanceData, playerLeaders, recentGames } from '../data';
import { Game, Player } from '../types';

const formatGame = (game: Game) => {
    return `- Opponent: ${game.team2.name}, Score: ${game.score}, Result: ${parseInt(game.score!.split(' - ')[0]) > parseInt(game.score!.split(' - ')[1]) ? 'Win' : 'Loss'}`;
};

const formatPlayer = (player: Player) => {
    return `- ${player.name}: ${player.totalPoints} total points`;
};

export const getAIInsights = async (): Promise<string> => {
    if (!process.env.API_KEY) {
        return "API_KEY environment variable is not set. Please set it to use the AI Insights feature.";
    }
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const recentGamesSummary = recentGames.map(formatGame).join('\n');
    const playerLeadersSummary = playerLeaders.map(formatPlayer).join('\n');
    const performanceTrendSummary = performanceData.map(d => `${d.name}: ${d.PPG} PPG`).join(', ');

    const prompt = `
        As a professional basketball analyst, provide insights based on the following team data.
        Your analysis should be concise, insightful, and formatted in Markdown.
        Cover these areas:
        1.  **Overall Performance Summary:** Briefly summarize the team's recent performance.
        2.  **Strengths:** Identify key strengths based on the data.
        3.  **Areas for Improvement:** Suggest areas where the team could improve.
        4.  **Key Players:** Highlight the top-performing players.

        **Recent Games Data:**
        ${recentGamesSummary}

        **Top Player Stats (Total Points):**
        ${playerLeadersSummary}

        **Performance Trend (Points Per Game over last 10 games):**
        ${performanceTrendSummary}

        Provide your analysis below:
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        return "An error occurred while generating AI insights. Please check the console for details.";
    }
};
