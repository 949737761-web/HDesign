import { describe, expect, it } from "vitest"
import { createVariables } from "../registry/create-theme.mjs"
import { createConfig } from "./create-command"
import { createPresets, parseCreateQuery, serializeCreateState } from "./create-state"

describe("Create shared theme contract", () => {
  it("keeps dark bold menus readable and honors explicit radius", () => {
    const config = createConfig({ ...createPresets.b0, theme: "HDesign", accent: "强调", radius: "无圆角" })
    for (const mode of ["light", "dark"] as const) {
      const values = createVariables(config, mode)
      expect(values.primary).toBe("#1c8da0")
      expect(values.accent).toBe(values.primary)
      expect(values["accent-foreground"]).toBe(values["primary-foreground"])
      expect(values.radius).toBe("0")
    }
  })
  it("round-trips new palettes, style and menu through shared URLs", () => {
    const state = parseCreateQuery("?preset=b0&style=sera&base=olive&theme=violet&chart=amber&radius=large&menu=inverted&accent=bold", true)
    expect(parseCreateQuery(serializeCreateState(state), true)).toEqual(state)
    const values = createVariables(createConfig(state.options), "dark")
    expect(values["chart-1"]).toContain("oklch(")
    expect(values["font-sans"]).toContain("Noto Sans SC")
    expect(Object.values(values).some(value => value === undefined)).toBe(false)
  })
})
