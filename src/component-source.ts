export const componentSources = ["base", "aria", "radix"] as const
export type ComponentSource = (typeof componentSources)[number]
export const sourceLabels: Record<ComponentSource, string> = { base: "Base UI", aria: "React Aria", radix: "Radix UI" }
export function componentSourceFromPath(path: string): ComponentSource {
  return componentSources.find(source => path.includes(`/components/${source}/`) || path.includes(`/ai-elements/${source}/`)) ?? "base"
}
