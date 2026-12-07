const fs = require("fs/promises");

async function main(){
    try{
        let text = await fs.readFile("notes.txt", "utf8");
        console.log("promise read:", JSON.stringify(text));
    }catch(error){
        console.log("promise error:", error.code);
    }
}

main();