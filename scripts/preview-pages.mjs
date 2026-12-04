// Serve the exact GitHub Pages artifact, including its real 404 fallback.
import http from "node:http"
import fs from "node:fs/promises"
import path from "node:path"

const root = path.resolve(process.argv[2] || "dist")
const base = process.env.HDESIGN_BASE_PATH || "/HDesign/"
const port = Number(process.env.PORT || 5176)
const types = { ".txt": "text/plain; charset=utf-8", ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".ttf": "font/ttf" }
http.createServer(async (request, response) => {
  const url = new URL(request.url, "http://localhost")
  if (url.pathname === base.slice(0, -1)) { response.writeHead(301, { Location: base + url.search }); response.end(); return }
  if (!url.pathname.startsWith(base)) { response.writeHead(404); response.end("Not found"); return }
  try {
    const relative = decodeURIComponent(url.pathname.slice(base.length)) || "index.html"
    let target = path.resolve(root, relative)
    if (!target.startsWith(root + path.sep)) throw new Error("Invalid path")
    if ((await fs.stat(target)).isDirectory()) {
      if (!url.pathname.endsWith("/")) {
        response.writeHead(301, { Location: url.pathname + "/" + url.search })
        response.end()
        return
      }
      target = path.join(target, "index.html")
    }
    const body = await fs.readFile(target)
    response.writeHead(200, { "Content-Type": types[path.extname(target)] || "application/octet-stream" })
    response.end(body)
  } catch {
    response.writeHead(404, { "Content-Type": "text/html; charset=utf-8" })
    response.end(await fs.readFile(path.join(root, "404.html")).catch(() => "Preview build is not available yet."))
  }
}).listen(port, "127.0.0.1", () => console.log(`GitHub Pages simulation: http://127.0.0.1:${port}${base} (${root})`))
