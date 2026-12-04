// Real JS consumers: source install, idempotence, protected edits and Vite build.
import fs from "node:fs"
import path from "node:path"
import { spawnSync } from "node:child_process"
import { build } from "vite"
import react from "@vitejs/plugin-react"

const root = process.cwd()
fs.mkdirSync(path.join(root, ".tmp"), { recursive: true })
const fixture = fs.mkdtempSync(path.join(root, ".tmp/javascript-source-"))
function run(args, success = true) {
  const result = spawnSync(process.execPath, ["scripts/hdesign-ui.mjs", ...args], { cwd: root, encoding: "utf8" })
  if ((result.status === 0) !== success) throw new Error(result.stdout + result.stderr)
}
const results = []
for (const base of ["base", "aria", "radix"]) {
  const cwd = path.join(fixture, base)
  fs.mkdirSync(cwd)
  fs.writeFileSync(path.join(cwd, "package.json"), JSON.stringify({ name: `js-${base}`, private: true, type: "module", dependencies: {} }))
  fs.writeFileSync(path.join(cwd, "components.json"), JSON.stringify({ tsx: false, hdesign: { library: base, style: "nova", theme: "hdesign", sourceDirectory: "src", sourceAlias: "@" } }))
  const command = ["source", "add", "all", "dialog-demo", "theme-provider", "--cwd", cwd]
  run(command)
  run(command)
  if (fs.existsSync(path.join(cwd, "src/components/ui/button.tsx"))) throw new Error("TypeScript source leaked into a JavaScript install")
  const provider = path.join(cwd, "src/components/theme-provider.jsx")
  const text = fs.readFileSync(provider, "utf8")
  if (!text.startsWith('"use client"') || text.includes("export type Theme")) throw new Error("Provider directive or language conversion failed")
  fs.writeFileSync(path.join(cwd, "index.html"), '<html class="style-nova" lang="zh-CN"><div id="root"></div><script type="module" src="/src/main.jsx"></script></html>')
  const event = base === "aria" ? "onPress" : "onClick"
  fs.writeFileSync(path.join(cwd, "src/main.jsx"), `
import * as React from "react"
import { createRoot } from "react-dom/client"
import { Button } from "@/components/ui/button"
import { DialogDemo } from "@/components/examples/dialog-demo"
import { ThemeProvider, useTheme } from "@/components/theme-provider"
import "@/styles/hdesign-official.css"
function App() {
  const [count, setCount] = React.useState(0)
  const { theme, setTheme } = useTheme()
  return <main className="flex min-h-svh flex-col items-center justify-center gap-4 bg-background text-foreground p-6">
    <Button ${event}={() => setCount(value => value + 1)}>已点击 {count} 次</Button>
    <DialogDemo />
    <div className="flex gap-2">{["light", "dark", "system"].map(value => <Button key={value} ${event}={() => setTheme(value)}>{value}</Button>)}</div>
    <p role="status">{theme}</p>
  </main>
}
createRoot(document.getElementById("root")).render(<ThemeProvider><App /></ThemeProvider>)
`)
  await build({ root: cwd, configFile: false, base: `/${base}/`, plugins: [react()], resolve: { alias: { "@": path.join(cwd, "src") }, dedupe: ["react", "react-dom"] }, build: { outDir: path.join(fixture, "dist", base), emptyOutDir: false }, logLevel: "warn" })
  fs.writeFileSync(provider, text + "\n// Consumer change\n")
  run(command, false)
  if (!fs.readFileSync(provider, "utf8").endsWith("// Consumer change\n")) throw new Error("Consumer edit was overwritten")
  const config = JSON.parse(fs.readFileSync(path.join(cwd, "components.json"), "utf8"))
  config.tsx = true
  fs.writeFileSync(path.join(cwd, "components.json"), JSON.stringify(config))
  run(["source", "add", "button", "--cwd", cwd], false)
  results.push(base)
}
fs.writeFileSync(path.join(fixture, "dist/404.html"), "Not found")
console.log(JSON.stringify({ result: "passed", libraries: results, checks: ["all UI source conversion", "consumer Vite build", "theme provider", "idempotent install", "protected edits", "language collision"], artifact: path.join(fixture, "dist") }))
