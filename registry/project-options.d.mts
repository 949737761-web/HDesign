export type ProjectOptions = { template: string; monorepo: boolean; pointer: boolean; rtl: boolean }
export const projectTemplates: Array<{ value: string; title: string; directory: string | null }>
export function normalizeProjectOptions(value?: Partial<ProjectOptions>): ProjectOptions
export function projectBehaviorCss(options: Partial<ProjectOptions>): string
