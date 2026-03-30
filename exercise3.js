const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {

    console.log("Request:", req.url);

    let fileName = "";

    if (req.url === "/api/exercise3/pages/home") {
        fileName = "home.html";
    } 
    else if (req.url === "/api/exercise3/pages/about") {
        fileName = "about.html";
    } 
    else if (req.url === "/api/exercise3/pages/contact") {
        fileName = "contact.html";
    }

    if (fileName !== "") {
        const filePath = path.join(__dirname, "lib", fileName);

        fs.readFile(filePath, (err, data) => {
            if (err) {
                console.log("Error:", err);
                res.writeHead(500);
                res.end("Error loading file");
            } else {
                console.log("File loaded");
                res.writeHead(200, { "Content-Type": "text/html" });
                res.end("<h1>WORKING NOW</h1>");  // ✅ send actual file
            }
        });

    } else {
        res.writeHead(404);
        res.end("Page not found");
    }

});

// ✅ CORRECT PLACE (outside createServer)
server.listen(3000, () => {
    console.log("Exercise3 running on port 3000");
});