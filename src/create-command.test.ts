import { describe, expect, it } from "vitest"
import { buildCreateCommand } from "./create-command"

describe("Create install command", () => {
  it("includes every selected theme setting", () => {
    expect(buildCreateCommand({ preset: "b2", style: "Maia", base: "Stone", theme: "Green", chart: "Orange", heading: "Geist", font: "Inter", radius: "紧凑", menu: "紧凑 / 实色", accent: "Muted" })).toBe(
      "npx hdesign-medical-ui init --preset b2 --style maia --base stone --theme green --chart orange --heading geist --font inter --radius compact --menu compact-solid --accent muted",
    )
  })
})
