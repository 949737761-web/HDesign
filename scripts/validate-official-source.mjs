import fs from "node:fs"
import path from "node:path"
import { spawnSync } from "node:child_process"
import postcss from "postcss"
import tailwind from "@tailwindcss/postcss"

const root = process.cwd()
const aiDocs = JSON.parse(fs.readFileSync(path.join(root, "src/official/ai-docs.json"), "utf8"))
const fixtures = []
function run(args, success = true) {
  const result = spawnSync(process.execPath, ["scripts/hdesign-ui.mjs", ...args], { cwd: root, encoding: "utf8" })
  if ((result.status === 0) !== success) throw new Error(result.stderr || result.stdout)
  return result
}
for (const base of ["base", "radix", "aria"]) {
  const directory = base === "base" ? "app" : "src", alias = base === "base" ? "~" : "@"
  fs.mkdirSync(path.join(root, ".tmp"), { recursive: true })
  const fixture = fs.mkdtempSync(path.join(root, `.tmp/official-${base}-`))
  fixtures.push(fixture)
  fs.writeFileSync(path.join(fixture, "package.json"), JSON.stringify({ name: "official-source-fixture", private: true, type: "module", dependencies: {} }))
  if (base === "base") fs.writeFileSync(path.join(fixture, "react-router.config.ts"), "export default {}\n")
  fs.writeFileSync(path.join(fixture, "tsconfig.json"), JSON.stringify({ compilerOptions: { target: "ES2022", module: "ESNext", moduleResolution: "Bundler", jsx: "react-jsx", strict: true, skipLibCheck: true, noEmit: true, esModuleInterop: true, baseUrl: ".", paths: { [`${alias}/*`]: [`./${directory}/*`] } }, include: [directory] }))
  // Install these compositions in an empty consumer first. Installing all UI
  // before examples can hide missing dependency edges introduced by adapters.
  run(["source", "add", "message-pattern", "chat-demo", "--base", base, "--cwd", fixture])
  for (const component of ["textarea", "attachment", "message", "tooltip"]) {
    if (!fs.existsSync(path.join(fixture, directory, `components/ui/${component}.tsx`))) throw new Error(`Missing standalone message dependency: ${base}/${component}`)
  }
  run(["source", "add", "all", "--base", base, "--cwd", fixture])
  run(["source", "add", "all", "--base", base, "--cwd", fixture])
  run(["source", "add", "date-picker-demo", "date-picker-natural-language", "drawer-demo", "input-group-custom", "avatar-dropdown", "breadcrumb-link", "item-image", "combobox-demo", "command-basic", "data-table-demo", "message-scroller-demo", "bubble-variants", "questionnaire-validation", "typography-demo", "sidebar-demo", "code-block-demo", "code-block-markdown", "code-block-streaming", "trace-demo", "trace-dialog", "trace-commit", "trace-tool-calls", "--base", base, "--cwd", fixture])
  const aiExamples = [...new Set(Object.values(aiDocs[base]).flatMap(doc => doc.examples.map(example => example.name)))]
  run(["source", "add", ...aiExamples, "--base", base, "--cwd", fixture])
  const installed = JSON.parse(fs.readFileSync(path.join(fixture, "package.json"), "utf8"))
  const expected = base === "base" ? "@base-ui/react" : base === "aria" ? "react-aria-components" : "radix-ui"
  for (const dependency of [expected, "@tabler/icons-react", "tailwindcss", "@tailwindcss/postcss", ...(base === "aria" ? ["@internationalized/date"] : ["react-day-picker", "date-fns"]), "input-otp", "chrono-node", "react-textarea-autosize", "@tanstack/react-table", "@shadcn/helpers", "ai", "@ai-sdk/react", "streamdown", "motion", "zod", "shiki"]) if (!installed.dependencies[dependency]) throw new Error(`Dependency missing: ${base}/${dependency}`)
  const buttonPath = path.join(fixture, directory, "components/ui/button.tsx")
  const button = fs.readFileSync(buttonPath, "utf8")
  const tooltip = fs.readFileSync(path.join(fixture, directory, 'components/ui/tooltip.tsx'), 'utf8')
  if (tooltip.indexOf('"use client"') < 0 || tooltip.indexOf('"use client"') > tooltip.indexOf('import ')) throw new Error('Client directive was placed after imports')
  if (!button.includes(`${alias}/lib/hdesign-utils`) || !button.includes(base === "base" ? "@base-ui/react/button" : base === "aria" ? "react-aria-components" : "radix-ui")) throw new Error("Source adapter/alias mismatch")
  const check = spawnSync(process.execPath, [path.join(root, "node_modules/typescript/bin/tsc"), "-p", path.join(fixture, "tsconfig.json")], { encoding: "utf8" })
  if (check.status !== 0) throw new Error(check.stdout || check.stderr)
  const cssPath = path.join(fixture, directory, "styles/hdesign-official.css")
  const css = await postcss([tailwind({ base: fixture })]).process(fs.readFileSync(cssPath, "utf8"), { from: cssPath })
  if (!css.css.includes(".cn-button") || !css.css.includes("#1c8da0") || !css.css.includes(".cn-dialog-content")) throw new Error("Consumer CSS did not compile all component styles")
  if (!css.css.includes('.w-\\[212px\\]')) throw new Error("Consumer CSS did not scan installed examples")
  if (!css.css.includes('.cn-code-block') || !css.css.includes('.cn-trace')) throw new Error("New component styles missing from consumer build")
  const highlighterPath = path.join(fixture, directory, "lib/hdesign-highlighter.tsx")
  if (!fs.existsSync(highlighterPath) || !fs.existsSync(path.join(fixture, directory, "hooks/use-highlighted-code.ts"))) throw new Error("Optional code highlighting source was not installed")
  fs.writeFileSync(buttonPath, button + "\n// Consumer edit\n")
  const before = fs.readFileSync(cssPath, "utf8")
  run(["source", "add", "button", "--base", base, "--cwd", fixture], false)
  if (fs.readFileSync(cssPath, "utf8") !== before || !fs.readFileSync(buttonPath, "utf8").includes("Consumer edit")) throw new Error("Collision changed consumer files")
  run(["source", "add", "button", "--base", "unknown", "--cwd", fixture], false)
}
console.log("Official source validation passed: Base UI + React Aria + Radix, React Router app/~ aliases, component and example dependency graphs, shared adapters, idempotent install, protected edits, TypeScript and Tailwind consumer builds including example utilities.")
// Fixture paths are retained under .tmp for review; no user files are removed.
