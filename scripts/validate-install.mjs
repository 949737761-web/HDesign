import { spawnSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"
import process from "node:process"
import { catalog, createVariables } from "../registry/create-theme.mjs"

const root = process.cwd()
const tempRoot = path.join(root, ".tmp")
fs.mkdirSync(tempRoot, { recursive: true })
const fixture = fs.mkdtempSync(path.join(tempRoot, "hdesign-install-"))
let upstreamFixture
let blocksFixture
const upstreamRegistry = JSON.parse(fs.readFileSync(path.join(root, "registry", "shadcn-upstream.json"), "utf8"))
const components = ["progress", "slider", "table", "scroll-area", "command", "combobox", "calendar", "date-picker", "carousel", "input-otp", "resizable", "toast", "sidebar", "typography", "alert", "alert-dialog", "aspect-ratio", "avatar", "breadcrumb", "button-group", "collapsible", "context-menu", "data-table", "dropdown-menu", "hover-card", "item", "kbd", "label", "marker", "menubar", "message", "native-select", "navigation-menu", "separator", "sheet", "skeleton", "spinner", "toggle", "toggle-group"]

function run(args) {
  const result = spawnSync(process.execPath, [path.join(root, "scripts", "hdesign-ui.mjs"), ...args], { cwd: root, encoding: "utf8" })
  if (result.status !== 0) throw new Error(result.stderr || result.stdout || `command failed: ${args.join(" ")}`)
}

function writeTypeScriptConfig(targetRoot) {
  const tsconfigPath = path.join(targetRoot, "tsconfig.json")
  fs.writeFileSync(tsconfigPath, `${JSON.stringify({ compilerOptions: { target: "ES2022", useDefineForClassFields: true, lib: ["ES2022", "DOM", "DOM.Iterable"], allowJs: false, skipLibCheck: true, esModuleInterop: true, allowSyntheticDefaultImports: true, strict: true, forceConsistentCasingInFileNames: true, module: "ESNext", moduleResolution: "Bundler", resolveJsonModule: true, isolatedModules: true, noEmit: true, jsx: "react-jsx", baseUrl: ".", paths: { "@/*": ["./src/*"] } }, include: ["src"] }, null, 2)}\n`)
  return tsconfigPath
}

function typecheck(targetRoot, tsconfigPath = writeTypeScriptConfig(targetRoot)) {
  const tscScript = path.join(root, "node_modules", "typescript", "bin", "tsc")
  const result = spawnSync(process.execPath, [tscScript, "-p", tsconfigPath], { cwd: targetRoot, encoding: "utf8" })
  if (result.status !== 0) throw new Error(result.stderr || result.stdout || `TypeScript check failed in ${targetRoot}`)
}

try {
  fs.writeFileSync(path.join(fixture, "package.json"), `${JSON.stringify({ name: "hdesign-install-fixture", private: true, version: "0.0.0", type: "module", dependencies: {} }, null, 2)}\n`)
  run(["init", "--cwd", fixture])
  run(["add", ...components, "--cwd", fixture])

  for (const required of [
    "components.json",
    "src/styles/tokens.css",
    "src/styles/components.css",
    "src/lib/cn.ts",
    "src/icons/index.tsx",
    ...components.map((name) => `src/components/${name}.tsx`),
  ]) {
    if (!fs.existsSync(path.join(fixture, required))) throw new Error(`installed file missing: ${required}`)
  }

  const manifest = JSON.parse(fs.readFileSync(path.join(fixture, "package.json"), "utf8"))
  for (const dependency of ["react", "react-dom", "@tabler/icons-react", "@radix-ui/react-slider", "@radix-ui/react-slot", "@radix-ui/react-dropdown-menu", "@radix-ui/react-context-menu", "@radix-ui/react-hover-card", "cmdk", "react-day-picker", "sonner"]) {
    if (!manifest.dependencies?.[dependency]) throw new Error(`installed dependency missing: ${dependency}`)
  }

  typecheck(fixture)

  const themedFixture = fs.mkdtempSync(path.join(tempRoot, "hdesign-themed-"))
  try {
    fs.writeFileSync(path.join(themedFixture, "package.json"), JSON.stringify({ name: "hdesign-themed-fixture", private: true, type: "module", dependencies: {} }))
    run(["init", "--cwd", themedFixture, "--preset", "b2", "--library", "aria", "--theme", "blue", "--chart", "orange", "--font", "inter", "--radius", "rounded"])
    const themedConfig = JSON.parse(fs.readFileSync(path.join(themedFixture, "components.json"), "utf8"))
    if (themedConfig.style !== `${themedConfig.hdesign.library}-${themedConfig.hdesign.style}` || themedConfig.tailwind.css !== "src/styles/hdesign-official.css" || themedConfig.tailwind.config !== "" || themedConfig.aliases.utils !== "@/lib/hdesign-utils") throw new Error("Initialized config does not describe the installed source and CSS contract")
    const themedCss = fs.readFileSync(path.join(themedFixture, "src/styles/tokens.css"), "utf8")
    if (themedConfig.hdesign.theme !== "blue" || themedConfig.hdesign.chart !== "orange") throw new Error("Create options were not stored")
    const expectedTokens = createVariables(themedConfig.hdesign)
    for (const value of [`--hd-color-brand: ${expectedTokens.primary}`, `--hd-color-chart: ${expectedTokens["chart-2"]}`, "--hd-radius-lg: 0.875rem", "--hd-font-family: Inter"]) {
      if (!themedCss.includes(value)) throw new Error(`Create theme CSS is missing ${value}`)
    }
    const officialCss = fs.readFileSync(path.join(themedFixture, "src/styles/hdesign-official.css"), "utf8")
    for (const { name } of catalog.styles) if (!officialCss.includes(`@import "./hdesign-${name}.css"`)) throw new Error(`Create style not installable: ${name}`)
    if (!officialCss.includes(`--primary: ${expectedTokens.primary}`)) throw new Error("Official component theme differs from Create")
    if (!fs.existsSync(path.join(themedFixture, "src/lib/hdesign-menu-appearance.ts"))) throw new Error("Menu appearance runtime missing")
    if (themedConfig.hdesign.library !== "aria") throw new Error("Create library choice was not stored")
    run(["source", "add", "button", "--cwd", themedFixture])
    if (!fs.readFileSync(path.join(themedFixture, "src/components/ui/button.tsx"), "utf8").includes('from "react-aria-components"')) throw new Error("Source add ignored initialized component library")
    const selectedDependencies = JSON.parse(fs.readFileSync(path.join(themedFixture, "package.json"), "utf8")).dependencies
    if (!selectedDependencies["react-aria-components"]) throw new Error("Initialized Aria dependency was not installed")
    typecheck(themedFixture)
  } finally {
    fs.rmSync(themedFixture, { recursive: true, force: true })
  }

  upstreamFixture = fs.mkdtempSync(path.join(tempRoot, "hdesign-upstream-"))
  fs.writeFileSync(path.join(upstreamFixture, "package.json"), `${JSON.stringify({ name: "hdesign-upstream-fixture", private: true, version: "0.0.0", type: "module", dependencies: {} }, null, 2)}\n`)
  run(["init", "--cwd", upstreamFixture])
  run(["upstream", "add", "all", "--cwd", upstreamFixture])
  const upstreamRoot = path.join(upstreamFixture, "src", "components", "ui")
  for (const required of ["src/styles/upstream.css", "postcss.config.mjs"]) {
    if (!fs.existsSync(path.join(upstreamFixture, required))) throw new Error(`upstream stylesheet setup missing: ${required}`)
  }
  const upstreamFiles = fs.readdirSync(upstreamRoot).filter((fileName) => fileName.endsWith(".tsx"))
  if (upstreamFiles.length !== upstreamRegistry.items.length) {
    throw new Error(`upstream source count mismatch: expected ${upstreamRegistry.items.length}, got ${upstreamFiles.length}`)
  }
  if (fs.existsSync(path.join(upstreamFixture, "components", "ui"))) {
    throw new Error("upstream source was copied outside the configured src alias")
  }

  const upstreamManifest = JSON.parse(fs.readFileSync(path.join(upstreamFixture, "package.json"), "utf8"))
  for (const dependency of ["radix-ui", "lucide-react", "@base-ui/react", "@shadcn/react", "vaul", "recharts", "react-hook-form", "next-themes", "tailwindcss", "@tailwindcss/postcss", "tw-animate-css"]) {
    if (!upstreamManifest.dependencies?.[dependency]) throw new Error(`upstream dependency missing: ${dependency}`)
  }
  const sidebarSource = fs.readFileSync(path.join(upstreamRoot, "sidebar.tsx"), "utf8")
  if (sidebarSource.includes("@/registry/new-york-v4/")) throw new Error("upstream registry alias was not normalized")
  if (!fs.existsSync(path.join(upstreamFixture, "src", "hooks", "use-mobile.ts"))) throw new Error("upstream support hook missing")
  typecheck(upstreamFixture)

  fs.writeFileSync(path.join(upstreamFixture, "index.html"), '<div id="root"></div><script type="module" src="/src/main.tsx"></script>')
  fs.writeFileSync(path.join(upstreamFixture, "src", "main.tsx"), 'import React from "react"; import { createRoot } from "react-dom/client"; import { Button } from "@/components/ui/button"; import "./styles/tokens.css"; import "./styles/upstream.css"; createRoot(document.getElementById("root")).render(React.createElement(Button, null, "HDesign"));')
  fs.writeFileSync(path.join(upstreamFixture, "vite.config.mjs"), 'import { defineConfig } from "vite"; import path from "node:path"; export default defineConfig({ resolve: { alias: { "@": path.join(process.cwd(), "src") } } });')
  const viteScript = path.join(root, "node_modules", "vite", "bin", "vite.js")
  const build = spawnSync(process.execPath, [viteScript, "build", "--config", path.join(upstreamFixture, "vite.config.mjs")], { cwd: upstreamFixture, encoding: "utf8" })
  if (build.status !== 0) throw new Error(build.stderr || build.stdout || "consumer build failed")
  const cssAsset = fs.readdirSync(path.join(upstreamFixture, "dist", "assets")).find((fileName) => fileName.endsWith(".css"))
  const compiledCss = cssAsset ? fs.readFileSync(path.join(upstreamFixture, "dist", "assets", cssAsset), "utf8") : ""
  if (!compiledCss.includes(".bg-primary") || !compiledCss.includes("--hd-color-brand") || !compiledCss.includes(".animate-in")) throw new Error("upstream Tailwind classes, motion utilities, or HDesign tokens missing from consumer CSS")

  blocksFixture = fs.mkdtempSync(path.join(tempRoot, "hdesign-blocks-"))
  fs.writeFileSync(path.join(blocksFixture, "package.json"), `${JSON.stringify({ name: "hdesign-blocks-fixture", private: true, version: "0.0.0", type: "module", dependencies: {} }, null, 2)}\n`)
  const blocks = JSON.parse(fs.readFileSync(path.join(root, "src/blocks/catalog.json"), "utf8"))
  const chartGroups = JSON.parse(fs.readFileSync(path.join(root, "src/charts/catalog.json"), "utf8"))
  const charts = Object.values(chartGroups).flat()
  run(["init", "--cwd", blocksFixture])
  run(["add", ...charts.map(chart => chart.name), "--cwd", blocksFixture])
  run(["add", ...blocks.map(block => block.name), "auth-http", "--cwd", blocksFixture])
  // A second installation is idempotent: shared primitives must not cause
  // conflicting copies, and the user's files must not be overwritten.
  run(["add", "login-03", "--cwd", blocksFixture])
  for (const required of ["postcss.config.mjs", "src/styles/upstream.css", "src/blocks/LICENSE.md", "public/hdesign-block-placeholder.svg", ...blocks.flatMap(block => block.files)]) {
    if (!fs.existsSync(path.join(blocksFixture, required))) throw new Error(`block installation missing: ${required}`)
  }
  for (const chart of charts) {
    if (!fs.existsSync(path.join(blocksFixture, "src/charts/examples", chart.name + ".tsx"))) throw new Error("Missing chart " + chart.name)
  }
  const blocksManifest = JSON.parse(fs.readFileSync(path.join(blocksFixture, "package.json"), "utf8"))
  for (const dependency of ["radix-ui", "@tabler/icons-react", "tailwindcss", "@tailwindcss/postcss", "tw-animate-css"]) {
    if (!blocksManifest.dependencies?.[dependency]) throw new Error(`block dependency missing: ${dependency}`)
  }
  // Consume the copied public page exports, including the submit callback API.
  fs.writeFileSync(path.join(blocksFixture, "index.html"), '<div id="root"></div><script type="module" src="/src/main.tsx"></script>')
  fs.writeFileSync(path.join(blocksFixture, "src/main.tsx"), `import * as React from "react"
import { createRoot } from "react-dom/client"
import LoginPage from "./blocks/login-03/page"
import SignupPage from "./blocks/signup-04/page"
import DashboardPage from "./blocks/dashboard-01/page"
import SidebarPage from "./blocks/sidebar-07/page"
import Chart from "./charts/examples/chart-area-interactive"
import { createHttpAuthClient } from "./auth/http-auth"
import { AuthFormBoundary } from "./auth/auth-form-boundary"
import "./styles/tokens.css"
import "./styles/upstream.css"
const onSubmit: React.FormEventHandler<HTMLElement> = event => { event.preventDefault(); const form = event.target as HTMLFormElement; new FormData(form) }
const client = createHttpAuthClient({ endpoints: { signIn: "/api/login", signUp: "/api/register", session: "/api/session", signOut: "/api/logout" } })
createRoot(document.getElementById("root")!).render(<><AuthFormBoundary client={client} action="signIn" onAuthenticated={() => {}}><LoginPage /></AuthFormBoundary><SignupPage onSubmit={onSubmit} /><DashboardPage /><SidebarPage /><Chart /></>)
`)
  typecheck(blocksFixture)
  const blocksBuild = spawnSync(process.execPath, [viteScript, "build"], { cwd: blocksFixture, encoding: "utf8" })
  if (blocksBuild.status !== 0) throw new Error(blocksBuild.stderr || blocksBuild.stdout || "blocks consumer build failed")
  const blocksAsset = fs.readdirSync(path.join(blocksFixture, "dist/assets")).find(file => file.endsWith(".css"))
  const blocksCss = blocksAsset ? fs.readFileSync(path.join(blocksFixture, "dist/assets", blocksAsset), "utf8") : ""
  for (const expected of [".bg-primary", ".text-primary-foreground", ".min-h-svh", "grid-template-columns:repeat(2", "--hd-font-weight-medium"]) {
    if (!blocksCss.includes(expected)) throw new Error(`blocks consumer CSS missing: ${expected}`)
  }

  console.log(`Install validation passed: ${components.length} HDesign source components, ${upstreamFiles.length} shadcn/ui source components, ${blocks.length} page blocks, ${charts.length} chart examples, authentication adapter, Create theme output, dependencies, aliases, TypeScript imports, and consumer CSS builds`)
} finally {
  fs.rmSync(fixture, { recursive: true, force: true })
  if (upstreamFixture) fs.rmSync(upstreamFixture, { recursive: true, force: true })
  if (blocksFixture) fs.rmSync(blocksFixture, { recursive: true, force: true })
}
