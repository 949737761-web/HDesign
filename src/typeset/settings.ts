import { FONT_DEFINITIONS } from "../../vendor/shadcn-ui/apps/v4/lib/font-definitions"

export const fixtures = [
  { value: "docs", label: "文档" },
  { value: "chat", label: "聊天" },
  { value: "article", label: "文章" },
  { value: "changelog", label: "更新日志" },
  { value: "notes", label: "笔记" },
] as const

const brandFonts = {
  noto: { label: "Noto Sans SC", type: "sans", next: "Noto_Sans_SC", package: "@fontsource-variable/noto-sans-sc", family: '"Noto Sans SC Variable", "PingFang SC", "Microsoft YaHei", sans-serif', subsets: ["latin"] },
  system: { label: "系统等宽", type: "mono", next: null, package: null, family: "ui-monospace, Consolas, monospace", subsets: [] },
} as const

const displayOnly = ["instrument-serif", "eb-garamond", "playfair-display"] as const
type UpstreamFont = Exclude<(typeof FONT_DEFINITIONS)[number], { name: typeof displayOnly[number] }>
const upstreamFonts = FONT_DEFINITIONS.filter(
  (font): font is UpstreamFont => !(displayOnly as readonly string[]).includes(font.name),
)
type FontId = UpstreamFont["name"] | keyof typeof brandFonts
type Font = {
  label: string
  type: "sans" | "serif" | "mono"
  family: string
  next: string | null
  package: string | null
  subsets: readonly string[]
}

export const fonts = Object.fromEntries<Font>([
  ...upstreamFonts.map((font) => [font.name, {
    label: font.title, type: font.type, family: font.family,
    next: font.import, package: font.dependency, subsets: font.subsets,
  }] as const),
  ...Object.entries(brandFonts),
]) as Record<FontId, Font>

export const fontIds: FontId[] = ["noto", ...upstreamFonts.map((font) => font.name), "system"]
export const fontGroups = [
  { label: "无衬线", ids: fontIds.filter((id) => fonts[id].type === "sans") },
  { label: "衬线", ids: fontIds.filter((id) => fonts[id].type === "serif") },
  { label: "等宽", ids: fontIds.filter((id) => fonts[id].type === "mono") },
]

export const measureWidths = { "60": "28em", "70": "33em", "80": "37em", "90": "42em" }
const values = {
  measure: ["60", "70", "80", "90"],
  heading: ["inherit", ...fontIds],
  body: fontIds,
  mono: fontIds,
  scale: ["14", "16", "18", "20"],
  leading: ["1.6", "1.75", "1.9"],
  flow: ["1em", "1.25em", "2em"],
  item: fixtures.map((fixture) => fixture.value),
} as const

export type Settings = { [Key in keyof typeof values]: typeof values[Key][number] }
export type SettingKey = Exclude<keyof Settings, "item">
export const defaults: Settings = {
  measure: "80", heading: "inherit", body: "noto", mono: "geist-mono",
  scale: "16", leading: "1.75", flow: "1.25em", item: "docs",
}
const keys = Object.keys(defaults) as (keyof Settings)[]
export const controls = keys.filter((key): key is SettingKey => key !== "item")

export function settingOptions(key: SettingKey) {
  return values[key].map((value) => ({
    value,
    label: key === "measure" ? `${value}ch`
      : key === "scale" ? `${value}px`
      : key === "leading" ? ({ "1.6": "紧凑 (1.6)", "1.75": "标准 (1.75)", "1.9": "宽松 (1.9)" })[value as Settings["leading"]]
      : key === "flow" ? ({ "1em": "紧凑 (1em)", "1.25em": "标准 (1.25em)", "2em": "宽松 (2em)" })[value as Settings["flow"]]
      : value,
  }))
}

export function readSettings(params: URLSearchParams): Settings {
  const settings = { ...defaults }
  for (const key of keys) {
    const value = params.get(key)
    if (value !== null && (values[key] as readonly string[]).includes(value)) {
      Object.assign(settings, { [key]: value })
    }
  }
  return settings
}

export function writeSettings(settings: Settings, params = new URLSearchParams()) {
  for (const key of keys) {
    if (settings[key] === defaults[key]) params.delete(key)
    else params.set(key, settings[key])
  }
  return params
}

export function typesetPreviewPath(item: Settings["item"]) {
  return `/preview/typeset/${item}/`
}

export function typesetPreviewHref(settings: Settings) {
  const params = writeSettings(settings)
  params.delete("item")
  const query = params.toString()
  return typesetPreviewPath(settings.item) + (query ? `?${query}` : "")
}

