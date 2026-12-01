import { describe, expect, it } from "vitest"
import { abcTokens, hdesignTokens } from "./tokens"

describe("HDesign token contract", () => {
  it("keeps the spacing scale on a 2px rhythm", () => {
    expect(Object.values(abcTokens.spacing).every((value) => value % 2 === 0)).toBe(true)
  })

  it("exposes all required typography weights", () => {
    expect(abcTokens.typography.weights).toMatchObject({ thin: 100, light: 300, regular: 400, medium: 500, bold: 700, black: 900 })
  })

  it("keeps medical semantic colors available", () => {
    expect(abcTokens.color.bg).toMatchObject({ info: "#e7f4f5", success: "#e8ffea", warning: "#fff3df", danger: "#ffebe9" })
  })

  it("uses the same HDesign brand color in both token exports", () => {
    expect(hdesignTokens.color.brand.default).toBe("#1c8da0")
    expect(abcTokens.color.action.primary).toBe(hdesignTokens.color.brand.default)
    expect(hdesignTokens.color.brand.foreground).toBe("#ffffff")
    expect(abcTokens.color.text.onBrand).toBe(hdesignTokens.color.brand.foreground)
    expect(hdesignTokens.color.brand.onLight).toBe("#052d33")
  })
})

