import fs from "node:fs"
import path from "node:path"
import { spawnSync } from "node:child_process"
import { build } from "vite"
import react from "@vitejs/plugin-react"

const root = process.cwd()
fs.mkdirSync(path.join(root, ".tmp"), { recursive: true })
const fixture = fs.mkdtempSync(path.join(root, ".tmp/package-imports-"))
function run(cwd, names, success = true) {
  const result = spawnSync(process.execPath, ["scripts/hdesign-ui.mjs", "source", "add", ...names, "--cwd", cwd], { cwd: root, encoding: "utf8" })
  if ((result.status === 0) !== success) throw new Error(result.stdout + result.stderr)
}
const results = []
for (const [name, extension, withExtension] of [["ts-target", "tsx", true], ["ts-specifier", "tsx", false], ["js-target", "jsx", true]]) {
  const cwd = path.join(fixture, name)
  fs.mkdirSync(cwd)
  const imports = {
    "#components/*": `./src/components/*${withExtension ? '.' + extension : ''}`,
    "#ui/*": `./src/primitives/*${withExtension ? '.' + extension : ''}`,
    "#lib/*": "./src/lib/*",
    "#hooks/*": "./src/hooks/*",
  }
  const pkg = { name, private: true, type: "module", imports, dependencies: {} }
  fs.writeFileSync(path.join(cwd, "package.json"), JSON.stringify(pkg))
  const config = { tsx: extension === "tsx", aliases: { components: "#components", ui: "#ui", lib: "#lib", hooks: "#hooks", utils: "#lib/utils" }, hdesign: { library: "base", style: "nova", theme: "hdesign", sourceDirectory: "src", sourceAlias: "@" } }
  fs.writeFileSync(path.join(cwd, "components.json"), JSON.stringify(config))
  run(cwd, ["button"])
  run(cwd, ["dialog-demo", "theme-provider"])
  run(cwd, ["all", "dialog-demo", "theme-provider"])
  run(cwd, ["all", "dialog-demo", "theme-provider"])
  const button = fs.readFileSync(path.join(cwd, `src/primitives/button.${extension}`), "utf8")
  if (!button.includes(`#lib/utils.${extension === "tsx" ? 'ts' : 'js'}`) || button.includes("@/")) throw new Error("Package alias rewriting failed")
  const buttonImport = '#ui/button' + (withExtension ? '' : '.' + extension)
  const dialogImport = '#components/examples/dialog-demo' + (withExtension ? '' : '.' + extension)
  fs.writeFileSync(path.join(cwd, "index.html"), `<html class="style-nova"><div id="root"></div><script type="module" src="/src/main.${extension}"></script></html>`)
  fs.writeFileSync(path.join(cwd, `src/main.${extension}`), `import * as React from "react"\nimport { createRoot } from "react-dom/client"\nimport { Button } from "${buttonImport}"\nimport { DialogDemo } from "${dialogImport}"\nimport "./styles/hdesign-official.css"\ncreateRoot(document.getElementById("root")).render(<><Button>Package imports</Button><DialogDemo /></>)\n`)
  await build({ root: cwd, configFile: false, base: `/${name}/`, plugins: [react()], resolve: { dedupe: ["react", "react-dom"] }, build: { outDir: path.join(fixture, "dist", name), emptyOutDir: false }, logLevel: "warn" })
  const css = fs.readdirSync(path.join(fixture, "dist", name, "assets")).filter(file => file.endsWith(".css")).map(file => fs.readFileSync(path.join(fixture, "dist", name, "assets", file), "utf8")).join("\n")
  if (!css.includes('.cn-button') || !css.includes('#1c8da0')) throw new Error("Package target CSS was not built")
  // No source or package manifest writes may happen for an invalid mapping.
  const manifestBefore = fs.readFileSync(path.join(cwd, "package.json"), "utf8")
  const sourceBefore = fs.readFileSync(path.join(cwd, `src/primitives/button.${extension}`), "utf8")
  const invalid = JSON.parse(manifestBefore)
  invalid.imports['#ui/*'] = '../outside/*'
  fs.writeFileSync(path.join(cwd, "package.json"), JSON.stringify(invalid))
  const invalidBefore = fs.readFileSync(path.join(cwd, "package.json"), "utf8")
  run(cwd, ["button"], false)
  if (fs.readFileSync(path.join(cwd, `src/primitives/button.${extension}`), "utf8") !== sourceBefore || fs.readFileSync(path.join(cwd, "package.json"), "utf8") !== invalidBefore) throw new Error("Invalid import mapping modified the consumer")
  fs.writeFileSync(path.join(cwd, "package.json"), manifestBefore)
  results.push(name)
}
console.log(JSON.stringify({ result: "passed", scenarios: results, checks: ["custom UI directory", "all source graphs", "extension target and extension specifier", "JS package imports", "consumer Vite build", "atomic invalid target rejection"], fixture }))
