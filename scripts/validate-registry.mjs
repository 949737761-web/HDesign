import fs from "node:fs"
import path from "node:path"

const root = process.cwd()
const registryPath = path.join(root, "registry", "registry.json")
const registry = JSON.parse(fs.readFileSync(registryPath, "utf8"))
const upstreamRegistryPath = path.join(root, "registry", "shadcn-upstream.json")
const upstreamRegistry = JSON.parse(fs.readFileSync(upstreamRegistryPath, "utf8"))
const errors = []
const names = new Set()
if (registry.name !== "hdesign-medical-ui") errors.push("registry name must be hdesign-medical-ui")
if (registry.iconLibrary !== "tabler") errors.push("registry iconLibrary must be tabler")
for (const item of registry.items ?? []) {
  if (names.has(item.name)) errors.push(`duplicate item: ${item.name}`)
  names.add(item.name)
  for (const file of item.files ?? []) {
    if (!fs.existsSync(path.join(root, file.path))) errors.push(`${item.name}: missing ${file.path}`)
  }
  if (item.meta?.figmaNodeId && !/^\d+:\d+$/.test(item.meta.figmaNodeId)) errors.push(`${item.name}: invalid Figma node id`)
}
for (const item of registry.items ?? []) {
  for (const dependency of item.registryDependencies ?? []) {
    if (!names.has(dependency)) errors.push(`${item.name}: unknown registry dependency ${dependency}`)
  }
}
const upstreamNames = new Set()
for (const item of upstreamRegistry.items ?? []) {
  if (upstreamNames.has(item.name)) errors.push(`duplicate upstream item: ${item.name}`)
  upstreamNames.add(item.name)
  for (const file of item.files ?? []) {
    if (!fs.existsSync(path.join(root, file.path))) errors.push(`${item.name}: missing upstream source ${file.path}`)
    const validTarget = file.type === "registry:hook"
      ? file.target?.startsWith("src/hooks/")
      : file.target?.startsWith("src/components/ui/")
    if (!validTarget) errors.push(`${item.name}: invalid upstream target ${file.target ?? ""}`)
  }
}
if (upstreamRegistry.upstream?.snapshot !== registry.upstream?.snapshot) errors.push("upstream snapshot mismatch")
if (upstreamNames.size !== 61) errors.push(`expected 61 shadcn/ui core source items, found ${upstreamNames.size}`)

const upstreamRoot = path.join(root, "vendor", "shadcn-ui")
for (const required of ["LICENSE.md", "package.json", "apps", "packages", "templates", "skills"]) {
  if (!fs.existsSync(path.join(upstreamRoot, required))) errors.push(`incomplete shadcn/ui mirror: missing ${required}`)
}
if (errors.length) {
  console.error(errors.join("\n"))
  process.exit(1)
}
console.log(`Registry valid: ${registry.items.length} HDesign items, ${upstreamNames.size} shadcn/ui core source items`)