export function readTypesetPreviewSettings(pathname: string, params: URLSearchParams): Settings {
  const settings = readSettings(params)
  const fixture = fixtures.find(({ value }) => typesetPreviewPath(value) === pathname.replace(/\/?$/, "/"))
  return fixture ? { ...settings, item: fixture.value } : settings
}

export function shuffleSettings(settings: Settings, locks: ReadonlySet<SettingKey>) {
  const result = { ...settings }
  const unlocked = controls.filter((key) => !locks.has(key))
  const proportional = fontIds.filter((id) => fonts[id].type !== "mono")
  const choices = { ...values, mono: fontGroups[2].ids, body: proportional, heading: ["inherit", ...proportional] }
  for (const key of unlocked) {
    const options = choices[key]
    Object.assign(result, { [key]: options[Math.floor(Math.random() * options.length)] })
  }
  if (unlocked.length && unlocked.every((key) => result[key] === settings[key])) {
    const key = unlocked[0]
    Object.assign(result, { [key]: choices[key].find((value) => value !== settings[key]) })
  }
  return result
}

export const frameworks = ["Next.js", "Vite", "TanStack Start", "Laravel", "React Router", "Astro"] as const
export type Framework = typeof frameworks[number]

export function typesetExport(settings: Settings, framework: Framework) {
  const heading = settings.heading === "inherit" ? settings.body : settings.heading
  const selected = [...new Set([settings.body, heading, settings.mono])]
  const installed = selected.filter((id) => fonts[id].package !== null)
  const fontVars = selected.map((id) => `  --hd-typeset-${id}: ${fonts[id].family};`)
  const nextFontCode = [
    `import { ${installed.map((id) => fonts[id].next).join(", ")} } from "next/font/google"`,
    "",
    ...installed.map((id) => [
      `const ${id.replaceAll("-", "_")} = ${fonts[id].next}({`,
      `  subsets: ${JSON.stringify(fonts[id].subsets)},`,
      `  variable: "--hd-typeset-${id}",`,
      "})",
      "",
    ].join("\n")),
    `// 在根布局的 <html> 上设置 className`,
    `<html className={[${installed.map((id) => `${id.replaceAll("-", "_")}.variable`).join(", ")}].join(" ")}>`,
  ].join("\n")
  const fontImports = framework === "Next.js" ? [] : installed.map((id) => `@import "${fonts[id].package}";`)
  const preset = `.typeset-${settings.item} {
  --typeset-font-body: var(--hd-typeset-${settings.body});
  --typeset-font-heading: var(--hd-typeset-${heading});
  --typeset-font-mono: var(--hd-typeset-${settings.mono});
  --typeset-size: ${settings.scale}px;
  --typeset-leading: ${settings.leading};
  --typeset-flow: ${settings.flow};
  max-width: ${measureWidths[settings.measure]};
}`
  const fallbacks = framework === "Next.js" ? fontVars.filter((line) => line.startsWith("  --hd-typeset-system:")) : fontVars
  const variables = fallbacks.length ? `:root {\n${fallbacks.join("\n")}\n}` : ""
  const fontCss = [fontImports.join("\n"), variables].filter(Boolean).join("\n\n")
  const css = [[...fontImports, '@import "./typeset.css";'].join("\n"), variables, preset].filter(Boolean).join("\n\n")
  const attribute = framework === "Astro" || framework === "Laravel" ? "class" : "className"
  const content = attribute === "className" ? "{content}" : "<!-- 在此处渲染内容 -->"
  const usage = `<div ${attribute}="typeset typeset-${settings.item}">\n  ${content}\n</div>`
  return {
    install: installed.map((id) => fonts[id].package).join(" "),
    nextFontCode: installed.length ? nextFontCode : "// 当前预设使用系统等宽字体，无需加载字体。",
    fontCss,
    preset,
    css,
    usage,
  }
}

export function shortcut(event: KeyboardEvent) {
  if (event.defaultPrevented || event.altKey || event.isComposing || event.repeat) return
  if (event.target instanceof HTMLElement && (event.target.isContentEditable || event.target.closest("input, textarea, select, [role=menu], [role=dialog]"))) return
  const key = event.key.toLowerCase()
  if (event.ctrlKey && key === "y") return "redo"
  if (event.metaKey || event.ctrlKey) return key === "z" ? (event.shiftKey ? "redo" : "undo") : undefined
  if (key === "d") return "theme"
  if (key === "r") return event.shiftKey ? "reset" : "shuffle"
}
