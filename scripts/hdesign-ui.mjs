#!/usr/bin/env node
import fs from "node:fs"
import path from "node:path"
import process from "node:process"
import { fileURLToPath } from "node:url"
import { installOfficialSource } from "./install-official-source.mjs"

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const packageManifest = JSON.parse(fs.readFileSync(path.join(packageRoot, "package.json"), "utf8"))
const registry = JSON.parse(fs.readFileSync(path.join(packageRoot, "registry", "registry.json"), "utf8"))
const items = new Map((registry.items ?? []).map((item) => [item.name, item]))
const upstreamRegistryPath = path.join(packageRoot, "registry", "shadcn-upstream.json")
const upstreamRegistry = fs.existsSync(upstreamRegistryPath)
  ? JSON.parse(fs.readFileSync(upstreamRegistryPath, "utf8"))
  : { items: [] }
const upstreamItems = new Map((upstreamRegistry.items ?? []).map((item) => [item.name, item]))
const presets = {
  b0: { style: "nova", base: "neutral", theme: "hdesign", chart: "neutral", heading: "noto-sans-sc", font: "noto-sans-sc", radius: "default", menu: "solid", accent: "subtle" },
  b1: { style: "vega", base: "gray", theme: "blue", chart: "blue", heading: "noto-sans-sc", font: "noto-sans-sc", radius: "rounded", menu: "soft", accent: "solid" },
  b2: { style: "maia", base: "stone", theme: "green", chart: "green", heading: "noto-sans-sc", font: "noto-sans-sc", radius: "compact", menu: "compact-solid", accent: "muted" },
}
const themeColors = { hdesign: ["#1c8da0", "#ffffff", "#e7f4f5", "#052d33", "#bce9ef"], neutral: ["#18181b", "#ffffff", "#f4f4f5", "#18181b", "#f4f4f5"], blue: ["#2563eb", "#ffffff", "#eff6ff", "#1e3a8a", "#bfdbfe"], green: ["#15803d", "#ffffff", "#f0fdf4", "#14532d", "#bbf7d0"], rose: ["#e11d48", "#ffffff", "#fff1f2", "#881337", "#fecdd3"] }
const baseColors = { neutral: ["#fafafa", "#f4f4f5", "#e4e4e7"], stone: ["#fafaf9", "#f5f5f4", "#e7e5e4"], gray: ["#f9fafb", "#f3f4f6", "#e5e7eb"], zinc: ["#fafafa", "#f4f4f5", "#e4e4e7"] }
const chartColors = { neutral: "#71717a", blue: "#3b82f6", green: "#22c55e", orange: "#f97316" }
const fontFamilies = { "noto-sans-sc": '"Noto Sans SC", "PingFang SC", sans-serif', inter: 'Inter, "Noto Sans SC", sans-serif', geist: 'Geist, "Noto Sans SC", sans-serif' }
const radii = { default: ["4px", "8px", "12px"], compact: ["2px", "4px", "8px"], rounded: ["8px", "12px", "18px"] }
const shadows = { nova: "0 1px 2px rgb(24 24 27 / 6%)", vega: "0 8px 24px rgb(24 24 27 / 9%)", maia: "0 14px 34px rgb(24 24 27 / 12%)" }
const menuColors = { solid: "#2d2d30", soft: "#343438", "compact-solid": "#242427" }
const accentColors = { subtle: "#3f3f46", solid: null, muted: "#35353a" }
const optionValues = { style: shadows, base: baseColors, theme: themeColors, chart: chartColors, heading: fontFamilies, font: fontFamilies, radius: radii, menu: menuColors, accent: accentColors }

function usage() {
  console.log('Official Nova sources: hdesign source add <component-or-example...|all> --base base|radix [--cwd <dir>] [--overwrite]\n')
  console.log(`HDesign Medical UI CLI\n\nCommands:\n  hdesign init [--cwd <dir>] [--preset b0|b1|b2] [--theme <name>] [--base <name>] [--radius <name>] [--overwrite]\n  hdesign list\n  hdesign add <component...> [--cwd <dir>] [--overwrite]\n  hdesign upstream list\n  hdesign upstream add <component...|all> [--cwd <dir>] [--overwrite]\n\nThe init command creates source-owned tokens and configuration.\nThe add command copies editable HDesign source.\nThe upstream command copies official shadcn/ui source into src/components/ui.`)
}

