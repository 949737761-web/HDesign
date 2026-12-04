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
export function buildProjectCommand(options: CreateOptions, project: ProjectOptions, mode: ProjectMode, apply: ApplyMode, manager: PackageManager, local = true) {
  const packageCommand = { pnpm: "pnpm dlx hdesign-medical-ui", npm: "npx hdesign-medical-ui", yarn: "yarn dlx hdesign-medical-ui", bun: "bunx hdesign-medical-ui" }[manager]
  const sourceFromParent = "node ./HDesign/scripts/hdesign-ui.mjs"
  const sourceFromProject = "node ../HDesign/scripts/hdesign-ui.mjs"
  const checkout = "git clone https://github.com/949737761-web/HDesign.git"
  const flags = buildCreateCommand(options).replace(/^npx hdesign-medical-ui init /, "")
  if (mode === "existing-project") {
    return `${local ? sourceFromProject : packageCommand} apply ${flags}${apply === "full" ? "" : ` --only ${apply}`}`
  }
  const install = project.monorepo && project.template !== "laravel" ? "pnpm install" : `${manager} install`
  if (project.template === "laravel") {
    const prefix = local ? sourceFromProject : packageCommand
    return [
      ...(local ? [checkout] : []),
      "laravel new my-app",
      "cd my-app",
      `${prefix} init ${flags}`,
      `${prefix} source add button --base ${createConfig(options).library}`,
      install,
    ].join("\n")
  }
  const normalized = normalizeProjectOptions(project)
  const projectFlags = [
    `--template ${normalized.template}`,
    normalized.monorepo && "--monorepo",
    normalized.pointer && "--pointer",
    normalized.rtl && "--rtl",
  ].filter(Boolean).join(" ")
  return [
    ...(local ? [checkout] : []),
    `${local ? sourceFromParent : packageCommand} create my-app ${projectFlags} ${flags}`,
    "cd my-app",
    install,
  ].join("\n")
}
