/**
 * server.js — the Lemonade Stand server.
 * Serves the game page and (in the steps that follow) provides
 * the save, load, and reset endpoints.
 */

const http = require("http");
const fs = require("fs/promises");

const PORT = 3000;
const SAVE_FILE = "stand-save.json";

/**
 * Handles every request to the stand's server: serves the page,
 * and answers the /save, /load, and /reset endpoints.
 */
const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, "http://localhost:" + PORT);

    // Serve the page
    if (req.method === "GET" && url.pathname === "/") {
        const page = await fs.readFile("index.html", "utf8");
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(page);
    }

    // Save: receive the state as JSON, write it to the save file
    else if (req.method === "POST" && url.pathname === "/save") {
        let body = "";

        req.on("data", (chunk) => {
            body += chunk;
        });

        req.on("end", async () => {
            try {
                const state = JSON.parse(body);
                await fs.writeFile(SAVE_FILE, JSON.stringify(state, null, 2));

                res.writeHead(200, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ ok: true }));
            } catch (err) {
                res.writeHead(400, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ ok: false }));
            }
        });
    }

    // Load: send back the saved state, or null if there is none
    else if (req.method === "GET" && url.pathname === "/load") {

        res.writeHead(200, { "Content-Type": "application/json" });

        try {
            const text = await fs.readFile(SAVE_FILE, "utf8");
            const state = JSON.parse(text);
            res.end(JSON.stringify(state));
        } catch (err) {
            res.end("null");
        }
    }

    // Reset: delete the save file
    else if (req.method === "POST" && url.pathname === "/reset") {

        try {
            await fs.unlink(SAVE_FILE);
        } catch (err) {
            // If the file was already gone, that is fine —
            // the goal was "no save exists," and it is met.
        }

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ ok: true }));
    }

    // Anything else
    else {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("Not found");
    }
});

server.listen(PORT, () => {
    console.log("Lemonade Stand server at http://localhost:" + PORT);
});
