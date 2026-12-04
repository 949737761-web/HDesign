// Fetch only the explicitly selected official additions. The original vendor
// snapshot remains unchanged; existing dependency APIs continue using that pin.
import fs from "node:fs"
import path from "node:path"
import crypto from "node:crypto"
import { execFile } from "node:child_process"
import { promisify } from "node:util"

const snapshot = "c1ead5c92572ce6e95dc7bb3221feaf2b3aa59a7"
const components = ["code-block", "trace"]
const patterns = ["chain-of-thought", "chat", "checkpoint", "confirmation", "context", "file-tree", "inline-citation", "message", "model-selector", "plan", "prompt-input", "queue", "reasoning", "sources", "stack-trace", "subagent", "suggestion", "task", "terminal", "test-results", "tool"]
const original = path.resolve("vendor/shadcn-ui/apps/v4")
const output = path.resolve("vendor/shadcn-additions/apps/v4")
const manifestPath = path.resolve("vendor/shadcn-additions/manifest.json")
const existingHashes = new Map(fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, "utf8")).files.map(({ file, sha256 }) => [file, sha256]) : [])
const snapshotFile = path.resolve("vendor/shadcn-additions/snapshot.txt")
fs.mkdirSync(path.dirname(snapshotFile), { recursive: true })
if (fs.existsSync(snapshotFile) && fs.readFileSync(snapshotFile, "utf8").trim() !== snapshot) throw new Error("Addition snapshot differs. Choose a separate vendor directory for the new pin.")
fs.writeFileSync(snapshotFile, snapshot + "\n")
const runFile = promisify(execFile)
const files = new Map()
async function download(file) {
  if (files.has(file)) return files.get(file)
  const destination = path.join(output, file)
  const request = (async () => {
    if (fs.existsSync(destination)) {
      const source = fs.readFileSync(destination, "utf8")
      if (existingHashes.has(file) && crypto.createHash("sha256").update(source).digest("hex") !== existingHashes.get(file)) throw new Error(`Modified vendor addition: ${file}. Preserve or review edits before fetching again.`)
      return source
    }
    const { stdout: source } = await runFile(process.platform === "win32" ? "curl.exe" : "curl", ["--fail", "--silent", "--show-error", "--location", "--retry", "2", "--retry-connrefused", "--connect-timeout", "10", "--max-time", "30", `https://raw.githubusercontent.com/shadcn-ui/ui/${snapshot}/apps/v4/${file}`], { encoding: "utf8", windowsHide: true, maxBuffer: 2 * 1024 * 1024 })
    fs.mkdirSync(path.dirname(destination), { recursive: true })
    fs.writeFileSync(destination, source)
    return source
  })().catch(error => { files.delete(file); throw error })
  files.set(file, request)
  return request
}
function resolve(module, base) {
  if (module.endsWith("/icon-placeholder") || module === "@/components/language-selector" || module === "@/registry/icons/__lucide__") return null
  if (module.startsWith("@/registry/bases/")) return module.slice(2)
  if (module.startsWith("@/components/ui/")) return `registry/bases/${base}/ui/${module.slice("@/components/ui/".length)}`
  if (module === "@/hooks/use-highlighted-code") return `registry/bases/${base}/hooks/use-highlighted-code`
  if (module.startsWith("@/styles/")) return module.replace(/^@\/styles\/(base|radix|aria)-[^/]+\//, "registry/bases/$1/").replace('/ui-rtl/', '/ui/')
  if (module.startsWith("@/examples/")) return module.slice(2)
  if (/^@\/(?:lib|components|hooks)\//.test(module)) return module.slice(2)
  return null
}
const visited = new Set()
async function collect(file) {
  if (visited.has(file)) return
  visited.add(file)
  const source = await download(file)
  for (const [, module] of source.matchAll(/from ["']([^"']+)["']/g)) {
    const base = file.match(/(?:examples|registry\/bases)\/(base|radix|aria)\//)?.[1]
    let target = resolve(module, base)
    if (module.startsWith(".")) target = path.posix.normalize(path.posix.join(path.posix.dirname(file), module))
    if (!target) continue
    const choices = (target.includes("/hooks/") ? [".ts", ".tsx"] : [".tsx", ".ts"]).map(extension => target + extension)
    if (choices.some(candidate => fs.existsSync(path.join(original, candidate)))) continue
    let found = false
    for (const candidate of choices) {
      try { await download(candidate) } catch { continue }
      await collect(candidate); found = true; break
    }
    if (!found) throw new Error(`Unresolved addition import ${file}: ${module}`)
  }
}
await Promise.all(["base", "radix", "aria"].flatMap(base => components.map(async component => {
  const mdx = await download(`content/docs/components/${base}/${component}.mdx`)
  await collect(`registry/bases/${base}/ui/${component}.tsx`)
  // Syntax highlighting is optional at runtime but part of the installed source.
  if (component === "code-block") await collect(`registry/bases/${base}/hooks/use-highlighted-code.ts`)
  for (const [, name] of mdx.matchAll(/<ComponentPreview\b[\s\S]*?name="([^"]+)"[\s\S]*?\/>/g)) await collect(`examples/${base}/${name}.tsx`)
})))
// Agent interface patterns are compositions of the pinned primitives. Keep
// their namespace separate from same-named core docs such as Message.
await download("content/docs/ai-elements/index.mdx")
await download("content/docs/ai-elements/meta.json")
for (const base of ["base", "radix", "aria"]) {
  await download(`content/docs/ai-elements/${base}/meta.json`)
  for (const pattern of patterns) {
    const mdx = await download(`content/docs/ai-elements/${base}/${pattern}.mdx`)
    for (const [, name] of mdx.matchAll(/<ComponentPreview\b[\s\S]*?name="([^"]+)"[\s\S]*?\/>/g)) await collect(`examples/${base}/${name}.tsx`)
  }
}
for (const style of ["nova", "rhea"]) await download(`registry/styles/style-${style}.css`)
const manifest = { repository: "https://github.com/shadcn-ui/ui", snapshot, components, patterns, files: [] }
for (const [file, promise] of files) manifest.files.push({ file, sha256: crypto.createHash("sha256").update(await promise).digest("hex") })
manifest.files.sort((a, b) => a.file.localeCompare(b.file))
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n")
fs.copyFileSync("vendor/shadcn-ui/LICENSE.md", "vendor/shadcn-additions/LICENSE.md")
console.log(`Fetched ${manifest.files.length} official additions at ${snapshot}`)
