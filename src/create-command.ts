import { catalog, normalizeCreateConfig } from "../registry/create-theme.mjs"

export type CreateOptions = {
  preset: string
  library: string
  style: string
  base: string
  theme: string
  chart: string
  heading: string
  font: string
  radius: string
  menu: string
  accent: string
}

export const createOptionValues: Record<Exclude<keyof CreateOptions, "preset">, Record<string, string>> = {
  library: { "Base UI": "base", "React Aria": "aria", "Radix UI": "radix" },
  style: Object.fromEntries(catalog.styles.map(item => [item.title, item.name])),
  base: Object.fromEntries(catalog.themes.filter(item => catalog.baseColors.includes(item.name)).map(item => [item.title, item.name])),
  theme: { HDesign: "hdesign", ...Object.fromEntries(catalog.themes.map(item => [item.title, item.name])) },
  chart: Object.fromEntries(catalog.themes.map(item => [item.title, item.name])),
  heading: { "Noto Sans SC": "noto-sans-sc", Inter: "inter", Geist: "geist" },
  font: { "Noto Sans SC": "noto-sans-sc", Inter: "inter", Geist: "geist" },
  radius: Object.fromEntries(catalog.radii.map(item => [item.title, item.value])),
  menu: Object.fromEntries(catalog.menus.map(item => [item.title, item.value])),
  accent: Object.fromEntries(catalog.accents.map(item => [item.title, item.value])),
}

export function createConfig(options: CreateOptions): Record<keyof CreateOptions, string> {
  const legacy: Record<string, Record<string, string>> = { base: { Gray: "gray" }, radius: { "紧凑": "compact", "圆润": "rounded" }, menu: { "默认 / 柔和": "soft", "紧凑 / 实色": "compact-solid" }, accent: { Subtle: "subtle", Solid: "solid", Muted: "muted" } }
  return normalizeCreateConfig(Object.fromEntries([["preset", options.preset], ...Object.entries(createOptionValues).map(([key, values]) => [key, values[options[key as keyof CreateOptions] ?? (key === "library" ? "Radix UI" : "")] ?? legacy[key]?.[options[key as keyof CreateOptions] ?? ""] ?? Object.values(values)[0]])]) as Record<keyof CreateOptions, string>)
}

export function buildCreateCommand(options: CreateOptions) {
  const config = createConfig(options)
  const flags = (Object.keys(createOptionValues) as Array<keyof typeof createOptionValues>)
    .map((key) => `--${key} ${config[key]}`)
  return `npx hdesign-medical-ui init --preset ${options.preset} ${flags.join(" ")}`
}
