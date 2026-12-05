import { createServer } from "node:http";
import { readFileSync, existsSync } from "node:fs";
import { extname, join } from "node:path";
import { exec } from "node:child_process";

const root = new URL(".", import.meta.url).pathname;
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg" };

const server = createServer((req, res) => {
  const path = join(root, (req.url || "/").split("?")[0] === "/" ? "desktop.html" : req.url);
  if (!existsSync(path)) { res.writeHead(404); res.end("non trovato"); return; }
  res.writeHead(200, { "content-type": types[extname(path)] || "application/octet-stream" });
  res.end(readFileSync(path));
});

server.listen(4173, () => {
  const url = "http://127.0.0.1:4173";
  console.log("Michelangelo su", url);
  const open = process.platform === "win32" ? "start" : process.platform === "darwin" ? "open" : "xdg-open";
  exec(`${open} ${url}`);
});
