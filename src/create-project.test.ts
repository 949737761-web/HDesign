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
  const command = buildProjectCommand(options, project, "new-project", "full", "npm")
  expect(command).toContain("node ./HDesign/scripts/hdesign-ui.mjs create my-app --template vite --monorepo --pointer --rtl")
  expect(command).toContain("--library aria")
  expect(command).toMatch(/\ncd my-app\npnpm install$/)
  const apply = buildProjectCommand(options, project, "existing-project", "font", "pnpm")
  expect(apply).toContain("node ../HDesign/scripts/hdesign-ui.mjs apply")
  expect(apply).toContain("--only font")
  expect(buildProjectCommand(options, project, "existing-project", "theme", "npm", false)).toContain("npx hdesign-medical-ui apply")
  expect(buildProjectCommand(options, { ...project, template: "laravel" }, "new-project", "full", "npm")).toContain("cd my-app\nnode ../HDesign/scripts/hdesign-ui.mjs init")
})
