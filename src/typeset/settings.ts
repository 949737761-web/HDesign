export const fixtures = [
  { value: "docs", label: "文档" },
  { value: "chat", label: "聊天" },
  { value: "article", label: "文章" },
  { value: "changelog", label: "更新日志" },
  { value: "notes", label: "笔记" },
] as const

export const fonts = {
  noto: { label: "Noto Sans SC", next: "Noto_Sans_SC", package: "@fontsource-variable/noto-sans-sc", family: '"Noto Sans SC Variable", "PingFang SC", "Microsoft YaHei", sans-serif' },
  geist: { label: "Geist", next: "Geist", package: "@fontsource-variable/geist", family: '"Geist Variable", Geist, sans-serif' },
  inter: { label: "Inter", next: "Inter", package: "@fontsource-variable/inter", family: '"Inter Variable", Inter, sans-serif' },
  "geist-mono": { label: "Geist Mono", next: "Geist_Mono", package: "@fontsource-variable/geist-mono", family: '"Geist Mono Variable", ui-monospace, monospace' },
  system: { label: "系统等宽", next: null, package: null, family: "ui-monospace, Consolas, monospace" },
} as const

export const measureWidths = { "60": "28em", "70": "33em", "80": "37em", "90": "42em" }
const bodyFonts = ["noto", "geist", "inter"] as const
const values = {
  measure: ["60", "70", "80", "90"],
  heading: ["inherit", ...bodyFonts],
  body: bodyFonts,
  mono: ["geist-mono", "system"],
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
      : value === "inherit" ? "跟随正文"
      : Object.hasOwn(fonts, value) ? fonts[value as keyof typeof fonts].label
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

export function shuffleSettings(settings: Settings, locks: ReadonlySet<SettingKey>) {
  const result = { ...settings }
  const unlocked = controls.filter((key) => !locks.has(key))
  for (const key of unlocked) {
    const options = values[key]
    Object.assign(result, { [key]: options[Math.floor(Math.random() * options.length)] })
  }
  if (unlocked.length && unlocked.every((key) => result[key] === settings[key])) {
    const key = unlocked[0]
    Object.assign(result, { [key]: values[key].find((value) => value !== settings[key]) })
  }
  return result
}

export const frameworks = ["Next.js", "Vite", "React Router", "Astro", "TanStack Start", "Laravel"] as const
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
      '  subsets: ["latin"],',
      `  variable: "--hd-typeset-${id}",`,
      "})",
      "",
    ].join("\n")),
    `// 在根布局的 <html> 上设置 className`,
    `<html className={[${installed.map((id) => `${id.replaceAll("-", "_")}.variable`).join(", ")}].join(" ")}>`,
  ].join("\n")
  const imports = framework === "Next.js" ? "" : installed.map((id) => `@import "${fonts[id].package}";`).join("\n") + "\n"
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
  const css = [`${imports}@import "./typeset.css";`, fallbacks.length ? `:root {\n${fallbacks.join("\n")}\n}` : "", preset].filter(Boolean).join("\n\n")
  const attribute = framework === "Astro" || framework === "Laravel" ? "class" : "className"
  const content = attribute === "className" ? "{content}" : "<!-- 在此处渲染内容 -->"
  const usage = `<div ${attribute}="typeset typeset-${settings.item}">\n  ${content}\n</div>`
  return { install: installed.map((id) => fonts[id].package).join(" "), nextFontCode, css, usage }
}

export function shortcut(event: KeyboardEvent) {
  if (event.defaultPrevented || event.altKey || event.isComposing || event.repeat) return
  if (event.target instanceof HTMLElement && (event.target.isContentEditable || event.target.closest("input, textarea, select, [role=menu], [role=dialog]"))) return
  const key = event.key.toLowerCase()
  if (event.metaKey || event.ctrlKey) return key === "z" ? (event.shiftKey ? "redo" : "undo") : undefined
  if (key === "d") return "theme"
  if (key === "r") return event.shiftKey ? "reset" : "shuffle"
}
