import fs from "node:fs"
import path from "node:path"
const root = path.resolve("src/official")
const index = JSON.parse(fs.readFileSync(path.join(root, "doc-index.json"), "utf8"))
let pages = 0
for (const [namespace, file] of [["components", "docs.json"], ["ai-elements", "ai-docs.json"]]) {
  const docs = JSON.parse(fs.readFileSync(path.join(root, file), "utf8"))
  for (const [source, entries] of Object.entries(docs)) for (const [name, doc] of Object.entries(entries)) {
    const saved = fs.readFileSync(path.join(root, "doc-pages", namespace, source, name + ".json"), "utf8")
    if (JSON.stringify(JSON.parse(saved)) !== JSON.stringify(doc)) throw new Error(`Stale route data: ${namespace}/${source}/${name}`)
    if (index[namespace][source][name]?.title !== doc.title) throw new Error(`Missing index entry: ${namespace}/${source}/${name}`)
    for (const example of doc.examples) if (!fs.existsSync(path.join(root, example.file))) throw new Error(`Missing source: ${example.file}`)
    if (namespace === "ai-elements" && doc.installNames[0] !== doc.examples[0].name) throw new Error(`AI source command omits full example: ${name}`)
    pages++
  }
}
const renderer = fs.readFileSync("src/OfficialComponentDoc.tsx", "utf8")
if (renderer.includes('from "./official/docs.json"') || !renderer.includes('import.meta.glob<{ default: Doc }>')) throw new Error("Document renderer no longer loads individual routes")
console.log(`Documentation split valid: ${pages} routes; complete source entries, generated data and compact index agree.`)
