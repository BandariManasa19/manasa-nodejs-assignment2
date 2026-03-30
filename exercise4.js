const express = require("express");
const path = require("path");

const app = express();

// Serve static files from "public" folder
app.use(express.static(path.join(__dirname, "public")));

// Optional: default route (when opening "/")
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "home.html"));
});

// Start server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Exercise4 running on http://localhost:${PORT}`);
});