function parseArgs(argv) {
  const values = { command: argv[0], names: [], cwd: process.cwd(), overwrite: false, preset: "b0", options: {} }
  for (let i = 1; i < argv.length; i += 1) {
    const arg = argv[i]
    if (arg === "--cwd") values.cwd = path.resolve(argv[++i])
    else if (arg === "--preset") values.preset = argv[++i] ?? "b0"
    else if (arg.slice(2) in optionValues) values.options[arg.slice(2)] = argv[++i]
    else if (arg === "--overwrite") values.overwrite = true
    else if (!arg.startsWith("-")) values.names.push(arg)
  }
  return values
}

function resolveItems(names) {
  const resolved = new Map()
  function visit(name) {
    if (resolved.has(name)) return
    const item = items.get(name)
    if (!item) throw new Error(`Unknown registry item: ${name}`)
    resolved.set(name, item)
    for (const dependency of item.registryDependencies ?? []) visit(dependency)
  }
  names.forEach(visit)
  return [...resolved.values()]
}

function copyItem(item, targetRoot, overwrite) {
  for (const file of item.files ?? []) {
    const source = path.join(packageRoot, file.path)
    const targetPath = file.target ?? file.path
    const target = path.join(targetRoot, targetPath)
    if (!fs.existsSync(source)) throw new Error(`${item.name}: source file not found: ${file.path}`)
    const isUpstreamSource = item.meta?.source === "shadcn/ui"
    const output = isUpstreamSource && source.endsWith(".tsx")
      ? Buffer.from(fs.readFileSync(source, "utf8")
        .replaceAll("@/registry/new-york-v4/ui/", "@/components/ui/")
        .replaceAll("@/registry/new-york-v4/hooks/", "@/hooks/")
        .replaceAll("@/registry/new-york-v4/lib/", "@/lib/"))
      : fs.readFileSync(source)
    if (fs.existsSync(target) && !overwrite) {
      if (output.equals(fs.readFileSync(target))) continue
      throw new Error(`${item.name}: target exists: ${targetPath} (use --overwrite)`)
    }
    fs.mkdirSync(path.dirname(target), { recursive: true })
    fs.writeFileSync(target, output)
    console.log(`copied ${targetPath}`)
  }
}

function writeText(targetRoot, relativePath, content, overwrite) {
  const target = path.join(targetRoot, relativePath)
  if (fs.existsSync(target) && !overwrite) throw new Error(`target exists: ${relativePath} (use --overwrite)`)
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(target, content)
  console.log(`created ${relativePath}`)
}

const foundationFiles = [
  ["src/styles/tokens.css", "src/styles/tokens.css"],
  ["src/styles/components.css", "src/styles/components.css"],
  ["src/lib/cn.ts", "src/lib/cn.ts"],
  ["src/lib/utils.ts", "src/lib/utils.ts"],
  ["src/icons/index.tsx", "src/icons/index.tsx"],
]

function ensureFoundation(targetRoot, overwrite = false) {
  for (const [sourcePath, targetPath] of foundationFiles) {
    const source = path.join(packageRoot, sourcePath)
    const target = path.join(targetRoot, targetPath)
    const existed = fs.existsSync(target)
    if (existed && !overwrite) continue
    fs.mkdirSync(path.dirname(target), { recursive: true })
    fs.copyFileSync(source, target)
    console.log(`${existed ? "synced" : "created"} ${targetPath}`)
  }
}

function resolveTheme(preset, options) {
  if (!presets[preset]) throw new Error(`Unknown preset: ${preset}`)
  const resolved = { ...presets[preset], ...options }
  for (const [key, choices] of Object.entries(optionValues)) {
    if (!Object.hasOwn(choices, resolved[key])) throw new Error(`Unknown ${key}: ${resolved[key]}`)
  }
  return resolved
}

