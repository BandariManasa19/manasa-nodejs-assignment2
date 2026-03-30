const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {

    console.log("Request received:", req.url); // debug

    if (req.url === "/api/exercise1") {

        const filePath = path.join(__dirname, "lib", "index.html");

        fs.readFile(filePath, (err, data) => {
    if (err) {
        console.log("File error:", err);
        res.writeHead(500);
        res.end("Error loading file");
    } else {
        console.log("File loaded successfully"); // ADD THIS
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(data);
    }
});

    } else {
        res.writeHead(404);
        res.end("Not Found");
    }
});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});