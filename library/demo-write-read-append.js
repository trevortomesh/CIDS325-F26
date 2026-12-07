const fs = require("fs");

fs.writeFileSync("notes.txt", "First line\n");
console.log("After writeFileSync:");
console.log(JSON.stringify(fs.readFileSync("notes.txt", "utf8")));

fs.appendFileSync("notes.txt","Second Line\n");
console.log("After appendFileSync:");
console.log(JSON.stringify(fs.readFileSync("notes.txt", "utf8")));

fs.writeFileSync("notes.txt","Started Over\n");
console.log("After writeFileSync (not append):");
console.log(JSON.stringify(fs.readFileSync("notes.txt", "utf8")));