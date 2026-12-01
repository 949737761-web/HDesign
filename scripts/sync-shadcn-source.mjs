#!/usr/bin/env node
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const upstreamRoot = path.join(packageRoot, "vendor", "shadcn-ui")
const uiRoot = path.join(upstreamRoot, "apps", "v4", "registry", "new-york-v4", "ui")
const registryRoot = path.join(upstreamRoot, "apps", "v4", "registry", "new-york-v4")
const outputPath = path.join(packageRoot, "registry", "shadcn-upstream.json")

if (!fs.existsSync(uiRoot)) {
  throw new Error(`shadcn/ui source directory not found: ${uiRoot}`)
}

const files = fs
  .readdirSync(uiRoot, { withFileTypes: true })
  .filter((entry) => entry.isFile() && entry.name.endsWith(".tsx") && entry.name !== "_registry.ts")
  .map((entry) => entry.name)
  .sort((a, b) => a.localeCompare(b))

const packageAliases = new Map([
  ["@shadcn/react/message-scroller", "@shadcn/react"],
])

const internalUiPattern = /@\/registry\/new-york-v4\/ui\/([a-z0-9-]+)/g
const internalHookPattern = /@\/registry\/new-york-v4\/hooks\/([a-z0-9-]+)/g
const internalLibPattern = /@\/registry\/new-york-v4\/lib\/([a-z0-9-]+)/g

function dependencyName(specifier) {
  if (packageAliases.has(specifier)) return packageAliases.get(specifier)
  if (specifier.startsWith("@")) return specifier.split("/").slice(0, 2).join("/")
  return specifier.split("/")[0]
}

function sourceImports(content) {
  const imports = []
  const pattern = /(?:import|export)\s+(?:[^;]*?\s+from\s+)?["']([^"']+)["']/g
  for (const match of content.matchAll(pattern)) imports.push(match[1])
  return imports
}

function inspectSource(fileName) {
  const content = fs.readFileSync(path.join(uiRoot, fileName), "utf8")
  const imports = sourceImports(content)
  const registryDependencies = new Set()
  for (const match of content.matchAll(internalUiPattern)) registryDependencies.add(match[1])
  const supportFiles = []
  for (const match of content.matchAll(internalHookPattern)) {
    const hookFile = `${match[1]}.ts`
    const sourcePath = path.posix.join("vendor/shadcn-ui/apps/v4/registry/new-york-v4/hooks", hookFile)
    const source = path.join(registryRoot, "hooks", hookFile)
    if (fs.existsSync(source)) supportFiles.push({ path: sourcePath, target: path.posix.join("src/hooks", hookFile), type: "registry:hook" })
  }
  const dependencies = new Set()
  for (const specifier of imports) {
    if (specifier.startsWith(".") || specifier.startsWith("@/")) continue
    const name = dependencyName(specifier)
    if (!["react", "react-dom", "next"].includes(name)) dependencies.add(name)
  }
  return { dependencies: [...dependencies].sort(), registryDependencies: [...registryDependencies].sort(), supportFiles }
}

const items = files.map((fileName) => {
  const name = fileName.replace(/\.tsx$/, "")
  const inspected = inspectSource(fileName)
  return {
    name,
    title: `${name} (shadcn/ui)`,
    type: "registry:ui",
    files: [
      {
        path: path.posix.join("vendor/shadcn-ui/apps/v4/registry/new-york-v4/ui", fileName),
        target: path.posix.join("src/components/ui", fileName),
        type: "registry:ui",
      },
      ...inspected.supportFiles,
    ],
    ...(inspected.dependencies.length > 0 ? { dependencies: inspected.dependencies } : {}),
    ...(inspected.registryDependencies.length > 0 ? { registryDependencies: inspected.registryDependencies } : {}),
    meta: {
      source: "shadcn/ui",
      sourcePath: `apps/v4/registry/new-york-v4/ui/${fileName}`,
      editable: true,
      importAliases: {
        "@/registry/new-york-v4/ui/*": "@/components/ui/*",
        "@/registry/new-york-v4/hooks/*": "@/hooks/*",
        "@/registry/new-york-v4/lib/*": "@/lib/*",
      },
    },
  }
})

const manifest = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "hdesign-shadcn-upstream",
  title: "shadcn/ui 官方源码",
  description: "HDesign 内置的 shadcn/ui new-york-v4 核心 UI 源码清单，可复制到消费者项目继续编辑。",
  upstream: {
    name: "shadcn/ui",
    repository: "https://github.com/shadcn-ui/ui",
    snapshot: "b4a618b97e35f5dadf3a00d51f410c84a2567d4d",
    sourceRoot: "vendor/shadcn-ui/apps/v4/registry/new-york-v4/ui",
  },
  items,
}

fs.writeFileSync(outputPath, `${JSON.stringify(manifest, null, 2)}\n`)
console.log(`Synced ${items.length} shadcn/ui source items to ${path.relative(packageRoot, outputPath)}`)
