import express from "express";
import { randomUUID } from "node:crypto";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { z } from "zod";
import { IMDbot } from "./imdbot.js";

const server = new McpServer({
    name: "mcp-movie",
    version: "1.0.0",
});

const imdbot = new IMDbot();

server.tool(
    "search_movies",
    "Search for movies by title to get their IMDB ID.",
    {
        query: z.string().describe("The movie title to search for"),
    },
    async ({ query }) => {
        const results = await imdbot.search(query);
        return {
            content: [
                {
                    type: "text",
                    text: JSON.stringify(
                        results.map((r) => ({
                            Title: r["#TITLE"],
                            Year: r["#YEAR"],
                            IMDB_ID: r["#IMDB_ID"],
                        })),
                        null,
                        2
                    ),
                },
            ],
        };
    }
);

server.tool(
    "get_movie_details",
    "Get detailed metadata for a movie using its IMDB ID.",
    {
        imdb_id: z.string().describe("The IMDB ID of the movie (e.g., 'tt0133093')"),
    },
    async ({ imdb_id }) => {
        const details = await imdbot.getDetails(imdb_id);

        // Map to clean format
        const cleanDetails = {
            Title: details.short.name,
            Genre: details.short.genre,
            Director: details.short.director?.map(d => d.name) || [],
            Actors: details.short.actor?.map(a => a.name) || [],
            Plot: details.short.description,
            Poster: details.short.image,
            // Additional useful fields
            Rating: details.short.rating?.ratingValue,
            Year: details.top?.releaseYear?.year,
        };

        return {
            content: [
                {
                    type: "text",
                    text: JSON.stringify(cleanDetails, null, 2),
                },
            ],
        };
    }
);

async function main() {
    const app = express();

    // Parse JSON bodies for POST requests
    app.use(express.json());

    const transport = new StreamableHTTPServerTransport({
        sessionIdGenerator: () => randomUUID(),
    });

    await server.connect(transport);

    // --- CHANGED SECTION START ---

    // 1. Handle the SSE connection (GET)
    // Note: We do NOT pass req.body here
    app.get("/sse", async (req, res) => {
        console.log("GET /sse");
        await transport.handleRequest(req, res);
    });
    app.get("/messages", async (req, res) => {
        console.log("GET /messages");
        await transport.handleRequest(req, res);
    });

    // 2. Handle JSON-RPC messages (POST)
    // The transport internally tells the client to send messages here
    app.post("/messages", async (req, res) => {
        await transport.handleRequest(req, res, req.body);
    });

    // --- CHANGED SECTION END ---

    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`Movie Matchmaker MCP Server running on http://localhost:${PORT}/sse`);
    });
}
main().catch((error) => {
    console.error("Fatal error in main():", error);
    // process.exit(1);
});
