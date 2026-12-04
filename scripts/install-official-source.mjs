import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import ts from "typescript"
import { catalog, createThemeCss, normalizeCreateConfig } from "../registry/create-theme.mjs"

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const manifest = JSON.parse(fs.readFileSync(path.join(packageRoot, "registry/official-sources.json"), "utf8"))

export function installOfficialSource({ cwd, names, base, overwrite = false }, ensureDependencies) {
  const projectConfig = path.join(cwd, "components.json")
  const project = fs.existsSync(projectConfig) ? JSON.parse(fs.readFileSync(projectConfig, "utf8")) : {}
  const selected = project.hdesign
  const javascript = project.tsx === false
  base ??= selected?.library ?? "base"
  if (!["base", "radix", "aria"].includes(base)) throw new Error('source add --base must be "base", "radix" or "aria"')
  const available = manifest.files.filter((file) => file.startsWith(`${base}/ui/`)).map((file) => path.basename(file, ".tsx"))
  const examples = manifest.files.filter((file) => file.startsWith(`${base}/examples/`)).map((file) => path.basename(file, ".tsx"))
  const requested = [...new Set(names.includes("all") ? [...available, ...names.filter(name => name !== "all")] : names)]
  for (const name of requested) if (!available.includes(name) && !examples.includes(name) && name !== "theme-provider") throw new Error(`Unknown ${base} source component or example: ${name}`)
  const isRouter = ["react-router.config.ts", "react-router.config.js"].some((file) => fs.existsSync(path.join(cwd, file)))
  const directory = selected?.sourceDirectory ?? (isRouter ? "app" : "src")
  if (![".", "src", "app", "resources/js"].includes(directory)) throw new Error("Unsupported HDesign source directory")
  const configFile = path.join(cwd, "tsconfig.json")
  const config = fs.existsSync(configFile) ? fs.readFileSync(configFile, "utf8") : ""
  const alias = selected?.sourceAlias ?? (isRouter && /"~\/\*"\s*:/.test(config) && !/"@\/\*"\s*:/.test(config) ? "~" : "@")
  if (!["@", "~", "@workspace/ui"].includes(alias)) throw new Error("Unsupported HDesign source alias")
  const packageAliases = project.aliases?.ui?.startsWith("#") ? project.aliases : null
  const imports = packageAliases ? JSON.parse(fs.readFileSync(path.join(cwd, "package.json"), "utf8")).imports ?? {} : null
  if (packageAliases) for (const key of ["ui", "components", "lib", "hooks", "utils"]) {
    if (!packageAliases[key]?.startsWith("#")) throw new Error(`Package imports require a # alias for ${key}`)
  }
  function packageTarget(relative) {
    if (!packageAliases) return null
    const stem = path.posix.basename(relative).replace(/\.tsx?$/, "")
    const extension = javascript ? (relative.endsWith(".tsx") ? ".jsx" : ".js") : path.posix.extname(relative)
    let specifier
    if (relative.startsWith(`${base}/ui/`)) specifier = `${packageAliases.ui}/${stem}`
    else if (relative.startsWith(`${base}/examples/`)) specifier = `${packageAliases.components}/examples/${stem}`
    else if (relative.startsWith(`${base}/app-components/`) || ["shared/link.tsx", "shared/image.tsx"].includes(relative)) specifier = `${packageAliases.components}/hdesign/${stem}`
    else if (relative === `${base}/lib/utils.ts`) specifier = packageAliases.utils
    else if (relative.startsWith(`${base}/lib/`)) specifier = `${packageAliases.lib}/hdesign-${stem}`
    else if (relative.startsWith(`${base}/hooks/`)) specifier = `${packageAliases.hooks}/${stem}`
    else if (relative.startsWith(`${base}/app-hooks/`)) specifier = `${packageAliases.hooks}/hdesign-${stem}`
    else if (relative === "shared/icons.tsx") specifier = `${packageAliases.components}/hdesign/icon-adapter`
    else if (relative === "shared/lucide-icons.tsx") specifier = `${packageAliases.components}/hdesign/icon-glyphs`
    else if (relative === "shared/language-selector.tsx") specifier = `${packageAliases.components}/hdesign/language-selector`
    else if (relative === "foundation/theme-provider.tsx") specifier = `${packageAliases.components}/theme-provider`
    else if (relative === "foundation/menu-appearance.ts") specifier = `${packageAliases.lib}/hdesign-menu-appearance`
    else throw new Error(`Unsupported package import source: ${relative}`)
    const match = Object.keys(imports).sort((a, b) => b.length - a.length).find(key => {
      if (!key.includes("*")) return key === specifier
      const [prefix, suffix] = key.split("*")
      return specifier.startsWith(prefix) && specifier.endsWith(suffix) && specifier.length >= prefix.length + suffix.length
    })
    const mapping = imports[match]
    if (typeof mapping !== "string" || !mapping.startsWith("./")) throw new Error(`A local string package import target is required for ${specifier}`)
    const [prefix, suffix = ""] = match.split("*")
    const capture = match.includes("*") ? specifier.slice(prefix.length, suffix ? -suffix.length : undefined) : ""
    let target = mapping.replaceAll("*", capture)
    const hasExtension = /\.[cm]?[jt]sx?$/.test(target)
    if (hasExtension && !target.endsWith(extension)) throw new Error(`Package import extension for ${specifier} must match ${extension}`)
    if (!hasExtension) { target += extension; specifier += extension }
    const absolute = path.resolve(cwd, target)
    const within = path.relative(cwd, absolute)
    if (within.startsWith("..") || path.isAbsolute(within) || within.split(path.sep).includes("node_modules")) throw new Error(`Package import target escapes the source project: ${target}`)
    return { path: within.replaceAll("\\", "/"), specifier }
  }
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
  requested.filter(name => name !== "theme-provider").forEach((name) => visit(`${base}/${available.includes(name) ? "ui" : "examples"}/${name}.tsx`))
  if (files.has(`${base}/ui/code-block.tsx`)) visit(`${base}/hooks/use-highlighted-code.ts`)
  function destination(relative) {
    if (packageAliases) return packageTarget(relative).path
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
      const mapped = packageAliases ? packageTarget(target).specifier : destination(target).replace(`${directory}/`, `${alias}/`).replace(/\.tsx?$/, "")
      return `from "${mapped}"`
    })
    writes.push([destination(relative), source])
  }
  let styles = fs.readFileSync(path.join(packageRoot, "src/create-preview/preview.css"), "utf8")
    .replace('@import "./tailwind.css";', '@import "./hdesign-state.css";')
    .replace('@import "./style-nova.css" layer(components);', catalog.styles.map(({ name }) => `@import "./hdesign-${name}.css" layer(components);`).join("\n") + '\n@import "./hdesign-additions.css" layer(components);')
    .replace(/^@import "\.\/style-(?:vega|maia|lyra|mira|luma|sera|rhea)\.css" layer\(components\);\r?\n/gm, "")
    .replace('@source "./**/*.{ts,tsx}";', '@source "../components/**/*.{js,jsx,ts,tsx}";')
    .replace(/@font-face[^\n]+\r?\n/g, "")
    .replace(/\/\* The official seven-column specimen[\s\S]*$/, "")
  const selectedConfig = selected ? normalizeCreateConfig(selected) : null
  const stylesheet = `${directory}/styles/hdesign-official.css`
  if (packageAliases) {
    // Keep discovery stable when a later add introduces another source folder.
    // Derive roots from configured import targets rather than requested files.
    const sourceRoots = Object.entries(imports).flatMap(([key, mapping]) => {
      if (typeof mapping !== "string" || !mapping.startsWith("./")) return []
      const prefix = key.split("*")[0]
      if (!Object.values(packageAliases).some(value => typeof value === "string" && (value.startsWith(prefix) || key.startsWith(value + "/") || key === value))) return []
      const fixed = mapping.split("*")[0]
      const folder = fixed.endsWith("/") ? fixed.slice(0, -1) : path.posix.dirname(fixed)
      const relative = path.relative(cwd, path.resolve(cwd, folder))
      if (relative.startsWith("..") || path.isAbsolute(relative) || relative.split(path.sep).includes("node_modules")) return []
      return [path.posix.relative(path.posix.dirname(stylesheet), relative.replaceAll("\\", "/")) || "."]
    })
    styles += "\n" + [...new Set(sourceRoots)].sort().map(folder => `@source "${folder}";`).join("\n") + "\n"
  }
  const existingStylesheet = path.join(cwd, stylesheet)
  const appliedStyles = fs.existsSync(existingStylesheet) ? fs.readFileSync(existingStylesheet, 'utf8') : ''
  writes.push([stylesheet, appliedStyles.includes('/* HDesign applied preset: start */') ? appliedStyles : styles + (selectedConfig ? '\n' + createThemeCss(selectedConfig) : "")])
  for (const { name } of catalog.styles) writes.push([`${directory}/styles/hdesign-${name}.css`, fs.readFileSync(path.join(packageRoot, `src/create-preview/style-${name}.css`), "utf8")])
  writes.push([`${directory}/styles/hdesign-additions.css`, fs.readFileSync(path.join(packageRoot, "src/official/style-additions.css"), "utf8")])
  writes.push([`${directory}/styles/hdesign-state.css`, fs.readFileSync(path.join(packageRoot, "src/create-preview/tailwind.css"), "utf8")])
  writes.push([`${directory}/components/ui/HDesign-LICENSE.md`, fs.readFileSync(path.join(packageRoot, "vendor/shadcn-ui/LICENSE.md"), "utf8")])
  writes.push([packageAliases ? packageTarget("foundation/menu-appearance.ts").path : `${directory}/lib/hdesign-menu-appearance.ts`, fs.readFileSync(path.join(packageRoot, "src/create-preview/menu-appearance.ts"), "utf8")])
  if (requested.includes("theme-provider")) writes.push([packageAliases ? packageTarget("foundation/theme-provider.tsx").path : `${directory}/components/theme-provider.tsx`, fs.readFileSync(path.join(packageRoot, "src/foundation/theme-provider.tsx"), "utf8")])
  // Keep JSX editable, stripping only TypeScript syntax and type-only imports.
  // A compiler transform handles generics and `satisfies` without regex damage.
  if (javascript) {
    for (const write of writes) {
      if (!/\.[jt]sx?$/.test(write[0])) continue
      const result = ts.transpileModule(write[1], {
        fileName: write[0].replace(/\.jsx$/, ".tsx").replace(/\.js$/, ".ts"), reportDiagnostics: true,
        compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, jsx: ts.JsxEmit.Preserve },
      })
      const errors = result.diagnostics?.filter(item => item.category === ts.DiagnosticCategory.Error)
      if (errors?.length) throw new Error(`JavaScript conversion failed: ${write[0]}: ${ts.flattenDiagnosticMessageText(errors[0].messageText, " ")}`)
      write[0] = write[0].replace(/\.tsx$/, ".jsx").replace(/\.ts$/, ".js")
      write[1] = result.outputText
    }
  }
  if (!fs.existsSync(path.join(cwd, "postcss.config.mjs")) && !fs.existsSync(path.join(cwd, "postcss.config.js")) && !fs.existsSync(path.join(cwd, "postcss.config.cjs"))) writes.push(["postcss.config.mjs", 'export default { plugins: { "@tailwindcss/postcss": {} } }\n'])
  // Inspect every target before writing. An overlap never partially installs.
  for (const [relative, source] of writes) {
    const target = path.join(cwd, relative)
    const counterpart = /\.jsx?$/.test(relative) ? relative.replace(/\.jsx$/, ".tsx").replace(/\.js$/, ".ts") : /\.tsx?$/.test(relative) ? relative.replace(/\.tsx$/, ".jsx").replace(/\.ts$/, ".js") : null
    if (counterpart && fs.existsSync(path.join(cwd, counterpart))) throw new Error(`Source language conflict: ${counterpart}; resolve the existing file before changing components.json tsx`)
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
  console.log(`Import "${packageAliases ? stylesheet : alias + '/styles/hdesign-official.css'}" once in your application entry; add className="style-${selectedConfig?.style ?? "nova"}" to the root html element.`)
  console.log(`For menu appearance, call observeMenuAppearance(document, "${selectedConfig?.menu ?? "default"}") from ${packageAliases ? packageTarget("foundation/menu-appearance.ts").specifier : alias + '/lib/hdesign-menu-appearance'} in your root effect and return its cleanup.`)
  console.log(`Use ${packageAliases?.ui ?? alias + '/components/ui'}/<component> imports. Existing Tailwind/PostCSS configuration must enable @tailwindcss/postcss.`)
}
