const fs = require("fs");

const books = [
    {title: "Dune", author: "Frank Herbert"},
    {title: "The Hobbit", author: "J.R.R. Tolkien"}
];

fs.writeFileSync("books.json", JSON.stringify(books, null, 2));
console.log("Saved" + books.length + " books to books.json");

let text = fs.readFileSync("books.json","utf8");
let loaded = JSON.parse(text);

console.log("Loaded " + loaded.length + " books.");
console.log("First book: " + loaded[0].title + " by " + loaded[0].author);