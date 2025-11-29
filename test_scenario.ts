import { IMDbot } from './src/imdbot.js';
import axios from 'axios';
import 'dotenv/config';

async function getCompromiseRecommendation(userMovie: string, friendMovie: string): Promise<string> {
    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
        throw new Error("OPENROUTER_API_KEY is not set in .env file");
    }

    try {
        const response = await axios.post(
            "https://openrouter.ai/api/v1/chat/completions",
            {
                model: "openai/gpt-3.5-turbo", // Or any other model available on OpenRouter
                messages: [
                    {
                        role: "system",
                        content: "You are a movie recommendation expert. Suggest ONE movie that is a good compromise between two different tastes. Return ONLY the movie title, nothing else."
                    },
                    {
                        role: "user",
                        content: `I like "${userMovie}" (Sci-Fi/Action). My friend wants to watch a "${friendMovie}" movie. What is a good compromise movie?`
                    }
                ]
            },
            {
                headers: {
                    "Authorization": `Bearer ${apiKey}`,
                    "Content-Type": "application/json",
                    "HTTP-Referer": "https://github.com/mcp-movie", // Required by OpenRouter
                    "X-Title": "Movie Matchmaker MCP" // Optional
                }
            }
        );

        const recommendation = response.data.choices[0].message.content.trim();
        return recommendation;
    } catch (error) {
        console.error("Error calling OpenRouter:", error);
        return "Tron: Legacy"; // Fallback
    }
}

async function runScenario() {
    const bot = new IMDbot();

    console.log("--- Scenario: User likes Terminator, Friend wants Disney ---");

    // 1. Analyze 'Terminator' to understand user's taste
    console.log("\n1. Analyzing 'Terminator'...");
    const terminatorResults = await bot.search('Terminator');
    if (terminatorResults.length > 0) {
        const t1 = terminatorResults[0];
        console.log(`Found: ${t1['#TITLE']} (${t1['#YEAR']}) - ID: ${t1['#IMDB_ID']}`);
    }

    // 2. Search for 'Disney' to understand friend's taste
    console.log("\n2. Searching for 'Disney' movies...");
    const disneyResults = await bot.search('Disney');
    console.log(`Found ${disneyResults.length} results for 'Disney'`);

    // 3. Get compromise recommendation from AI
    console.log("\n3. Asking AI for a compromise...");
    const recommendedTitle = await getCompromiseRecommendation('Terminator', 'Disney');
    console.log(`AI Recommends: "${recommendedTitle}"`);

    // 4. Search for the recommended movie
    console.log(`\n4. Checking details for: '${recommendedTitle}'...`);
    const compromiseResults = await bot.search(recommendedTitle);
    if (compromiseResults.length > 0) {
        const movie = compromiseResults[0];
        console.log(`Found: ${movie['#TITLE']} (${movie['#YEAR']})`);
        try {
            const details = await bot.getDetails(movie['#IMDB_ID']);
            console.log(`Genre: ${details.short.genre}`);
            console.log(`Description: ${details.short.description}`);
            console.log(`Keywords: ${details.short.keywords}`);
        } catch (e) {
            console.error(`Could not get details for ${recommendedTitle}`);
        }
    } else {
        console.log(`Could not find movie: ${recommendedTitle}`);
    }
}

runScenario().catch(console.error);

