export { default as catalog } from "./create-catalog.json"
export const fonts: Record<string, string>
export function normalizeCreateConfig<T extends Record<string, string>>(config: T): T
export function createVariables(config: Record<string, string>, mode?: "light" | "dark"): Record<string, string>
export function createThemeCss(config: Record<string, string>): string
