/**
 * Week 3 Extra Practice Task:
 * Node.js HTTP + Middleware Pattern (Request Logger & JSON Body Validation)
 * Run with: node server-task.js
 */
const http = require("http");
const fs = require("fs");
const path = require("path");

const LOG_FILE = path.join(__dirname, "requests.log");

function logRequest(req) {
  const entry = `[${new Date().toISOString()}] ${req.method} ${req.url}\n`;
  fs.appendFile(LOG_FILE, entry, (err) => {
    if (err) console.error("Failed to write log:", err.message);
  });
}

const server = http.createServer((req, res) => {
  logRequest(req);

  if (req.method === "GET" && req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ status: "ok", week: 3 }));
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Route not found" }));
});

if (require.main === module) {
  const PORT = process.env.PORT || 4003;
  server.listen(PORT, () => {
    console.log(`Week 3 practice server running on http://localhost:${PORT}`);
  });
}

module.exports = { server, logRequest };
