import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const output = path.join(root, "dist-lib")
if (fs.existsSync(output)) fs.rmSync(output, { recursive: true, force: true })
