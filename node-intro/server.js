const http = require("http");

let requestCount = 0;
const server = http.createServer(function(request, response){


    const url = new URL(request.url, "http://localhost:3000");
    const path = url.pathname;
    const params = url.searchParams;

    console.log(url.pathname);
    console.log(url.searchParams);



    // let isPresent = params.has("q");
    // if(isPresent){
    //     for(let [key,value] of url.searchParams){
    //         console.log(key + "=" + value);
    //     }
    //     // let mySearch = params.get("q");
    //     // console.log(mySearch);
    // }

    // console.log(request.method + " " + request.url);
    // requestCount++;
    // console.log("Request #" + requestCount + "for " + request.url);
    // //console.log(request);
    if(path === "/"){
        response.writeHead(200,{"Content-Type": "text/html"});
        response.end("<h1>Home</h1><p>Welcome to our first server!</p>");
    }else if(path === "/about"){
        response.writeHead(200, {"Content-Type": "text/plain"});
        response.end("This is a server written in node.js!");

    }else if(path === "/api/tags"){
        let tags = params.getAll("tag");
        response.writeHead(200,{"Content-Type": "application/json"});
        response.end(JSON.stringify({tags: tags}));

    }else if(path === "/api/player"){
        let playerName = params.get("name") || "Steve";
        let scoreText = params.get("score");
        let playerScore = Number(scoreText);

        if(scoreText === null || scoreText === "" || !Number.isFinite(playerScore)){
            playerScore = 1200;
        }


        let player = {name: playerName, score: playerScore};
        response.writeHead(200, {"Content-Type": "application/json"});
        response.end(JSON.stringify(player));

    }else{
        response.writeHead(404, {"Content-Type": "text/plain"});
        response.end("404 - Ope! Page Not Found, ya silly goose!");
    }
});
    

    server.listen(3000, function(){
        console.log("Server running at http://localhost:3000/");
    });