// Adapt official documentation examples and all three primitive implementations.
// Upstream files remain untouched. Re-run this script to reproduce the output.
import fs from "node:fs"
import path from "node:path"
import ts from "typescript"
import translations from "./component-doc-translations.json" with { type: "json" }
import proseTranslations from "./component-doc-prose.json" with { type: "json" }
import batchTranslations from "./component-doc-batch-translations.json" with { type: "json" }
import completionTranslations from "./component-doc-completion-translations.json" with { type: "json" }
import { enhanceOfficialDoc } from "./official-doc-enhancements.mjs"
import postcss from "postcss"
import additionTranslations from "./component-doc-addition-translations.json" with { type: "json" }
import aiTranslations from "./ai-element-translations.json" with { type: "json" }
import aiProse from "./ai-element-prose.json" with { type: "json" }
import { writeDocPages } from "./split-component-docs.mjs"

const root = process.cwd()
const vendor = path.join(root, "vendor/shadcn-ui/apps/v4")
const additions = path.join(root, "vendor/shadcn-additions/apps/v4")
const additionManifest = JSON.parse(fs.readFileSync(path.join(root, "vendor/shadcn-additions/manifest.json"), "utf8"))
const output = path.join(root, "src/official")
const snapshot = "b4a618b97e35f5dadf3a00d51f410c84a2567d4d"
const components = [...new Set([...fs.readdirSync(path.join(vendor, "content/docs/components/base")).filter((file) => file.endsWith(".mdx")).map((file) => file.slice(0, -4)), ...additionManifest.components])].sort()
const vendorFile = (file) => fs.existsSync(path.join(additions, file)) ? path.join(additions, file) : path.join(vendor, file)
const iconMap = { ArrowUp: "IconArrowUp", ArrowRight: "IconArrowRight", ArrowUpRight: "IconArrowUpRight", Plus: "IconPlus", Minus: "IconMinus", Check: "IconCheck", X: "IconX", Info: "IconInfoCircle", HelpCircle: "IconHelpCircle", Search: "IconSearch", Mail: "IconMail", ExternalLink: "IconExternalLink", Loader: "IconLoader", RefreshCw: "IconRefresh", Save: "IconDeviceFloppy", Copy: "IconCopy", Trash: "IconTrash", Trash2: "IconTrash", EyeOff: "IconEyeOff", ChevronDown: "IconChevronDown", ChevronRight: "IconChevronRight", ChevronLeft: "IconChevronLeft", MoreHorizontal: "IconDots", AppWindow: "IconAppWindow", Code: "IconCode", FileCode: "IconFileCode", Link2: "IconLink", Bluetooth: "IconBluetooth", AudioLines: "IconWaveSine", Bot: "IconRobot", Sparkles: "IconSparkles", CircleFadingPlus: "IconCirclePlus", CircleFadingArrowUp: "IconCircleArrowUp", CircleCheck: "IconCircleCheck", AlertCircle: "IconAlertCircle", Calendar: "IconCalendar", Settings: "IconSettings", Clock: "IconClock", Heart: "IconHeart", Star: "IconStar", Bell: "IconBell", Volume2: "IconVolume", Bold: "IconBold", Italic: "IconItalic", Underline: "IconUnderline" }
const common = {}
const createSource = fs.readFileSync(path.join(root, "scripts/sync-create-preview.mjs"), "utf8")
const createAst = ts.createSourceFile("create.mjs", createSource, ts.ScriptTarget.Latest, true)
function collectTranslations(node) {
  if (ts.isVariableDeclaration(node) && node.name.getText(createAst) === "translations" && ts.isObjectLiteralExpression(node.initializer)) {
    for (const entry of node.initializer.properties) if (ts.isPropertyAssignment(entry) && ts.isStringLiteral(entry.name) && ts.isStringLiteral(entry.initializer)) common[entry.name.text] = entry.initializer.text
  }
  ts.forEachChild(node, collectTranslations)
}
collectTranslations(createAst)
const words = { ...common, ...translations, ...proseTranslations, ...batchTranslations, ...completionTranslations, ...additionTranslations, ...aiTranslations }
const translate = (value) => words[value] ?? value
function localizeProse(value) {
  const source = value.match(/\/docs\/(?:components|ai-elements)\/(base|radix|aria)\//)?.[1] ?? "base"
  const canonical = value.replace(/(\/docs\/(?:components|ai-elements)\/)(?:base|radix|aria)\//g, "$1base/")
  const localized = words[canonical.replace(/\s+/g, " ").trim()] ?? words[canonical]
  if (localized) return localized.replace(/(\/docs\/(?:components|ai-elements)\/)base\//g, `$1${source}/`)
  const migration = value.match(/^If you added (.+?) from \[AI SDK Elements\]\(https:\/\/elements.ai-sdk.dev\), your project has a `([^`]+)` wrapper\. Paste this prompt into your coding agent to rebuild it on (.+?)\. Every export keeps its name and props, so the code that uses it keeps working\.$/)
  if (migration) return `如果之前从 [AI SDK Elements](https://elements.ai-sdk.dev) 添加过 ${migration[1]}，项目中会有 \`${migration[2]}\` 包装组件。将下方提示词交给代码助手，使用 ${migration[3]} 重建。保留所有导出名称与属性，让现有调用继续兼容。`
  const exact = words[value.replace(/\s+/g, " ").trim()]
  if (exact) return exact
  return value.split("\n").map((line) => {
    if (/^\s*\|/.test(line)) return line.split(/(?<!\\)\|/).map(cell => aiProse[cell.trim()] ?? words[cell.trim()] ?? cell).join("|")
    const heading = line.match(/^(#{3,6} )(.+)$/)
    return heading ? heading[1] + translate(heading[2]) : words[line.trim()] ?? line
  }).join("\n")
}
function localize(source) {
  const ast = ts.createSourceFile("example.tsx", source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
  const edits = []
  function visit(node) {
    if (ts.isStringLiteral(node) && words[node.text]) edits.push([node.getStart(ast), node.end, JSON.stringify(words[node.text])])
    if (ts.isJsxText(node)) {
      const raw = source.slice(node.pos, node.end), value = raw.trim().replace(/\s+/g, " ")
      const translated = words[value] ?? (value.startsWith("Lorem ipsum") ? "这是一段用于检查滚动、换行和排版层级的示例内容。内容较长时，仅中间区域滚动，标题与操作区保持可见。你可以使用键盘浏览、编辑字段，或按 Escape 关闭弹窗并返回触发按钮。".repeat(3) : undefined)
      if (translated) edits.push([node.pos, node.end, raw.replace(raw.trim(), translated)])
    }
    ts.forEachChild(node, visit)
  }
  visit(ast)
  for (const [start, end, value] of edits.sort((a, b) => b[0] - a[0])) source = source.slice(0, start) + value + source.slice(end)
  return source
}
const records = new Map()
function resolve(module, base, from) {
  if (module.startsWith("@/registry/new-york-v4/")) return `${base}/${module.slice("@/registry/new-york-v4/".length)}`
  if (module.startsWith(`@/styles/${base}-`)) return `${base}/${module.replace(new RegExp(`^@/styles/${base}-[^/]+/`), "")}`.replace('/ui-rtl/', '/ui/')
  if (module.startsWith(`@/registry/bases/${base}/`)) return `${base}/${module.split(`@/registry/bases/${base}/`)[1]}`
  if (module.startsWith(`@/examples/${base}/`)) return `${base}/examples/${module.split(`@/examples/${base}/`)[1]}`
  if (module.startsWith("@/styles/") && from.includes("/app-components/")) return `${base}/${module.replace(/^@\/styles\/[^/]+\//, "")}`
  if (module === "@/lib/utils" || module === "cn") return `${base}/lib/utils`
  if (module.startsWith("@/components/ui/")) return `${base}/ui/${module.slice("@/components/ui/".length)}`
  if (module === "@/hooks/use-highlighted-code") return `${base}/hooks/use-highlighted-code`
  if (module.endsWith("/icon-placeholder")) return "shared/icons"
  if (module === "@/components/language-selector") return "shared/language-selector"
  if (module === "@/registry/icons/__lucide__") return "shared/lucide-icons"
  if (module.startsWith("@/hooks/")) return `${base}/app-hooks/${module.slice("@/hooks/".length)}`
  if (module.startsWith("@/components/")) return `${base}/app-components/${module.slice("@/components/".length)}`
  if (module.startsWith("@/lib/")) return `${base}/lib/${module.slice("@/lib/".length)}`
  if (module.startsWith(".")) return path.posix.normalize(path.posix.join(path.posix.dirname(from), module))
  return null
}
const tablerNames = new Set()
const sourcePaths = new Map(), sourceContents = new Map()
function sourcePath(relative) {
  if (sourcePaths.has(relative)) return sourcePaths.get(relative)
  const [base, type, ...rest] = relative.split("/")
  const part = rest.join("/")
  const file = type === "examples" ? `examples/${base}/${part}` : type === "app-hooks" ? `hooks/${part}` : type === "app-components" ? `components/${part}` : type === "lib" && part !== "utils.ts" && !fs.existsSync(path.join(additions, `registry/bases/${base}/lib/${part}`)) ? `lib/${part}` : `registry/bases/${base}/${type}/${part}`
  const resolved = vendorFile(file)
  sourcePaths.set(relative, resolved)
  return resolved
}
function read(relative) {
  if (!sourceContents.has(relative)) sourceContents.set(relative, fs.readFileSync(sourcePath(relative), "utf8"))
  return sourceContents.get(relative)
}
function collect(relative) {
  if (relative.startsWith("shared/") || records.has(relative)) return
  const base = relative.split("/")[0]
  const raw = read(relative)
  records.set(relative, { raw, base, snapshot: sourcePath(relative).startsWith(additions + path.sep) ? additionManifest.snapshot : snapshot })
  for (const [, module] of raw.matchAll(/from ["']([^"']+)["']/g)) {
    const target = resolve(module, base, relative)
    if (target && !target.startsWith("shared/")) {
      let found
      for (const extension of [".tsx", ".ts"]) { try { read(target + extension); found = target + extension; break } catch {} }
      if (!found) throw new Error(`Unresolved official import ${relative}: ${module}`)
      collect(found)
    }
    if (module.startsWith("@/") && !target) throw new Error(`Unhandled official alias ${module} in ${relative}`)
  }
}
const docs = {}, aiDocs = {}
for (const base of ["base", "radix", "aria"]) {
  docs[base] = {}
  aiDocs[base] = {}
  for (const { name, namespace } of [...components.map(name => ({ name, namespace: "components" })), ...(additionManifest.patterns ?? []).map(name => ({ name, namespace: "ai-elements" }))]) {
    const targetDocs = namespace === "components" ? docs : aiDocs
    const mdxName = base !== "base" && name === "toast" ? "sonner" : name
    const mdxPath = vendorFile(`content/docs/${namespace}/${base}/${mdxName}.mdx`)
    if (!fs.existsSync(mdxPath)) continue
    const mdx = fs.readFileSync(mdxPath, "utf8")
    const sections = []
    let heading = "", description = "", cursor = 0
    const expression = /^## (.+)$|<ComponentPreview\b([\s\S]*?)\/>/gm
    for (const match of mdx.matchAll(expression)) {
      if (match[1]) { heading = match[1]; description = ""; cursor = match.index + match[0].length; continue }
      const attributes = Object.fromEntries([...match[2].matchAll(/(\w+)="([^"]*)"/g)].map((entry) => [entry[1], entry[2]]))
      if (!attributes.name) continue
      const relative = `${base}/examples/${attributes.name}.tsx`
      collect(relative)
      const text = mdx.slice(cursor, match.index).replace(/^---[\s\S]*?---/, "").trim().replace(/<[^>]+>/g, "").trim()
      if (text && !text.includes("```")) description = text.replace(/\s+/g, " ")
      sections.push({ name: attributes.name, title: translate(heading || "Preview"), description: translate(attributes.description ?? description), direction: attributes.direction ?? "ltr", style: attributes.styleName?.split("-").slice(1).join("-") ?? "nova", previewClassName: attributes.previewClassName ?? "", align: attributes.align ?? "center", hideCode: /\bhideCode\b/.test(match[2]), block: attributes.type === "block", file: relative })
      cursor = match.index + match[0].length
    }
    const usageSection = mdx.split("## Usage")[1]?.split(/^## /m)[0] ?? ""
    const usage = [...usageSection.matchAll(/```(?:tsx|text)[^\n]*\n([\s\S]*?)```/g)].map((match) => localize(match[1].trim()))
    const contentSections = [...mdx.matchAll(/^## (.+)\r?\n([\s\S]*?)(?=^## |$(?![\s\S]))/gm)].filter((entry) => !["Installation", "Usage", "API Reference"].includes(entry[1])).map((entry) => {
      const body = entry[2]
      const previewNames = [...body.matchAll(/<ComponentPreview\b[\s\S]*?name="([^"]+)"[\s\S]*?\/>/g)].map((match) => match[1])
      const code = [...body.matchAll(/```[^\n]*\n([\s\S]*?)```/g)].map((match) => localize(match[1].trim()))
      const prose = body.replace(/```[^\n]*\n[\s\S]*?```/g, "").replace(/<ComponentPreview\b[\s\S]*?\/>/g, "").replace(/`[^`]+`|<[^>]+>/g, (part) => part.startsWith("`") ? part : "").trim()
      const blocks = []
      let offset = 0, codeIndex = 0
      function proseBlocks(text) {
        text = text.replace(/`[^`]+`|<[^>]+>/g, (part) => part.startsWith("`") ? part : "")
        for (const paragraph of text.split(/\r?\n\s*\r?\n/).map((text) => localizeProse(text.trim())).filter(Boolean)) blocks.push({ type: "prose", text: paragraph })
      }
      for (const match of body.matchAll(/```[^\n]*\n[\s\S]*?```|<ComponentPreview\b[\s\S]*?\/>/g)) {
        proseBlocks(body.slice(offset, match.index))
        if (match[0].startsWith("```")) blocks.push({ type: "code", index: codeIndex++ })
        else { const example = match[0].match(/\bname="([^\"]+)"/)?.[1]; if (example) blocks.push({ type: "example", name: example }) }
        offset = match.index + match[0].length
      }
      proseBlocks(body.slice(offset))
      return { id: entry[1].toLowerCase().replace(/[^a-z0-9]+/g, "-"), title: translate(entry[1]), paragraphs: prose.split(/\r?\n\s*\r?\n/).map((text) => words[text.replace(/\s+/g, " ").trim()] ?? text.trim()).filter(Boolean), code, examples: previewNames, blocks }
    })
    const sectionIds = new Map()
    for (const section of contentSections) { const count = (sectionIds.get(section.id) ?? 0) + 1; sectionIds.set(section.id, count); if (count > 1) section.id += `-${count}` }
    const apiContent = (mdx.split(/^## API Reference\r?$/m)[1] ?? "").trim().split(/\r?\n\s*\r?\n/).map((paragraph) => localizeProse(paragraph.trim())).filter(Boolean)
    targetDocs[base][name] = { title: translate(mdx.match(/^title: (.+)$/m)?.[1] ?? name), description: translate(mdx.match(/^description: (.+)$/m)?.[1] ?? ""), api: mdx.match(/^  api: (.+)$/m)?.[1] ?? mdx.match(/^  doc: (.+)$/m)?.[1], apiContent, usage, examples: sections, sections: contentSections }
    if (namespace === "ai-elements") {
      const introduction = mdx.replace(/^---[\s\S]*?---\s*/, "").split(/^## /m)[0].replace(/<ComponentPreview\b[\s\S]*?\/>/g, "").trim()
      targetDocs[base][name].introduction = introduction.split(/\r?\n\s*\r?\n/).filter(Boolean).map(localizeProse)
    }
    const composition = mdx.match(/<ComponentSource[\s\S]*?name="([^\"]+)"/)?.[1]
    const sourceName = namespace === "ai-elements" ? null : [mdxName, composition].find((candidate) => candidate && fs.existsSync(vendorFile(`registry/bases/${base}/ui/${candidate}.tsx`)))
    if (sourceName) collect(`${base}/ui/${sourceName}.tsx`)
    if (name === "code-block") collect(`${base}/hooks/use-highlighted-code.ts`)
    targetDocs[base][name].sourceName = sourceName ?? null
    const sourceFile = sourceName ? `${base}/ui/${sourceName}.tsx` : sections[0]?.file
    const doc = targetDocs[base][name]
    doc.sourceFile = sourceFile
    doc.installNames = sourceName ? [sourceName] : [...new Set([...read(sourceFile).matchAll(/from "@\/(?:registry\/bases\/[a-z]+|styles\/[a-z]+-[^/]+)\/ui\/([^\"]+)"/g)].map((match) => match[1]))]
    doc.kind = sourceName ? "primitive" : doc.installNames.length ? "composition" : "example"
    if (doc.kind === "example") doc.installNames = [sections[0].name]
    const dependencies = new Set()
    const visited = new Set()
    function dependenciesOf(relative) {
      if (!relative || visited.has(relative) || relative.startsWith("shared/")) return
      visited.add(relative)
      for (const [, module] of read(relative).matchAll(/from ["']([^"']+)["']/g)) {
        const target = resolve(module, base, relative)
        if (target) {
          const file = [target + ".tsx", target + ".ts"].find((candidate) => records.has(candidate))
          dependenciesOf(file)
        } else if (!module.startsWith(".") && !module.startsWith("@/") && !["react", "react-dom", "lucide-react"].includes(module)) {
          dependencies.add(module.startsWith("@") ? module.split("/").slice(0, 2).join("/") : module.split("/")[0])
        }
      }
    }
    dependenciesOf(sourceFile)
    if (name === "code-block") dependenciesOf(`${base}/hooks/use-highlighted-code.ts`)
    doc.dependencies = [...new Set([...dependencies, "@tabler/icons-react", "class-variance-authority", "clsx", "tailwind-merge"])].sort()
    const exampleDependencies = [...dependencies]
    dependencies.clear()
    visited.clear()
    for (const primitive of doc.installNames) dependenciesOf(doc.kind === "example" ? sourceFile : `${base}/ui/${primitive}.tsx`)
    doc.extraDependencies = sourceName ? [] : exampleDependencies.filter((dependency) => !dependencies.has(dependency))
    if (namespace === "ai-elements") {
      // Pattern examples also import app helpers. Install the complete entry
      // rather than telling consumers to copy only its UI primitives.
      doc.primitives = [...doc.installNames]
      doc.installNames = [sections[0].name]
      doc.kind = "example"
      doc.extraDependencies = []
    }
  }
}

const sourceCatalog = {}
iconMap.ListFilter = "IconFilter"
Object.assign(iconMap, { CheckCircle2: "IconCircleCheck", BadgeCheck: "IconRosetteDiscountCheck", Dot: "IconPoint", UserRoundX: "IconUserX", ChevronsUpDown: "IconSelector", ClipboardPaste: "IconClipboard", RotateCw: "IconRotateClockwise", LogOut: "IconLogout", MessageSquare: "IconMessage", Building2: "IconBuilding", Languages: "IconLanguage", Monitor: "IconDeviceDesktop", RefreshCcw: "IconRefresh", ShieldAlert: "IconShieldExclamation" })
Object.assign(iconMap, { FileWarning: "IconFileAlert", Lucide: "Icon", Smile: "IconMoodSmile", Image: "IconPhoto", ArrowUpDown: "IconArrowsSort", BookOpenCheck: "IconBook2", RotateCcw: "IconRotate", ThumbsDown: "IconThumbDown", ThumbsUp: "IconThumbUp", MessageCircleDashed: "IconMessageCircle", CircleAlert: "IconAlertCircle", AudioWaveform: "IconWaveSine", BookOpen: "IconBook", Forward: "IconArrowForward", GalleryVerticalEnd: "IconLayoutCards", PieChart: "IconChartPie", SquareTerminal: "IconTerminal2" })
Object.assign(iconMap, { WrapText: "IconTextWrap", FileCode: "IconFileCode", FolderSearch: "IconFolderSearch", GitCommitHorizontal: "IconGitCommit", FileDiff: "IconFileDiff", FilePen: "IconFilePencil", ListTodo: "IconListCheck", LoaderCircle: "IconLoader2" })
Object.assign(iconMap, { ListChecks: "IconListCheck", Layers: "IconLayersIntersect", FlaskConical: "IconFlask" })
const tabler = await import("@tabler/icons-react")
const missingIcons = new Set()
for (const [relative, record] of records) {
  const ast = ts.createSourceFile(relative, record.raw, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
  for (const node of ast.statements) if (ts.isImportDeclaration(node) && node.moduleSpecifier.text === "lucide-react") {
    for (const entry of node.importClause.namedBindings.elements) {
      const original = entry.propertyName?.text ?? entry.name.text, plain = original.replace(/Icon$/, "")
      if (!iconMap[plain] && tabler[`Icon${plain}`]) iconMap[plain] = `Icon${plain}`
      if (!iconMap[plain]) missingIcons.add(original)
    }
  }
}
if (missingIcons.size) throw new Error(`Tabler mappings required: ${[...missingIcons].join(", ")}`)
for (const [relative, record] of records) {
  let source = record.raw
  source = source.replace(/import\s*\{([\s\S]*?)\}\s*from "lucide-react"/g, (all, body) => {
    // Only match the final import declaration, not earlier imports in the file.
    if (body.includes(" from ")) return all
    const imports = body.split(",").map((part) => part.trim()).filter(Boolean).map((name) => {
      const typeOnly = name.startsWith("type ")
      const [original, alias] = name.replace(/^type /, "").split(/\s+as\s+/), plain = original.replace(/Icon$/, "")
      const icon = iconMap[plain]
      if (!icon) throw new Error(`Missing Tabler mapping: ${original} (${relative})`)
      if (!typeOnly) tablerNames.add(icon)
      return `${typeOnly ? "type " : ""}${icon} as ${alias ?? original}`
    })
    return `import { ${imports.join(", ")} } from "@tabler/icons-react"`
  })
  // Match any remaining isolated Lucide declarations after multiline imports.
  if (source.includes('from "lucide-react"')) {
    const ast = ts.createSourceFile(relative, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
    const edits = []
    for (const node of ast.statements) if (ts.isImportDeclaration(node) && node.moduleSpecifier.text === "lucide-react") {
      const imports = node.importClause.namedBindings.elements.map((entry) => {
        const original = entry.propertyName?.text ?? entry.name.text
        const icon = iconMap[original.replace(/Icon$/, "")]
        if (!icon) throw new Error(`Missing Tabler mapping: ${original} (${relative})`)
        const typeOnly = entry.isTypeOnly || node.importClause.isTypeOnly
        if (!typeOnly) tablerNames.add(icon)
        return `${typeOnly ? "type " : ""}${icon} as ${entry.name.text}`
      })
      edits.push([node.getStart(ast), node.end, `import { ${imports.join(", ")} } from "@tabler/icons-react"`])
    }
    for (const [start, end, text] of edits.reverse()) source = source.slice(0, start) + text + source.slice(end)
  }
  for (const [, name] of source.matchAll(/tabler\s*[:=]\s*"([^"]+)"/g)) tablerNames.add(name)
  source = source.replace(/from ["']([^"']+)["']/g, (all, module) => {
    const target = resolve(module, record.base, relative)
    if (!target) return all
    let name = path.posix.relative(path.posix.dirname(relative), target)
    return `from "${name.startsWith(".") ? name : "./" + name}"`
  })
  source = enhanceOfficialDoc(relative, localize(source))
  source = source.replace(/from "next\/image"/g, 'from "../../shared/image"').replace(/from "next\/link"/g, 'from "../../shared/link"')
  // Keep the RSC directive before imports, including when an adaptation adds
  // React hooks. A string after an import is not a Next.js client boundary.
  const client = /^"use client"\s*$/m.test(source) || /React\.(?:use[A-Z]\w*|createContext)\s*[<(]/.test(source)
  source = source.replace(/^"use client"\s*\r?\n/gm, "")
  if (client) source = '"use client"\n\n' + source
  if (relative === "radix/examples/button-aschild.tsx") source = source.replace('import Link from "next/link"', 'import { LocalLink as Link } from "../../shared/link"')
  // Official Progress omitted the accessible value in the pinned snapshot.
  if (relative === "radix/ui/progress.tsx" && source.includes('data-slot="progress"')) source = source.replace('data-slot="progress"', 'data-slot="progress" value={value}')
  const file = path.join(output, relative)
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, `// Adapted from shadcn/ui MIT, snapshot ${record.snapshot}.\n` + source)
  if (relative.includes("/ui/")) sourceCatalog[relative] = { imports: [...source.matchAll(/from "([^\"]+)"/g)].map((match) => match[1]) }
}
for (const icon of tablerNames) if (!tabler[icon]) throw new Error(`Tabler glyph unavailable: ${icon}`)
function adaptSnippet(source) {
  return source.replace(/from "@\/lib\/utils"/g, 'from "@/lib/hdesign-utils"').replace(/from "@\/lib\/highlighter"/g, 'from "@/lib/hdesign-highlighter"').replace(/import\s*\{([^}]+)\}\s*from "lucide-react"/g, (all, body) => {
    const imports = body.split(",").map((part) => part.trim()).filter(Boolean).map((entry) => {
      const [original, alias] = entry.split(/\s+as\s+/)
      const icon = iconMap[original.replace(/Icon$/, "")] ?? (tabler[`Icon${original.replace(/Icon$/, "")}`] ? `Icon${original.replace(/Icon$/, "")}` : null)
      if (!icon) throw new Error(`Missing snippet icon: ${original}`)
      return `${icon} as ${alias ?? original}`
    })
    return `import { ${imports.join(", ")} } from "@tabler/icons-react"`
  })
}
for (const base of [...Object.values(docs), ...Object.values(aiDocs)]) for (const doc of Object.values(base)) {
  doc.usage = doc.usage.map(adaptSnippet)
  for (const section of doc.sections) section.code = section.code.map(adaptSnippet)
}
const icons = [...tablerNames].sort()
fs.mkdirSync(path.join(output, "shared"), { recursive: true })
fs.writeFileSync(path.join(output, "shared/icons.tsx"), `import * as React from "react"\nimport { ${icons.join(", ")} } from "@tabler/icons-react"\nconst icons = { ${icons.join(", ")} }\nexport const IconPlaceholder = React.forwardRef<SVGSVGElement, Omit<React.SVGProps<SVGSVGElement>, "stroke"> & { tabler: string; lucide?: string; hugeicons?: string; phosphor?: string; remixicon?: string; size?: number; stroke?: number | string }>(function IconPlaceholder({ tabler, lucide: _l, hugeicons: _h, phosphor: _p, remixicon: _r, ...props }, ref) { const Icon = icons[tabler as keyof typeof icons]; if (!Icon) throw new Error("Missing Tabler glyph: " + tabler); return <Icon ref={ref} size={16} stroke={1.5} aria-hidden="true" {...props} /> })\n`)
const language = fs.readFileSync(path.join(vendor, "components/language-selector.tsx"), "utf8")
const hookEnd = language.indexOf("export interface LanguageSelectorProps")
fs.writeFileSync(path.join(output, "shared/language-selector.tsx"), 'import * as React from "react"\n' + language.slice(language.indexOf("export type Language"), hookEnd))
fs.writeFileSync(path.join(output, "shared/link.tsx"), 'import * as React from "react"\nexport function LocalLink(props: React.ComponentProps<"a">) { return <a {...props} /> }\n')
fs.appendFileSync(path.join(output, "shared/link.tsx"), 'export default LocalLink\n')
fs.writeFileSync(path.join(output, "shared/image.tsx"), 'import * as React from "react"\ntype Props = React.ComponentProps<"img"> & { fill?: boolean; priority?: boolean; unoptimized?: boolean }\nexport default function Image({ fill, priority, unoptimized: _u, style, ...props }: Props) { return <img {...props} loading={priority ? "eager" : props.loading ?? "lazy"} style={fill ? { position: "absolute", width: "100%", height: "100%", inset: 0, ...style } : style} /> }\n')
fs.writeFileSync(path.join(output, "shared/lucide-icons.tsx"), 'export { IconChevronDown as ChevronDownIcon } from "@tabler/icons-react"\n')
fs.writeFileSync(path.join(output, "docs.json"), JSON.stringify(docs, null, 2) + "\n")
fs.writeFileSync(path.join(output, "ai-docs.json"), JSON.stringify(aiDocs, null, 2) + "\n")
writeDocPages(root, docs, aiDocs)
fs.writeFileSync(path.join(output, "components.json"), JSON.stringify(components) + "\n")
fs.writeFileSync(path.join(output, "style-rhea.css"), `/* shadcn/ui MIT, snapshot ${snapshot}. */\n` + fs.readFileSync(path.join(vendor, "registry/styles/style-rhea.css"), "utf8"))
// Add only the new component selectors, leaving existing styles at their pin.
let additionStyles = `/* shadcn/ui MIT additions, snapshot ${additionManifest.snapshot}. */\n`
for (const style of ["nova", "rhea"]) {
  const css = postcss.parse(fs.readFileSync(path.join(additions, `registry/styles/style-${style}.css`), "utf8"))
  const scope = css.nodes.find((node) => node.type === "rule" && node.selector === `.style-${style}`)
  const rules = scope.nodes.filter((node) => node.type === "rule" && /\.cn-(?:code-block|trace)/.test(node.selector))
  additionStyles += `.style-${style} {\n${rules.map((node) => node.toString()).join("\n")}\n}\n`
}
additionStyles += `@media (prefers-reduced-motion: reduce) {\n:where(.style-nova, .style-rhea) [data-slot="trace-title"] { animation: none !important; background-image: none !important; -webkit-text-fill-color: currentColor !important; }\n:where(.style-nova, .style-rhea) [data-slot="trace-icon"] .animate-spin { animation: none !important; }\n}\n`
fs.writeFileSync(path.join(output, "style-additions.css"), additionStyles)
fs.writeFileSync(path.join(root, "registry/official-sources.json"), JSON.stringify({ snapshot, additions: { snapshot: additionManifest.snapshot, components: additionManifest.components, patterns: additionManifest.patterns ?? [] }, components, files: [...records.keys()], items: sourceCatalog }, null, 2) + "\n")
console.log(`Adapted ${records.size} files, ${components.length} component names across Base UI, React Aria and Radix, ${Object.values(docs).flatMap((base) => Object.values(base).flatMap((doc) => doc.examples)).length} example references.`)
