import { expect, it } from "vitest"
import { createPresets, parseCreateQuery, serializeCreateState } from "./create-state"
import { buildProjectCommand, projectOptionsFromQuery } from "./create-project"
it("shares project choices and normalizes the Laravel monorepo constraint", () => {
  const project = { template: "vite", monorepo: true, pointer: true, rtl: true }
  const state = { options: createPresets.b0, locks: {}, project }
  expect(parseCreateQuery(serializeCreateState(state))).toEqual(state)
  expect(projectOptionsFromQuery("?template=laravel&monorepo=true").monorepo).toBe(false)
})
it("generates distinct create, apply and local commands with every selected option", () => {
  const options = { ...createPresets.b0, library: "React Aria" }
  const project = { template: "vite", monorepo: true, pointer: true, rtl: true }
  expect(buildProjectCommand(options, project, "new-project", "full", "npm")).toContain("create my-app --template vite --monorepo --pointer --rtl")
  expect(buildProjectCommand(options, project, "new-project", "full", "npm")).toContain("--library aria")
  const apply = buildProjectCommand(options, project, "existing-project", "font", "pnpm")
  expect(apply).toContain("pnpm dlx hdesign-medical-ui apply")
  expect(apply).toContain("--only font")
  expect(buildProjectCommand(options, project, "existing-project", "theme", "npm", true)).toContain('node "<HDesign 源码目录>/scripts/hdesign-ui.mjs" apply')
})
