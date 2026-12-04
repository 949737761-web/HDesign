import catalog from "./create-catalog.json" with { type: "json" }
export { catalog }
const chineseSans = '"Noto Sans SC Variable", "Noto Sans SC", "PingFang SC", sans-serif'
export const fonts = { "noto-sans-sc": chineseSans, inter: `Inter, ${chineseSans}`, geist: `Geist, ${chineseSans}` }
const aliases = { base: { gray: "mist" }, radius: { compact: "small", rounded: "large" }, menu: { solid: "default", soft: "default-translucent", "compact-solid": "inverted" }, accent: { solid: "bold", muted: "subtle" } }
export function normalizeCreateConfig(config) {
  const next = { ...config }
  for (const [key, values] of Object.entries(aliases)) next[key] = values[next[key]] ?? next[key]
  if (next.menu?.endsWith("translucent") && next.accent === "bold") next.accent = "subtle"
  return next
}
export function createVariables(config, mode = "light") {
  const options = normalizeCreateConfig(config)
  const find = name => catalog.themes.find(theme => theme.name === (name === "gray" ? "neutral" : name))
  const base = find(options.base) ?? find("neutral")
  const theme = find(options.theme)
  const result = { ...base.cssVars[mode], ...theme?.cssVars[mode] }
  if (options.theme === "hdesign") Object.assign(result, { primary: "#1c8da0", "primary-foreground": "#fff", ring: "#1c8da0", "sidebar-primary": "#1c8da0", "sidebar-primary-foreground": "#fff" })
  const chart = find(options.chart) ?? base
  for (let index = 1; index <= 5; index++) result[`chart-${index}`] = chart.cssVars[mode][`chart-${index}`]
  if (options.accent === "bold") Object.assign(result, { accent: result.primary, "accent-foreground": result["primary-foreground"] })
  result.radius = catalog.radii.find(radius => radius.value === options.radius)?.radius ?? "0.625rem"
  result["font-sans"] = fonts[options.font] ?? fonts["noto-sans-sc"]
  result["font-heading"] = fonts[options.heading] ?? fonts["noto-sans-sc"]
  result.canvas = mode === "dark" ? result.background : result.muted
  return result
}
export function createThemeCss(config) {
  const declarations = mode => Object.entries(createVariables(config, mode)).map(([key, value]) => `  --${key}: ${value};`).join("\n")
  return `:root {\n${declarations("light")}\n}\n.dark {\n${declarations("dark")}\n}\n`
}
