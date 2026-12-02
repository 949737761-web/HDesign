import { createConfig, createOptionValues, type CreateOptions } from "./create-command"
import { normalizeCreateConfig } from "../registry/create-theme.mjs"
import { projectOptionsFromQuery, projectOptionsQuery } from "./create-project"
import type { ProjectOptions } from "../registry/project-options.mjs"

export type CreateKey = keyof typeof createOptionValues
export type CreateLocks = Partial<Record<CreateKey, boolean>>
export type CreateState = { options: CreateOptions; locks: CreateLocks; project?: ProjectOptions }

export const createPresets: Record<string, CreateOptions> = {
  b0: { preset: "b0", library: "Radix UI", style: "Nova", base: "Neutral", theme: "HDesign", chart: "Neutral", heading: "Noto Sans SC", font: "Noto Sans SC", radius: "默认", menu: "默认 / 实色", accent: "柔和" },
  b1: { preset: "b1", library: "Radix UI", style: "Vega", base: "Mist", theme: "Blue", chart: "Blue", heading: "Noto Sans SC", font: "Noto Sans SC", radius: "大", menu: "默认 / 半透明", accent: "柔和" },
  b2: { preset: "b2", library: "Radix UI", style: "Maia", base: "Stone", theme: "Green", chart: "Green", heading: "Noto Sans SC", font: "Noto Sans SC", radius: "小", menu: "反色 / 实色", accent: "柔和" },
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
    const normalized = normalizeCreateConfig({ [key]: value })[key]
    const label = Object.keys(createOptionValues[key]).find((name) => createOptionValues[key][name] === normalized)
    if (label) options[key] = label
    else if (strict) throw new Error(`预设中的 ${key} 配置不受支持。`)
  }
  options.library ??= "Radix UI"
  const locks: CreateLocks = {}
  for (const key of (params.get("locks") ?? "").split(",")) {
    if (keys.includes(key as CreateKey)) locks[key as CreateKey] = true
  }
  return { options: normalizeCreateOptions(options), locks, ...(["template", "monorepo", "pointer", "rtl"].some(key => params.has(key)) ? { project: projectOptionsFromQuery(query) } : {}) }
}

export function normalizeCreateOptions(options: CreateOptions): CreateOptions {
  const config = createConfig(options)
  const next = { ...options }
  for (const key of keys) next[key] = Object.keys(createOptionValues[key]).find(label => createOptionValues[key][label] === config[key]) ?? options[key]
  return next
}

export function serializeCreateState({ options, locks, project }: CreateState) {
  const params = new URLSearchParams({ preset: options.preset })
  const config = createConfig(options)
  for (const key of keys) params.set(key, config[key])
  const locked = keys.filter((key) => locks[key])
  if (locked.length) params.set("locks", locked.join(","))
  if (project) for (const [key, value] of new URLSearchParams(projectOptionsQuery(project))) params.set(key, value)
  return params.toString()
}

export function randomizeCreateOptions(current: CreateOptions, locks: CreateLocks, random = Math.random): CreateOptions {
  const next = { ...current }
  for (const key of keys) {
    if (locks[key]) continue
    const choices = Object.keys(createOptionValues[key]).filter((option) => option !== current[key])
    if (choices.length) next[key] = choices[Math.floor(random() * choices.length)] ?? current[key]
  }
  // When an emphasized accent is locked, randomize only to solid menus.
  if (locks.accent && current.accent === "强调" && next.menu.includes("半透明")) next.menu = current.menu
  return normalizeCreateOptions(next)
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
