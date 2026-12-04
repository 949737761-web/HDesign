import fs from "node:fs"
import path from "node:path"

export function writeDocPages(root, components, patterns) {
  const index = {}
  for (const [namespace, sources] of Object.entries({ components, "ai-elements": patterns })) {
    index[namespace] = {}
    for (const [source, docs] of Object.entries(sources)) {
      index[namespace][source] = {}
      for (const [name, doc] of Object.entries(docs)) {
        const directory = path.join(root, "src/official/doc-pages", namespace, source)
        fs.mkdirSync(directory, { recursive: true })
        fs.writeFileSync(path.join(directory, name + ".json"), JSON.stringify(doc) + "\n")
        index[namespace][source][name] = { title: doc.title, description: doc.description }
      }
    }
  }
  fs.writeFileSync(path.join(root, "src/official/doc-index.json"), JSON.stringify(index) + "\n")
  fs.writeFileSync(path.join(root, "src/official/ai-catalog.json"), JSON.stringify(index["ai-elements"].base) + "\n")
}
