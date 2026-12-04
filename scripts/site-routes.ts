import blocks from "../src/blocks/catalog.json"
import charts from "../src/charts/catalog.json"
import docs from "../src/official/docs.json"
import aiDocs from "../src/official/ai-docs.json"
import { componentSources } from "../src/component-source"

const extensionDocs = [
  "form", "icon", "search", "search-field", "sonner", "charge-item-row",
  "charge-items-card", "charge-project-list", "charge-detail-panel",
  "cashier-patient-editor", "cashier-benefits-panel", "patient-summary",
  "recommendation-drawer", "cashier-workspace",
]

const componentNames = new Set([
  ...Object.values(docs).flatMap(source => Object.keys(source)),
  ...extensionDocs,
])

export const staticAppRoutes = [
  "create", "typeset", "medical", "directory",
  "blocks", ...[...new Set(blocks.map(block => block.category))].map(category => `blocks/${category}`),
  "charts", ...Object.keys(charts).map(category => `charts/${category}`),
  "docs", "docs/components", "docs/installation", "docs/directory", "docs/typeset", "docs/llms-txt",
  ...["next", "vite", "tanstack", "laravel", "react-router", "astro", "manual"]
    .map(framework => `docs/installation/${framework}`),
  ...["components-json", "package-imports", "theming", "dark-mode", "cli", "monorepo", "skills", "javascript", "figma", "legacy", "changelog", "registry"]
    .map(topic => `docs/${topic}`),
  ...["next", "vite", "astro", "remix", "tanstack-start", "react-router"].map(framework => `docs/dark-mode/${framework}`),
  ...["getting-started", "github", "registry-index", "health", "examples", "namespace", "authentication", "dynamic-search", "mcp", "open-in-v0", "api-reference", "registry-json", "registry-item-json"]
    .map(topic => `docs/registry/${topic}`),
  "docs/helpers/ai-sdk", "docs/helpers/tanstack-ai", "docs/forms/react-hook-form",
  "docs/forms/tanstack-form", "docs/forms/formisch", "docs/utils/scroll-fade",
  "docs/utils/shimmer",
  "docs/ai-elements",
  ...Object.keys(aiDocs.base).flatMap(name => [`docs/ai-elements/${name}`, ...componentSources.map(source => `docs/ai-elements/${source}/${name}`)]),
  ...[...componentNames].flatMap(name => [
    `docs/components/${name}`,
    ...componentSources.map(source => `docs/components/${source}/${name}`),
  ]),
]
