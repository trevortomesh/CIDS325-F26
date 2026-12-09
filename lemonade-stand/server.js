const http = require("http");
const fs = require("fs/promises");

const PORT = 3000;
const SAVE_FILE = "stand-save.json";


if(req.method === "GET" && url.pathname === "/"){
    const page = await fs.readFile("index.html", "utf8");

    res.writeHead(200, {"Content-Type" : "text/html"});
    res.end(page);
}

