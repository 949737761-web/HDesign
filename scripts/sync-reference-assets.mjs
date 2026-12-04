import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const reference = fs.readFileSync(path.join(root, "vendor/shadcn-ui/apps/v4/content/docs/installation/index.mdx"), "utf8")
const output = path.join(root, "public/assets/frameworks")
fs.mkdirSync(output, { recursive: true })
for (const match of reference.matchAll(/<LinkedCard href="\/docs\/installation\/([a-z-]+)">\s*(<svg[\s\S]*?<\/svg>)/g)) {
  const svg = match[2].replace(/className="[^"]*"/g, "").replace(/fill="currentColor"/g, 'fill="#171717"')
  fs.writeFileSync(path.join(output, `${match[1]}.svg`), svg)
}
const darkMode = fs.readFileSync(path.join(root, "vendor/shadcn-ui/apps/v4/content/docs/dark-mode/index.mdx"), "utf8")
for (const match of darkMode.matchAll(/<LinkedCard href="\/docs\/dark-mode\/([a-z-]+)">\s*(<svg[\s\S]*?<\/svg>)/g)) {
  if (fs.existsSync(path.join(output, `${match[1]}.svg`))) continue
  fs.writeFileSync(path.join(output, `${match[1]}.svg`), match[2].replace(/className="[^"]*"/g, "").replace(/fill="currentColor"/g, 'fill="#171717"').replace(/[ \t]+$/gm, ""))
}
for (const theme of ["light", "dark"]) {
  fs.copyFileSync(path.join(root, `vendor/shadcn-ui/apps/v4/public/images/full-${theme}.png`), path.join(root, `public/assets/shadcn-home-${theme}.png`))
}
const qrSource = fs.readFileSync(path.join(root, "vendor/shadcn-ui/apps/v4/app/(app)/(root)/cards/qr-connect.tsx"), "utf8")
const cells = [...qrSource.matchAll(/"([01]{21})"/g)].map((match) => match[1])
const rects = cells.flatMap((row, y) => [...row].flatMap((cell, x) => cell === "1" ? [`<rect x="${x}" y="${y}" width="1" height="1"/>`] : [])).join("")
fs.writeFileSync(path.join(root, "public/assets/demo-device-qr.svg"), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 21" shape-rendering="crispEdges"><rect width="21" height="21" fill="white"/><g fill="black">${rects}</g></svg>`)
console.log("Synced upstream framework marks and responsive home assets (MIT).")
