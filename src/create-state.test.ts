import { describe, expect, it } from "vitest"
import { buildCreateCommand } from "./create-command"
import { createPresets, parseCreateQuery, randomizeCreateOptions, readPresetInput, serializeCreateState } from "./create-state"

describe("Create preset state", () => {
  it("restores every selection and lock from a share link", () => {
    const state = { options: { ...createPresets.b2, font: "Geist", theme: "Rose" }, locks: { theme: true, font: true } }
    const restored = readPresetInput(`https://hdesign.example/create?${serializeCreateState(state)}`)
    expect(restored).toEqual(state)
    expect(buildCreateCommand(restored.options)).toContain("--theme rose")
    expect(buildCreateCommand(restored.options)).toContain("--font geist")
  })
  it("keeps locked fields while randomizing other settings", () => {
    const current = createPresets.b0
    const next = randomizeCreateOptions(current, { theme: true, radius: true, heading: true, font: true }, () => 0)
    expect(next.theme).toBe(current.theme)
    expect(next.radius).toBe(current.radius)
    expect(next.heading).toBe(current.heading)
    expect(next.font).toBe(current.font)
    expect(next.style).not.toBe(current.style)
    expect(next.base).not.toBe(current.base)
  })
  it("keeps library selection through shares and locks without confusing base color", () => {
    const options = { ...createPresets.b0, library: "React Aria", base: "Olive" }
    const state = { options, locks: { library: true } }
    expect(parseCreateQuery(serializeCreateState(state), true)).toEqual(state)
    expect(randomizeCreateOptions(options, state.locks, () => 0).library).toBe("React Aria")
    expect(buildCreateCommand(options)).toContain("--library aria")
    expect(buildCreateCommand(options)).toContain("--base olive")
    expect(() => parseCreateQuery("?preset=b0&library=unsupported", true)).toThrow("不受支持")
  })
  it("rejects malformed imported presets and normalizes stale URL values", () => {
    expect(readPresetInput("https://949737761-web.github.io/HDesign/create?preset=b1").options).toEqual(createPresets.b1)
    expect(() => readPresetInput("https://hdesign.example/create?preset=unknown")).toThrow("预设不存在")
    expect(() => readPresetInput("https://hdesign.example/create?preset=b0&theme=unsupported")).toThrow("不受支持")
    expect(() => readPresetInput("javascript:alert(1)")).toThrow()
    expect(parseCreateQuery("?preset=unknown&theme=unsupported").options).toEqual(createPresets.b0)
  })
  it("migrates old links and keeps translucent menus compatible with accent", () => {
    const old = parseCreateQuery("?preset=b0&base=gray&radius=rounded&menu=soft&accent=solid", true)
    expect(old.options).toMatchObject({ base: "Mist", radius: "大", menu: "默认 / 半透明", accent: "柔和" })
    expect(serializeCreateState(old)).toContain("menu=default-translucent")
    expect(serializeCreateState(old)).toContain("accent=subtle")
    const locked = { ...createPresets.b0, accent: "强调" }
    for (const random of [() => 0, () => 0.6, () => 0.99]) {
      const next = randomizeCreateOptions(locked, { accent: true }, random)
      expect(next.accent).toBe("强调")
      expect(next.menu).not.toContain("半透明")
    }
  })
})
