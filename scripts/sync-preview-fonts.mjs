import fs from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const destination = path.join(root, "public/fonts")
await fs.mkdir(destination, { recursive: true })
const assets = [
  ["Inter.woff2", "https://cdn.jsdelivr.net/npm/@fontsource-variable/inter@5.2.8/files/inter-latin-wght-normal.woff2"],
  ["Inter-OFL.txt", "https://raw.githubusercontent.com/google/fonts/main/ofl/inter/OFL.txt"],
  ["Geist.ttf", "https://raw.githubusercontent.com/google/fonts/main/ofl/geist/Geist%5Bwght%5D.ttf"],
  ["Geist-OFL.txt", "https://raw.githubusercontent.com/google/fonts/main/ofl/geist/OFL.txt"],
]
for (const [file, source] of assets) {
  const response = await fetch(source, { signal: AbortSignal.timeout(30000) })
  if (!response.ok) throw new Error(`${file}: HTTP ${response.status}`)
  await fs.writeFile(path.join(destination, file), Buffer.from(await response.arrayBuffer()))
  console.log(`Synced ${file}`)
}
