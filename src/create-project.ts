import { createConfig, buildCreateCommand, type CreateOptions } from "./create-command"
import { normalizeProjectOptions, type ProjectOptions } from "../registry/project-options.mjs"

export type ProjectMode = "new-project" | "existing-project" | "theme"
export type ApplyMode = "full" | "theme" | "font"
export type PackageManager = "pnpm" | "npm" | "yarn" | "bun"
export const packageManagers: PackageManager[] = ["pnpm", "npm", "yarn", "bun"]
export function projectOptionsFromQuery(query: string): ProjectOptions {
  const params = new URLSearchParams(query)
  return normalizeProjectOptions({ template: params.get("template") ?? undefined, monorepo: params.get("monorepo") === "true", pointer: params.get("pointer") === "true", rtl: params.get("rtl") === "true" })
}
export function projectOptionsQuery(options: ProjectOptions) {
  return new URLSearchParams({ template: options.template, monorepo: String(options.monorepo), pointer: String(options.pointer), rtl: String(options.rtl) }).toString()
}
export function buildProjectCommand(options: CreateOptions, project: ProjectOptions, mode: ProjectMode, apply: ApplyMode, manager: PackageManager, local = false) {
  const prefix = local ? 'node "<HDesign 源码目录>/scripts/hdesign-ui.mjs"' : { pnpm: "pnpm dlx hdesign-medical-ui", npm: "npx hdesign-medical-ui", yarn: "yarn dlx hdesign-medical-ui", bun: "bunx hdesign-medical-ui" }[manager]
  const flags = buildCreateCommand(options).replace(/^npx hdesign-medical-ui init /, "")
  if (mode === "existing-project") return `${prefix} apply ${flags}${apply === "full" ? "" : ` --only ${apply}`}`
  if (project.template === "laravel") return `laravel new my-app\ncd my-app\n${prefix} init ${flags}\n${prefix} source add button --base ${createConfig(options).library}\n${manager === "yarn" ? "yarn" : `${manager} install`}`
  const normalized = normalizeProjectOptions(project)
  return `${prefix} create my-app --template ${normalized.template}${normalized.monorepo ? " --monorepo" : ""}${normalized.pointer ? " --pointer" : ""}${normalized.rtl ? " --rtl" : ""} ${flags}`
}
