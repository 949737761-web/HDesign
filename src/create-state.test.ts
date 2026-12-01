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
  it("rejects malformed imported presets and normalizes stale URL values", () => {
    expect(readPresetInput("https://949737761-web.github.io/HDesign/create?preset=b1").options).toEqual(createPresets.b1)
    expect(() => readPresetInput("https://hdesign.example/create?preset=unknown")).toThrow("预设不存在")
    expect(() => readPresetInput("https://hdesign.example/create?preset=b0&theme=unsupported")).toThrow("不受支持")
    expect(() => readPresetInput("javascript:alert(1)")).toThrow()
    expect(parseCreateQuery("?preset=unknown&theme=unsupported").options).toEqual(createPresets.b0)
  })
})
