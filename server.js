const http = require("http");
const fs = require("fs");

http.createServer((req, res) => {
    res.end(fs.readFileSync("index.html"));
}).listen(3000);

console.log("Server running on http://localhost:3000");