function themeOverrides(options) {
  const [primary, primaryForeground, primaryLight, primaryOnLight, primaryOnDarkLight] = themeColors[options.theme]
  const [container, hover, border] = baseColors[options.base]
  const [small, medium, large] = radii[options.radius]
  return `\n/* Generated by HDesign Create. Edit these semantic values in your project. */\n:root {\n  --hd-color-brand: ${primary};\n  --hd-color-brand-hover: color-mix(in srgb, ${primary} 85%, black);\n  --hd-color-brand-focus: ${primary};\n  --hd-color-brand-light: ${primaryLight};\n  --hd-color-brand-foreground: ${primaryForeground};\n  --hd-color-brand-on-light: ${primaryOnLight};\n  --hd-color-background-container: ${container};\n  --hd-color-background-hover: ${hover};\n  --hd-color-border: ${border};\n  --hd-color-border-subtle: color-mix(in srgb, ${border} 55%, white);\n  --hd-color-chart: ${chartColors[options.chart]};\n  --hd-font-family: ${fontFamilies[options.font]};\n  --hd-font-heading: ${fontFamilies[options.heading]};\n  --hd-radius-sm: ${small};\n  --hd-radius-md: ${medium};\n  --hd-radius-lg: ${large};\n  --hd-shadow-card: ${shadows[options.style]};\n  --hd-menu-background: ${menuColors[options.menu]};\n  --hd-menu-accent: ${accentColors[options.accent] ?? primary};\n  --abc-font-family-base: var(--hd-font-family);\n  --abc-color-border-default: var(--hd-color-border);\n  --abc-color-bg-subtle: var(--hd-color-background-container);\n  --abc-radius-sm: var(--hd-radius-sm);\n  --abc-radius-md: var(--hd-radius-md);\n  --abc-radius-lg: var(--hd-radius-lg);\n  --abc-shadow-card: var(--hd-shadow-card);\n}\n:root[data-theme="dark"], .dark {\n  --hd-color-brand: ${primary};\n  --hd-color-brand-hover: color-mix(in srgb, ${primary} 85%, white);\n  --hd-color-brand-focus: ${primary};\n  --hd-color-brand-foreground: ${primaryForeground};\n  --hd-color-brand-on-light: ${primaryOnDarkLight};\n  --hd-color-background-container: #222630;\n  --hd-color-background-hover: #303641;\n  --hd-color-border: #3f4652;\n  --hd-color-border-subtle: #343a46;\n  --hd-menu-background: #242427;\n  --hd-menu-accent: ${accentColors[options.accent] ?? primary};\n}\n`
}

function dependencyName(specifier) {
  if (specifier.startsWith("@")) return specifier.split("/").slice(0, 2).join("/")
  return specifier.split("/")[0]
}

