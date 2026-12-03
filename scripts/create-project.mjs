import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { projectTemplates, normalizeProjectOptions, projectBehaviorCss } from "../registry/project-options.mjs"
import { createVariables } from "../registry/create-theme.mjs"

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
function write(root, file, value) { const target = path.join(root, file); fs.mkdirSync(path.dirname(target), { recursive: true }); fs.writeFileSync(target, value) }
function json(root, file, value) { write(root, file, JSON.stringify(value, null, 2) + "\n") }
function walk(root, directory = "") {
  return fs.readdirSync(path.join(root, directory), { withFileTypes: true }).flatMap(entry => entry.isDirectory() ? walk(root, path.join(directory, entry.name)) : [path.join(directory, entry.name)])
}
export function scaffoldProject({ cwd, name, theme, project }, install) {
  if (!/^[a-z0-9][a-z0-9_-]{0,63}$/.test(name ?? "")) throw new Error("Use a project name of 1–64 lowercase letters, digits, hyphens or underscores")
  const options = normalizeProjectOptions(project)
  const template = projectTemplates.find(item => item.value === options.template)
  if (!template.directory) throw new Error("Laravel: run laravel new, choose the React starter kit, then initialize HDesign in that project")
  const target = path.resolve(cwd, name)
  if (fs.existsSync(target)) throw new Error(`Project target already exists: ${target}; choose a new directory`)
  const source = path.join(packageRoot, "vendor/shadcn-ui/templates", options.monorepo ? `${options.template}-monorepo` : template.directory)
  if (!fs.existsSync(source)) throw new Error("Official project template is unavailable")
  const files = walk(source).filter(file => !/(?:^|[\\/])(?:pnpm-lock\.yaml|AGENTS\.md)$/.test(file))
  for (const file of files) write(target, file, fs.readFileSync(path.join(source, file)))
  const appRoot = options.monorepo ? path.join(target, "apps/web") : target
  const uiRoot = options.monorepo ? path.join(target, "packages/ui") : target
  const directory = options.monorepo ? "src" : options.template === "next" ? "." : options.template === "react-router" ? "app" : "src"
  const alias = options.monorepo ? "@workspace/ui" : options.template === "react-router" ? "~" : "@"
  const rootPackage = JSON.parse(fs.readFileSync(path.join(target, "package.json"), "utf8"))
  rootPackage.name = name
  json(target, "package.json", rootPackage)
  const config = { $schema: "https://ui.shadcn.com/schema.json", style: `${theme.library}-${theme.style}`, rsc: options.template === "next", tsx: true, rtl: options.rtl, iconLibrary: "tabler", tailwind: { css: `${directory}/styles/hdesign-official.css`, baseColor: theme.base, cssVariables: true }, aliases: { components: `${alias}/components`, ui: `${alias}/components/ui`, utils: `${alias}/lib/hdesign-utils`, lib: `${alias}/lib`, hooks: `${alias}/hooks` }, hdesign: { ...theme, ...options, sourceDirectory: directory, sourceAlias: alias } }
  json(uiRoot, "components.json", config)
  if (options.monorepo) {
    if (options.template === "next") {
      // The source styles and workspace tooling pull in esbuild. pnpm 11
      // requires explicit approval for its binary setup, even if Next uses Turbopack.
      const workspace = fs.readFileSync(path.join(target, "pnpm-workspace.yaml"), "utf8")
      if (!/^\s+esbuild:/m.test(workspace)) {
        write(target, "pnpm-workspace.yaml", workspace.replace(/(^allowBuilds:\s*\r?\n)/m, "$1  esbuild: true\n"))
      }
    }
    if (options.template === "start") {
      const turbo = JSON.parse(fs.readFileSync(path.join(target, "turbo.json"), "utf8"))
      turbo.tasks.build.outputs = [...new Set([...turbo.tasks.build.outputs, "dist/**"])]
      json(target, "turbo.json", turbo)
    }
    const uiPackage = JSON.parse(fs.readFileSync(path.join(uiRoot, "package.json"), "utf8"))
    const appPackage = JSON.parse(fs.readFileSync(path.join(appRoot, "package.json"), "utf8"))
    // A linked UI package must use the same React runtime as the app renderer.
    for (const dependency of ["react", "react-dom"]) {
      if (appPackage.dependencies?.[dependency]) uiPackage.dependencies[dependency] = appPackage.dependencies[dependency]
    }
    uiPackage.exports["./icons/*"] = "./src/icons/*.tsx"
    json(uiRoot, "package.json", uiPackage)
    const uiTs = path.join(uiRoot, "tsconfig.json")
    const tsConfig = JSON.parse(fs.readFileSync(uiTs, "utf8"))
    tsConfig.compilerOptions = { ...tsConfig.compilerOptions, baseUrl: ".", paths: { "@workspace/ui/*": ["./src/*"] } }
    json(uiRoot, "tsconfig.json", tsConfig)
  }
  install({ cwd: uiRoot, names: ["button"], base: theme.library })
  const isAria = theme.library === "aria"
  const providerImport = isAria ? 'import { I18nProvider } from "react-aria-components"\n' : ""
  const example = `"use client"\nimport * as React from "react"\n${providerImport}import { Button } from "./ui/button"\nimport { observeMenuAppearance } from "${alias}/lib/hdesign-menu-appearance"\nexport function ComponentExample() {\n  const [count, setCount] = React.useState(0)\n  React.useEffect(() => observeMenuAppearance(document, ${JSON.stringify(theme.menu)}), [])\n  return ${isAria ? '<I18nProvider locale="' + (options.rtl ? 'ar-AE' : 'zh-CN') + '">' : ''}<main className="flex min-h-svh flex-col items-center justify-center gap-4 p-6"><h1 className="text-2xl font-semibold">HDesign 项目已就绪</h1><p className="text-sm text-muted-foreground">组件源码、主题和 Tabler 图标已接入。</p><Button ${isAria ? 'onPress' : 'onClick'}={() => setCount(value => value + 1)}>已点击 {count} 次</Button></main>${isAria ? '</I18nProvider>' : ''}\n}\n`
  write(uiRoot, `${directory}/components/component-example.tsx`, example)
  const componentImport = `import { ComponentExample } from "${options.monorepo ? '@workspace/ui' : alias}/components/component-example"\n`
  if (options.template === "vite") write(appRoot, "src/App.tsx", `${componentImport}export function App() { return <ComponentExample /> }\nexport default App\n`)
  if (options.template === "next") write(appRoot, "app/page.tsx", `${componentImport}export default function Page() { return <ComponentExample /> }\n`)
  if (options.template === "react-router") write(appRoot, "app/routes/home.tsx", `${componentImport}export const meta = () => [{ title: "HDesign" }]\nexport default function Home() { return <ComponentExample /> }\n`)
  if (options.template === "start") write(appRoot, "src/routes/index.tsx", `import { createFileRoute } from "@tanstack/react-router"\n${componentImport}export const Route = createFileRoute("/")({ component: ComponentExample })\n`)
  if (options.template === "astro") write(appRoot, "src/pages/index.astro", `---\nimport Layout from "@/layouts/main.astro"\n${componentImport}---\n<Layout><ComponentExample client:load /></Layout>\n`)
  const cssFile = options.monorepo ? "src/styles/globals.css" : ({ vite: "src/index.css", next: "app/globals.css", "react-router": "app/app.css", start: "src/styles.css", astro: "src/styles/global.css" })[options.template]
  const cssRelative = path.relative(path.dirname(cssFile), `${directory}/styles/hdesign-official.css`).replaceAll("\\", "/")
  const css = `@import "${cssRelative.startsWith('.') ? cssRelative : './' + cssRelative}";\n` + projectBehaviorCss(options)
  write(options.monorepo ? uiRoot : appRoot, cssFile, css)
  // Adapt only framework entry files; keep the upstream template structure.
  const entryFiles = { next: "app/layout.tsx", "react-router": "app/root.tsx", start: "src/routes/__root.tsx", astro: "src/layouts/main.astro" }
  const entry = entryFiles[options.template]
  if (entry) {
    let content = fs.readFileSync(path.join(appRoot, entry), "utf8")
    if (options.template === "next") {
      content = content.replace(/^import \{ Geist, Geist_Mono \} from "next\/font\/google"\r?\n/m, "").replace(/const fontSans = Geist\([\s\S]*?\)\r?\n\r?\nconst fontMono = Geist_Mono\([\s\S]*?\)\r?\n/, "")
      content = content.replace('className={`${fontSans.variable} ${fontMono.variable} font-sans antialiased`}', `className="style-${theme.style} font-sans antialiased"`)
      content = content.replace(/(export default function RootLayout)/, 'export const metadata = { title: "HDesign", description: "HDesign 前端组件项目" }\n\n$1')
    }
    if (options.template === "start") content = content.replace('title: "TanStack Start Starter"', 'title: "HDesign"')
    if (options.template === "astro") content = content.replace(/<title>[^<]*<\/title>/, '<title>HDesign</title>')
    content = content.replace('lang="en"', `lang="${options.rtl ? 'ar' : 'zh-CN'}" dir="${options.rtl ? 'rtl' : 'ltr'}"`)
    if (options.template !== "next") content = content.replace(/<html\b/, `<html class${options.template === "astro" ? '' : 'Name'}="style-${theme.style}"`)
    write(appRoot, entry, content)
  }
  if (options.template === "vite") {
    const html = fs.readFileSync(path.join(appRoot, "index.html"), "utf8").replace(/<html[^>]*>/, `<html lang="${options.rtl ? 'ar' : 'zh-CN'}" dir="${options.rtl ? 'rtl' : 'ltr'}" class="style-${theme.style}">`).replace(/<title>[^<]*<\/title>/, '<title>HDesign</title>')
    write(appRoot, "index.html", html)
    if (options.monorepo) {
      const file = "vite.config.ts"
      const configuration = fs.readFileSync(path.join(appRoot, file), "utf8")
      write(appRoot, file, configuration.replaceAll("__dirname", "import.meta.dirname"))
    }
  }
  // Explicitly retain MIT attribution for templates copied from shadcn/ui.
  write(target, "HDesign-UPSTREAM-LICENSE.md", fs.readFileSync(path.join(packageRoot, "vendor/shadcn-ui/LICENSE.md")))
  write(target, "HDESIGN.md", `# HDesign\n\n基于官方 ${template.title} 模板。\n\n1. ${options.monorepo ? 'pnpm' : 'npm'} install\n2. ${options.monorepo ? 'pnpm' : 'npm run'} dev\n\n实现：${theme.library}；样式：${theme.style}。组件源码：${path.relative(target, path.join(uiRoot, directory, 'components/ui')).replaceAll('\\','/')}。\n\n字体采用系统 Noto Sans SC 回退；需要固定字体时请加载相应字体资源。\n`)
  console.log(`Created ${template.title}${options.monorepo ? ' monorepo' : ''}: ${target}\nDependencies are listed, not installed. Run ${options.monorepo ? 'pnpm' : 'npm'} install in the new project.`)
  return { target, appRoot, uiRoot, template: options.template, monorepo: options.monorepo }
}

