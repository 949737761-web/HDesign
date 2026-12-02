export const projectTemplates = [
  { value: "next", title: "Next.js", directory: "next-app" },
  { value: "vite", title: "Vite", directory: "vite-app" },
  { value: "start", title: "TanStack Start", directory: "start-app" },
  { value: "laravel", title: "Laravel", directory: null },
  { value: "react-router", title: "React Router", directory: "react-router-app" },
  { value: "astro", title: "Astro", directory: "astro-app" },
]
export function normalizeProjectOptions(value = {}) {
  const template = projectTemplates.some(item => item.value === value.template) ? value.template : "next"
  return { template, monorepo: template !== "laravel" && value.monorepo === true, pointer: value.pointer === true, rtl: value.rtl === true }
}
export function projectBehaviorCss(options) {
  return `\n@layer base { button:not(:disabled), [role="button"]:not([aria-disabled="true"]) { cursor: ${options.pointer ? 'pointer' : 'auto'}; } }\n`
}
