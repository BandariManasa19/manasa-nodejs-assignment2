const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {

    console.log("Request:", req.url); // debug

    if (req.url === "/api/exercise2") {

        const filePath = path.join(__dirname, "lib", "users.txt");

        fs.readFile(filePath, "utf-8", (err, data) => {
            if (err) {
                console.log(err);
                res.writeHead(500);
                res.end("Error reading file");
                return;
            }

            let rows = data.trim().split("\n");

            let table = "<table border='1'>";

            // header
            let headers = rows[0].split("|");
            table += "<tr>";
            headers.forEach(h => {
                table += `<th>${h.trim()}</th>`;
            });
            table += "</tr>";

            // rows
            for (let i = 1; i < rows.length; i++) {
                let cols = rows[i].split("|");
                table += "<tr>";
                cols.forEach(c => {
                    table += `<td>${c.trim()}</td>`;
                });
                table += "</tr>";
            }

            table += "</table>";

            res.writeHead(200, { "Content-Type": "text/html" });
            res.end(table);
        });

    } else {
        res.writeHead(404);
        res.end("Not Found");
    }
});

server.listen(3000, () => {
    console.log("Exercise2 running on port 3000");
});