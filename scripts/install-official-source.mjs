import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { catalog, createThemeCss, normalizeCreateConfig } from "../registry/create-theme.mjs"

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const manifest = JSON.parse(fs.readFileSync(path.join(packageRoot, "registry/official-sources.json"), "utf8"))

export function installOfficialSource({ cwd, names, base, overwrite = false }, ensureDependencies) {
  const projectConfig = path.join(cwd, "components.json")
  const selected = fs.existsSync(projectConfig) ? JSON.parse(fs.readFileSync(projectConfig, "utf8")).hdesign : null
  base ??= selected?.library ?? "base"
  if (!["base", "radix", "aria"].includes(base)) throw new Error('source add --base must be "base", "radix" or "aria"')
  const available = manifest.files.filter((file) => file.startsWith(`${base}/ui/`)).map((file) => path.basename(file, ".tsx"))
  const examples = manifest.files.filter((file) => file.startsWith(`${base}/examples/`)).map((file) => path.basename(file, ".tsx"))
  const requested = names.includes("all") ? available : names
  for (const name of requested) if (!available.includes(name) && !examples.includes(name)) throw new Error(`Unknown ${base} source component or example: ${name}`)
  const isRouter = ["react-router.config.ts", "react-router.config.js"].some((file) => fs.existsSync(path.join(cwd, file)))
  const directory = selected?.sourceDirectory ?? (isRouter ? "app" : "src")
  if (![".", "src", "app", "resources/js"].includes(directory)) throw new Error("Unsupported HDesign source directory")
  const configFile = path.join(cwd, "tsconfig.json")
  const config = fs.existsSync(configFile) ? fs.readFileSync(configFile, "utf8") : ""
  const alias = selected?.sourceAlias ?? (isRouter && /"~\/\*"\s*:/.test(config) && !/"@\/\*"\s*:/.test(config) ? "~" : "@")
  if (!["@", "~", "@workspace/ui"].includes(alias)) throw new Error("Unsupported HDesign source alias")
  const files = new Set()
  function visit(relative) {
    if (files.has(relative)) return
    files.add(relative)
    const source = fs.readFileSync(path.join(packageRoot, "src/official", relative), "utf8")
    for (const [, module] of source.matchAll(/from "([^\"]+)"/g)) {
      if (!module.startsWith(".")) continue
      const absolute = path.posix.normalize(path.posix.join(path.posix.dirname(relative), module))
      const target = [absolute + ".tsx", absolute + ".ts"].find((candidate) => fs.existsSync(path.join(packageRoot, "src/official", candidate)))
      if (!target) throw new Error(`Unresolved source dependency: ${relative}: ${module}`)
      visit(target)
    }
  }
  requested.forEach((name) => visit(`${base}/${available.includes(name) ? "ui" : "examples"}/${name}.tsx`))
  if (files.has(`${base}/ui/code-block.tsx`)) visit(`${base}/hooks/use-highlighted-code.ts`)
  function destination(relative) {
    if (relative.startsWith(`${base}/ui/`)) return `${directory}/components/ui/${path.posix.basename(relative)}`
    if (relative.startsWith(`${base}/examples/`)) return `${directory}/components/examples/${path.posix.basename(relative)}`
    if (relative.startsWith(`${base}/app-components/`)) return `${directory}/components/hdesign/${path.posix.basename(relative)}`
    if (relative.startsWith(`${base}/lib/`)) return `${directory}/lib/hdesign-${path.posix.basename(relative)}`
    if (relative.startsWith(`${base}/hooks/`)) return `${directory}/hooks/${path.posix.basename(relative)}`
    if (relative.startsWith(`${base}/app-hooks/`)) return `${directory}/hooks/hdesign-${path.posix.basename(relative)}`
    if (relative === "shared/icons.tsx") return `${directory}/icons/hdesign-official.tsx`
    if (relative === "shared/lucide-icons.tsx") return `${directory}/icons/hdesign-glyphs.tsx`
    if (relative === "shared/language-selector.tsx") return `${directory}/lib/hdesign-language-selector.tsx`
    if (["shared/link.tsx", "shared/image.tsx"].includes(relative)) return `${directory}/components/hdesign/${path.posix.basename(relative)}`
    throw new Error(`Unsupported consumer file: ${relative}`)
  }
  const writes = []
  const dependencies = new Set()
  for (const relative of files) {
    let source = fs.readFileSync(path.join(packageRoot, "src/official", relative), "utf8")
    source = source.replace(/from "([^\"]+)"/g, (all, module) => {
      if (!module.startsWith(".")) { if (!["react", "react-dom"].includes(module)) dependencies.add(module); return all }
      const absolute = path.posix.normalize(path.posix.join(path.posix.dirname(relative), module))
      const target = [...files].find((candidate) => candidate === absolute + ".tsx" || candidate === absolute + ".ts")
      const mapped = destination(target).replace(`${directory}/`, `${alias}/`).replace(/\.tsx?$/, "")
      return `from "${mapped}"`
    })
    writes.push([destination(relative), source])
  }
  const styles = fs.readFileSync(path.join(packageRoot, "src/create-preview/preview.css"), "utf8")
    .replace('@import "./tailwind.css";', '@import "./hdesign-state.css";')
    .replace('@import "./style-nova.css" layer(components);', catalog.styles.map(({ name }) => `@import "./hdesign-${name}.css" layer(components);`).join("\n") + '\n@import "./hdesign-additions.css" layer(components);')
    .replace(/^@import "\.\/style-(?:vega|maia|lyra|mira|luma|sera|rhea)\.css" layer\(components\);\r?\n/gm, "")
    .replace('@source "./**/*.{ts,tsx}";', '@source "../components/**/*.{ts,tsx}";')
    .replace(/@font-face[^\n]+\r?\n/g, "")
    .replace(/\/\* The official seven-column specimen[\s\S]*$/, "")
  const selectedConfig = selected ? normalizeCreateConfig(selected) : null
  const stylesheet = `${directory}/styles/hdesign-official.css`
  const existingStylesheet = path.join(cwd, stylesheet)
  const appliedStyles = fs.existsSync(existingStylesheet) ? fs.readFileSync(existingStylesheet, 'utf8') : ''
  writes.push([stylesheet, appliedStyles.includes('/* HDesign applied preset: start */') ? appliedStyles : styles + (selectedConfig ? '\n' + createThemeCss(selectedConfig) : "")])
  for (const { name } of catalog.styles) writes.push([`${directory}/styles/hdesign-${name}.css`, fs.readFileSync(path.join(packageRoot, `src/create-preview/style-${name}.css`), "utf8")])
  writes.push([`${directory}/styles/hdesign-additions.css`, fs.readFileSync(path.join(packageRoot, "src/official/style-additions.css"), "utf8")])
  writes.push([`${directory}/styles/hdesign-state.css`, fs.readFileSync(path.join(packageRoot, "src/create-preview/tailwind.css"), "utf8")])
  writes.push([`${directory}/components/ui/HDesign-LICENSE.md`, fs.readFileSync(path.join(packageRoot, "vendor/shadcn-ui/LICENSE.md"), "utf8")])
  writes.push([`${directory}/lib/hdesign-menu-appearance.ts`, fs.readFileSync(path.join(packageRoot, "src/create-preview/menu-appearance.ts"), "utf8")])
  if (!fs.existsSync(path.join(cwd, "postcss.config.mjs")) && !fs.existsSync(path.join(cwd, "postcss.config.js")) && !fs.existsSync(path.join(cwd, "postcss.config.cjs"))) writes.push(["postcss.config.mjs", 'export default { plugins: { "@tailwindcss/postcss": {} } }\n'])
  // Inspect every target before writing. An overlap never partially installs.
  for (const [relative, source] of writes) {
    const target = path.join(cwd, relative)
    if (fs.existsSync(target) && fs.readFileSync(target, "utf8") !== source && !overwrite) throw new Error(`target exists: ${relative}; inspect it before using --overwrite`)
  }
  const item = { dependencies: [...dependencies] }
  ensureDependencies(cwd, [item], true)
  if (selected?.monorepo && alias === "@workspace/ui" && path.basename(cwd) === "ui" && path.basename(path.dirname(cwd)) === "packages") {
    const appRoot = path.resolve(cwd, "../../apps/web")
    const appManifestPath = path.join(appRoot, "package.json")
    const uiManifestPath = path.join(cwd, "package.json")
    if (fs.existsSync(appManifestPath) && fs.existsSync(uiManifestPath)) {
      const app = JSON.parse(fs.readFileSync(appManifestPath, "utf8"))
      if (app.dependencies?.[alias]?.startsWith("workspace:")) {
        const ui = JSON.parse(fs.readFileSync(uiManifestPath, "utf8"))
        // SSR output resolves external imports from apps/web, not packages/ui.
        ensureDependencies(appRoot, [item], true, ui.dependencies)
      }
    }
  }
  for (const [relative, source] of writes) {
    const target = path.join(cwd, relative)
    fs.mkdirSync(path.dirname(target), { recursive: true })
    fs.writeFileSync(target, source)
    console.log(`copied ${relative}`)
  }
  console.log(`Installed ${requested.length} ${base} component/example entry(s), including ${files.size} source files.`)
  console.log(`Import "${alias}/styles/hdesign-official.css" once in your application entry; add className="style-${selectedConfig?.style ?? "nova"}" to the root html element.`)
  console.log(`For menu appearance, call observeMenuAppearance(document, "${selectedConfig?.menu ?? "default"}") from ${alias}/lib/hdesign-menu-appearance in your root effect and return its cleanup.`)
  console.log(`Use ${alias}/components/ui/<component> imports. Existing Tailwind/PostCSS configuration must enable @tailwindcss/postcss.`)
}
