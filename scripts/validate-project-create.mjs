import fs from "node:fs"
import path from "node:path"
import { spawnSync } from "node:child_process"

const root = process.cwd()
const tempRoot = path.join(root, ".tmp")
fs.mkdirSync(tempRoot, { recursive: true })
const fixtures = fs.mkdtempSync(path.join(tempRoot, "project-create-"))
function run(args, success = true) {
  const result = spawnSync(process.execPath, ["scripts/hdesign-ui.mjs", ...args], { cwd: root, encoding: "utf8" })
  if ((result.status === 0) !== success) throw new Error(result.stdout + result.stderr)
  return result
}
const results = []
for (const template of ["next", "vite", "start", "react-router", "astro"]) for (const library of ["base", "aria", "radix"]) for (const monorepo of [false, true]) {
  const name = `${template}-${library}${monorepo ? '-mono' : ''}`
  run(["create", name, "--cwd", fixtures, "--template", template, "--library", library, "--style", "nova", "--theme", "hdesign", "--pointer", "--rtl", ...(monorepo ? ["--monorepo"] : [])])
  const project = path.join(fixtures, name)
  const uiRoot = monorepo ? path.join(project, 'packages/ui') : project
  const appRoot = monorepo ? path.join(project, 'apps/web') : project
  const config = JSON.parse(fs.readFileSync(path.join(uiRoot, 'components.json'), 'utf8'))
  const sourceRoot = path.join(uiRoot, config.hdesign.sourceDirectory)
  const button = fs.readFileSync(path.join(sourceRoot, 'components/ui/button.tsx'), 'utf8')
  const expected = library === "aria" ? 'react-aria-components' : library === 'base' ? '@base-ui/react/button' : 'radix-ui'
  if (!button.includes(expected)) throw new Error(name + ': wrong primitive')
  const example = fs.readFileSync(path.join(sourceRoot, 'components/component-example.tsx'), 'utf8')
  if (!example.includes(library === 'aria' ? 'onPress' : 'onClick')) throw new Error(name + ': wrong interaction contract')
  const pkg = JSON.parse(fs.readFileSync(path.join(uiRoot, 'package.json'), 'utf8'))
  if (!pkg.dependencies[library === 'aria' ? 'react-aria-components' : library === 'base' ? '@base-ui/react' : 'radix-ui']) throw new Error(name + ': missing dependency')
  if (monorepo) {
    const runtime = JSON.parse(fs.readFileSync(path.join(appRoot, 'package.json'), 'utf8')).dependencies
    for (const dependency of ["react", "react-dom", library === "aria" ? "react-aria-components" : library === "base" ? "@base-ui/react" : "radix-ui"]) {
      if (runtime[dependency] !== pkg.dependencies[dependency]) throw new Error(name + ': app and shared UI runtime versions disagree for ' + dependency)
    }
  }
  const entries = { next: 'app/layout.tsx', vite: 'index.html', start: 'src/routes/__root.tsx', 'react-router': 'app/root.tsx', astro: 'src/layouts/main.astro' }
  const layout = fs.readFileSync(path.join(appRoot, entries[template]), 'utf8')
  if (!layout.includes('style-nova') || !layout.includes('dir="rtl"') || layout.includes('next/font/google')) throw new Error(name + ': root theme or RTL missing')
  if (template !== "react-router" && !/(?:title: "HDesign"|<title>HDesign<\/title>)/.test(layout)) throw new Error(name + ': expected HDesign page title')
  if (template === "next" && monorepo && !/^\s+esbuild: true$/m.test(fs.readFileSync(path.join(project, "pnpm-workspace.yaml"), "utf8"))) throw new Error(name + ': pnpm does not explicitly allow the esbuild binary setup')
  if (template === "start" && monorepo && !JSON.parse(fs.readFileSync(path.join(project, "turbo.json"), "utf8")).tasks.build.outputs.includes("dist/**")) throw new Error(name + ': build output is missing from the cache contract')
  if (!fs.readFileSync(path.join(sourceRoot, 'styles/hdesign-official.css'), 'utf8').includes('--primary: #1c8da0')) throw new Error(name + ': brand tokens missing')
  run(["create", name, "--cwd", fixtures, "--template", template], false)
  results.push({ name, project, uiRoot })
}
run(['create', '../escape', '--cwd', fixtures], false)
run(['create', 'laravel-test', '--template', 'laravel', '--cwd', fixtures], false)
const laravel = path.join(fixtures, 'laravel-existing')
fs.mkdirSync(path.join(laravel, 'resources/js'), { recursive: true })
fs.writeFileSync(path.join(laravel, 'composer.json'), '{}')
fs.writeFileSync(path.join(laravel, 'package.json'), JSON.stringify({ name: 'laravel-existing', type: 'module', dependencies: {} }))
run(['init', '--cwd', laravel, '--library', 'aria'])
run(['source', 'add', 'button', '--cwd', laravel])
if (!fs.readFileSync(path.join(laravel, 'resources/js/components/ui/button.tsx'), 'utf8').includes('react-aria-components')) throw new Error('Laravel React source directory was not used')
for (const item of results.filter(item => item.name.startsWith('vite-') && !item.name.endsWith('-mono'))) {
  const sourceRoot = path.join(item.uiRoot, 'src')
  const source = path.join(sourceRoot, 'components/ui/button.tsx')
  const before = fs.readFileSync(source, 'utf8')
  const old = JSON.parse(fs.readFileSync(path.join(item.uiRoot, 'components.json'), 'utf8')).hdesign
  run(['apply', '--cwd', item.uiRoot, '--library', old.library, '--theme', 'blue', '--font', 'inter', '--only', 'theme'])
  const themed = JSON.parse(fs.readFileSync(path.join(item.uiRoot, 'components.json'), 'utf8')).hdesign
  if (themed.theme !== 'blue' || themed.font !== old.font) throw new Error('Theme-only changed font')
  run(['apply', '--cwd', item.uiRoot, '--library', old.library, '--font', 'geist', '--theme', 'green', '--only', 'font'])
  const font = JSON.parse(fs.readFileSync(path.join(item.uiRoot, 'components.json'), 'utf8')).hdesign
  if (font.font !== 'geist' || font.theme !== 'blue') throw new Error('Font-only changed colors')
  run(['apply', '--cwd', item.uiRoot, '--library', old.library, '--style', 'lyra'])
  if (!fs.readFileSync(path.join(item.uiRoot, 'index.html'), 'utf8').includes('style-lyra')) throw new Error('Applied style did not update the generated root')
  if (JSON.parse(fs.readFileSync(path.join(item.uiRoot, 'components.json'), 'utf8')).style !== `${old.library}-lyra`) throw new Error('Applied style did not propagate to the registry metadata')
  run(['source', 'add', 'input', '--cwd', item.uiRoot])
  const css = fs.readFileSync(path.join(sourceRoot, 'styles/hdesign-official.css'), 'utf8')
  if ((css.match(/HDesign applied preset: start/g) ?? []).length !== 1 || fs.readFileSync(source, 'utf8') !== before) throw new Error('Apply duplicated CSS or changed consumer source')
  run(['apply', '--cwd', item.uiRoot, '--library', old.library === 'aria' ? 'radix' : 'aria'], false)
}
console.log(JSON.stringify({ result: 'passed', generated: results.length, templates: 5, libraries: 3, layouts: 2, checks: ['target collision', 'path validation', 'library API and dependencies', 'brand and RTL entry', 'theme-only', 'font-only', 'full preset', 'source protection', 'no duplicate CSS'], fixtures }))
