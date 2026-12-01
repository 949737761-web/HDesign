import { createOptionValues, type CreateOptions } from "./create-command"

export type CreateKey = keyof typeof createOptionValues
export type CreateLocks = Partial<Record<CreateKey, boolean>>
export type CreateState = { options: CreateOptions; locks: CreateLocks }

export const createPresets: Record<string, CreateOptions> = {
  b0: { preset: "b0", style: "Nova", base: "Neutral", theme: "HDesign", chart: "Neutral", heading: "Noto Sans SC", font: "Noto Sans SC", radius: "默认", menu: "默认 / 实色", accent: "Subtle" },
  b1: { preset: "b1", style: "Vega", base: "Gray", theme: "Blue", chart: "Blue", heading: "Noto Sans SC", font: "Noto Sans SC", radius: "圆润", menu: "默认 / 柔和", accent: "Solid" },
  b2: { preset: "b2", style: "Maia", base: "Stone", theme: "Green", chart: "Green", heading: "Noto Sans SC", font: "Noto Sans SC", radius: "紧凑", menu: "紧凑 / 实色", accent: "Muted" },
}

const keys = Object.keys(createOptionValues) as CreateKey[]

export function parseCreateQuery(query: string, strict = false): CreateState {
  const params = new URLSearchParams(query)
  const requested = params.get("preset") ?? "b0"
  if (strict && !Object.hasOwn(createPresets, requested)) throw new Error("预设不存在，请输入 b0、b1、b2 或 HDesign 分享链接。")
  const options = { ...(createPresets[requested] ?? createPresets.b0) }
  for (const key of keys) {
    const value = params.get(key)
    if (!value) continue
    const label = Object.keys(createOptionValues[key]).find((name) => createOptionValues[key][name] === value)
    if (label) options[key] = label
    else if (strict) throw new Error(`预设中的 ${key} 配置不受支持。`)
  }
  const locks: CreateLocks = {}
  for (const key of (params.get("locks") ?? "").split(",")) {
    if (keys.includes(key as CreateKey)) locks[key as CreateKey] = true
  }
  return { options, locks }
}

export function serializeCreateState({ options, locks }: CreateState) {
  const params = new URLSearchParams({ preset: options.preset })
  for (const key of keys) params.set(key, createOptionValues[key][options[key]])
  const locked = keys.filter((key) => locks[key])
  if (locked.length) params.set("locks", locked.join(","))
  return params.toString()
}

export function randomizeCreateOptions(current: CreateOptions, locks: CreateLocks, random = Math.random): CreateOptions {
  const next = { ...current }
  for (const key of keys) {
    if (locks[key]) continue
    const choices = Object.keys(createOptionValues[key]).filter((option) => option !== current[key])
    if (choices.length) next[key] = choices[Math.floor(random() * choices.length)] ?? current[key]
  }
  return next
}

export function readPresetInput(input: string): CreateState {
  const trimmed = input.trim()
  if (Object.hasOwn(createPresets, trimmed)) return { options: { ...createPresets[trimmed] }, locks: {} }
  try {
    const url = new URL(trimmed)
    if (!["http:", "https:"].includes(url.protocol) || !/^\/(?:[^/]+\/)*create\/?$/.test(url.pathname) || !url.searchParams.has("preset")) throw new Error()
    return parseCreateQuery(url.search, true)
  } catch (error) {
    if (error instanceof Error && error.message.startsWith("预设")) throw error
    throw new Error("请输入 b0、b1、b2，或含有预设参数的 HDesign /create 分享链接。")
  }
}