function ensureDependencies(targetRoot, resolvedItems, upstream = false) {
  const manifestPath = path.join(targetRoot, "package.json")
  if (!fs.existsSync(manifestPath)) return
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"))
  manifest.dependencies ??= {}
  const required = new Set(["react", "react-dom", "@tabler/icons-react", "class-variance-authority", "clsx", "tailwind-merge"])
  for (const item of resolvedItems) {
    for (const specifier of item.dependencies ?? []) required.add(dependencyName(specifier))
  }
  if (upstream) {
    required.add("tailwindcss")
    required.add("@tailwindcss/postcss")
    required.add("tw-animate-css")
  }
  let changed = false
  const missing = []
  for (const name of required) {
    if (manifest.dependencies[name] || manifest.devDependencies?.[name]) continue
    // Library-only packages (React/React DOM) are intentionally declared as
    // peer dependencies in the published manifest. The CLI still needs a
    // usable version range when installing source into an application, so
    // resolve versions from all package sections in priority order.
    const version = packageManifest.dependencies?.[name]
      ?? packageManifest.devDependencies?.[name]
      ?? packageManifest.peerDependencies?.[name]
      ?? (upstream && (name === "tailwindcss" || name === "@tailwindcss/postcss") ? "^4.1.0" : undefined)
      ?? (upstream && name === "tw-animate-css" ? "^1.4.0" : undefined)
    if (!version) {
      missing.push(name)
      continue
    }
    manifest.dependencies[name] = version
    changed = true
  }
  if (missing.length > 0) throw new Error(`No package version is declared for: ${missing.join(", ")}`)
  if (changed) {
    manifest.dependencies = Object.fromEntries(Object.entries(manifest.dependencies).sort(([left], [right]) => left.localeCompare(right)))
    fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`)
    console.log("updated package.json dependencies")
  }
}

function resolveUpstreamItems(names) {
  const resolved = new Map()
  function visit(name) {
    if (resolved.has(name)) return
    const item = upstreamItems.get(name)
    if (!item) throw new Error(`Unknown shadcn/ui source item: ${name}`)
    resolved.set(name, item)
    for (const dependency of item.registryDependencies ?? []) visit(dependency)
  }
  names.forEach(visit)
  return [...resolved.values()]
}

function initProject(targetRoot, preset, options, overwrite) {
  const theme = resolveTheme(preset, options)
  for (const file of ["components.json", ...foundationFiles.map(([, target]) => target)]) {
    if (fs.existsSync(path.join(targetRoot, file)) && !overwrite) throw new Error(`target exists: ${file} (use --overwrite)`)
  }
  const packageConfig = JSON.parse(fs.readFileSync(path.join(packageRoot, "components.json"), "utf8"))
  packageConfig.preset = preset
  packageConfig.hdesign = theme
  writeText(targetRoot, "components.json", `${JSON.stringify(packageConfig, null, 2)}\n`, overwrite)
  ensureFoundation(targetRoot, overwrite)
  fs.appendFileSync(path.join(targetRoot, "src/styles/tokens.css"), themeOverrides(theme))
  ensureDependencies(targetRoot, [])
  console.log(`Initialized HDesign in ${targetRoot} with preset ${preset}`)
}

function ensureUpstreamStyles(targetRoot, overwrite) {
  const stylePath = path.join(targetRoot, "src/styles/upstream.css")
  const postcssPath = path.join(targetRoot, "postcss.config.mjs")
  if (fs.existsSync(stylePath) && !overwrite) {
    console.log("kept existing src/styles/upstream.css")
  } else {
    fs.mkdirSync(path.dirname(stylePath), { recursive: true })
    fs.copyFileSync(path.join(packageRoot, "src/styles/upstream.css"), stylePath)
    console.log("created src/styles/upstream.css")
  }
  if (!fs.existsSync(postcssPath)) {
    fs.writeFileSync(postcssPath, 'export default { plugins: { "@tailwindcss/postcss": {} } }\n')
    console.log("created postcss.config.mjs")
  } else {
    console.log("kept existing postcss.config.mjs; verify it enables @tailwindcss/postcss")
  }
  console.log('Import "./styles/tokens.css" then "./styles/upstream.css" in your application entry.')
}

const args = parseArgs(process.argv.slice(2))
try {
  if (args.command === "init") {
    initProject(args.cwd, args.preset, args.options, args.overwrite)
  } else if (args.command === "source" && args.names[0] === "add" && args.names.length > 1) {
    installOfficialSource({ cwd: args.cwd, names: args.names.slice(1), base: args.options.base ?? "base", overwrite: args.overwrite }, ensureDependencies)
  } else if (args.command === "list") {
    for (const item of registry.items ?? []) console.log(`${item.name}\t${item.title ?? ""}`)
  } else if (args.command === "upstream" && args.names[0] === "list") {
    for (const item of upstreamRegistry.items ?? []) console.log(`${item.name}\t${item.title ?? ""}`)
  } else if (args.command === "upstream" && args.names[0] === "add" && args.names.length > 1) {
    const names = args.names.slice(1)
    const requested = names.includes("all") ? [...upstreamItems.keys()] : names
    const resolved = resolveUpstreamItems(requested)
    // Keep upstream behavior intact while normalizing shadcn registry aliases for the consumer project.
    ensureDependencies(args.cwd, resolved, true)
    ensureUpstreamStyles(args.cwd, args.overwrite)
    for (const item of resolved) copyItem(item, args.cwd, args.overwrite)
    console.log(`Added ${resolved.length} shadcn/ui source item(s) to ${args.cwd}`)
  } else if (args.command === "add" && args.names.length > 0) {
    const resolved = resolveItems(args.names)
    const requiresTailwind = resolved.some(item => item.meta?.requiresTailwind)
    ensureFoundation(args.cwd)
    if (requiresTailwind) ensureUpstreamStyles(args.cwd, args.overwrite)
    for (const item of resolved) copyItem(item, args.cwd, args.overwrite)
    ensureDependencies(args.cwd, resolved, requiresTailwind)
    console.log(`Added ${resolved.length} registry item(s) to ${args.cwd}`)
  } else {
    usage()
    process.exitCode = 1
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : error)
  process.exitCode = 1
}
