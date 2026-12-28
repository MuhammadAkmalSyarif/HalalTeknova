const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 8080;
const ROOT = __dirname;
const DATA_FILE = path.join(ROOT, "data", "articles.json");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8"
};

const sendJson = (res, status, data) => {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
};

const server = http.createServer((req, res) => {
  const reqUrl = new URL(req.url, `http://localhost:${PORT}`);
  const pathname = decodeURIComponent(reqUrl.pathname);

  // API: GET /api/articles
  if (pathname === "/api/articles" && req.method === "GET") {
    fs.readFile(DATA_FILE, "utf8", (err, content) => {
      if (err) return sendJson(res, 500, { error: "Gagal membaca data/articles.json" });
      res.writeHead(200, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
      res.end(content);
    });
    return;
  }

  // API: POST /api/articles (save directly to data/articles.json)
  if (pathname === "/api/articles" && req.method === "POST") {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 10 * 1024 * 1024) {
        req.destroy();
      }
    });
    req.on("end", () => {
      try {
        const parsed = JSON.parse(body);
        if (!Array.isArray(parsed)) {
          return sendJson(res, 400, { error: "Payload harus berupa array artikel." });
        }
        fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
        fs.writeFileSync(DATA_FILE, JSON.stringify(parsed, null, 2), "utf8");
        return sendJson(res, 200, { ok: true, count: parsed.length });
      } catch (err) {
        return sendJson(res, 400, { error: "JSON tidak valid: " + err.message });
      }
    });
    return;
  }

  // Redirect /admin -> /admin/ so relative ../ paths resolve to /
  if (pathname === "/admin") {
    res.writeHead(301, { Location: "/admin/" });
    res.end();
    return;
  }

  // Resolve static file path safely within ROOT
  let relPath = pathname === "/" ? "/index.html" : pathname;
  if (relPath.endsWith("/")) relPath += "index.html";

  const safePath = path.normalize(path.join(ROOT, relPath));
  if (!safePath.startsWith(ROOT)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  fs.stat(safePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("404 Not Found");
      return;
    }

    const ext = path.extname(safePath).toLowerCase();
    const mime = MIME_TYPES[ext] || "application/octet-stream";
    res.writeHead(200, { "Content-Type": mime, "Cache-Control": "no-store" });
    fs.createReadStream(safePath).pipe(res);
  });
});

server.listen(PORT, () => {
  console.log(`Halalteknova server running at http://localhost:${PORT}`);
});
