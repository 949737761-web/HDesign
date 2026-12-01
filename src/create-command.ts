export type CreateOptions = {
  preset: string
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
  style: { Nova: "nova", Vega: "vega", Maia: "maia" },
  base: { Neutral: "neutral", Stone: "stone", Gray: "gray", Zinc: "zinc" },
  theme: { HDesign: "hdesign", Neutral: "neutral", Blue: "blue", Green: "green", Rose: "rose" },
  chart: { Neutral: "neutral", Blue: "blue", Green: "green", Orange: "orange" },
  heading: { "Noto Sans SC": "noto-sans-sc", Inter: "inter", Geist: "geist" },
  font: { "Noto Sans SC": "noto-sans-sc", Inter: "inter", Geist: "geist" },
  radius: { "默认": "default", "紧凑": "compact", "圆润": "rounded" },
  menu: { "默认 / 实色": "solid", "默认 / 柔和": "soft", "紧凑 / 实色": "compact-solid" },
  accent: { Subtle: "subtle", Solid: "solid", Muted: "muted" },
}

export function buildCreateCommand(options: CreateOptions) {
  const flags = (Object.keys(createOptionValues) as Array<keyof typeof createOptionValues>)
    .map((key) => `--${key} ${createOptionValues[key][options[key]] ?? Object.values(createOptionValues[key])[0]}`)
  return `npx hdesign-medical-ui init --preset ${options.preset} ${flags.join(" ")}`
}
