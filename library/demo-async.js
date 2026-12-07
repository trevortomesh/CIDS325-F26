const fs = require("fs");

fs.readFile("notes.txt","utf8", function(error, text){
    if(error){
        console.log("callback error:", error.code);
    }else{
        console.log("callback read:", JSON.stringify(text));
    }
});

console.log("this line runs before the callback fires!");