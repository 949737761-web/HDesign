import { defineConfig, type ViteDevServer } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/postcss"
import officialSources from "./registry/official-sources.json"
import fs from "node:fs"
import { fileURLToPath } from "node:url"
import { siteDeployment } from "./scripts/site-deployment"

function officialDocsManifest() {
  const serve = (server: Pick<ViteDevServer, "middlewares">) => {
    server.middlewares.use((request, response, next) => {
      const file = request.url?.split("?")[0] === "/registry/official-docs.json" ? "docs.json" : request.url?.split("?")[0] === "/registry/ai-docs.json" ? "ai-docs.json" : null
      if (!file) return next()
      response.setHeader("Content-Type", "application/json; charset=utf-8")
      response.end(fs.readFileSync(new URL(`./src/official/${file}`, import.meta.url), "utf8"))
    })
  }
  return { name: "hdesign-official-docs-manifest", configureServer: serve, configurePreviewServer: serve }
}

export default defineConfig({
  root: fileURLToPath(new URL(".", import.meta.url)),
  base: process.env.HDESIGN_BASE_PATH || "/",
  plugins: [siteDeployment(), react(), officialDocsManifest()],
  resolve: { dedupe: ["react", "react-dom"] },
  optimizeDeps: {
    include: [...new Set(["react", "react-dom", "react/jsx-runtime", "react-day-picker/locale", "react-day-picker/persian", "chrono-node", "react-textarea-autosize", ...Object.values(officialSources.items).flatMap((item) => item.imports.filter((name) => !name.startsWith(".")))])],
  },
  css: { postcss: { plugins: [tailwindcss()] } },
  build: { rollupOptions: {
    input: { main: "index.html", blockPreview: "block-preview.html", createPreview: "create-preview.html", docExample: "doc-example.html", typesetPreview: "typeset-preview.html" },
    output: { chunkFileNames(chunk) {
      const doc = chunk.facadeModuleId?.replaceAll("\\", "/").match(/\/official\/doc-pages\/([^/]+)\/([^/]+)\/([^/]+)\.json$/)
      return doc ? `assets/docs/${doc[1]}/${doc[2]}/${doc[3]}-[hash].js` : "assets/[name]-[hash].js"
    } },
  } },
  server: {
    watch: {
      ignored: ["**/dist/**", "**/dist-lib/**", "**/output/**", "**/.tmp/**"],
    },
  },
})