const appliedStart = "/* HDesign applied preset: start */"
const appliedEnd = "/* HDesign applied preset: end */"
export function applyProject({ cwd, theme, only = "full" }) {
  if (!["full", "theme", "font"].includes(only)) throw new Error("--only must be theme or font")
  const file = path.join(cwd, "components.json")
  if (!fs.existsSync(file)) throw new Error("Initialize HDesign before applying a preset")
  const config = JSON.parse(fs.readFileSync(file, "utf8"))
  const current = config.hdesign ?? {}
  if (only === "full" && current.library && theme.library !== current.library) throw new Error("Changing component libraries requires a separate source directory; existing components were not changed")
  const keys = only === "font" ? ["font", "heading"] : only === "theme" ? ["base", "theme", "chart", "radius", "accent"] : ["library", "style", "base", "theme", "chart", "radius", "accent", "menu", "font", "heading"]
  const next = { ...current, ...Object.fromEntries(keys.map(key => [key, theme[key]])) }
  const directory = next.sourceDirectory ?? (fs.existsSync(path.join(cwd, 'react-router.config.ts')) ? 'app' : 'src')
  if (![".", "src", "app", "resources/js"].includes(directory)) throw new Error("Unsupported HDesign source directory")
  const cssPath = path.join(cwd, directory, "styles/hdesign-official.css")
  if (!fs.existsSync(cssPath)) throw new Error("Official HDesign stylesheet is missing; install source components first")
  const previousCss = fs.readFileSync(cssPath, "utf8")
  const declarations = mode => Object.entries(createVariables(next, mode)).map(([key,value]) => `  --${key}: ${value};`).join("\n")
  const applied = `${appliedStart}\n:root {\n${declarations('light')}\n}\n.dark {\n${declarations('dark')}\n}\n${appliedEnd}`
  const matcher = /\/\* HDesign applied preset: start \*\/[\s\S]*?\/\* HDesign applied preset: end \*\//
  const css = matcher.test(previousCss) ? previousCss.replace(matcher, applied) : previousCss + "\n" + applied + "\n"
  config.hdesign = next
  if (only === "full" && current.template) config.style = `${next.library}-${next.style}`
  if (only !== "font" && config.tailwind) config.tailwind.baseColor = next.base
  if (only === "full" && current.template && current.style !== next.style) {
    const appRoot = current.monorepo ? path.resolve(cwd, "../../apps/web") : cwd
    const entries = { next: "app/layout.tsx", vite: "index.html", start: "src/routes/__root.tsx", "react-router": "app/root.tsx", astro: "src/layouts/main.astro" }
    const entry = entries[current.template]
    if (entry && fs.existsSync(path.join(appRoot, entry))) {
      const original = fs.readFileSync(path.join(appRoot, entry), "utf8")
      write(appRoot, entry, original.replaceAll(`style-${current.style}`, `style-${next.style}`))
    }
  }
  write(cwd, path.relative(cwd, cssPath), css)
  json(cwd, "components.json", config)
  console.log(`Applied ${only} preset in ${cwd}. Existing component source was preserved. Root class: style-${next.style}.`)
}
