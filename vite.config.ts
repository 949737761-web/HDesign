import { defineConfig, type ViteDevServer } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/postcss"
import officialSources from "./registry/official-sources.json"
import fs from "node:fs"
import { siteDeployment } from "./scripts/site-deployment"

function officialDocsManifest() {
  const serve = (server: Pick<ViteDevServer, "middlewares">) => {
    server.middlewares.use((request, response, next) => {
      if (request.url?.split("?")[0] !== "/registry/official-docs.json") return next()
      response.setHeader("Content-Type", "application/json; charset=utf-8")
      response.end(fs.readFileSync(new URL("./src/official/docs.json", import.meta.url), "utf8"))
    })
  }
  return { name: "hdesign-official-docs-manifest", configureServer: serve, configurePreviewServer: serve }
}

export default defineConfig({
  base: process.env.HDESIGN_BASE_PATH || "/",
  plugins: [siteDeployment(), react(), officialDocsManifest()],
  resolve: { dedupe: ["react", "react-dom"] },
  optimizeDeps: {
    include: [...new Set(["react", "react-dom", "react/jsx-runtime", "react-day-picker/locale", "react-day-picker/persian", "chrono-node", "react-textarea-autosize", ...Object.values(officialSources.items).flatMap((item) => item.imports.filter((name) => !name.startsWith(".")))])],
  },
  css: { postcss: { plugins: [tailwindcss()] } },
  build: { rollupOptions: { input: { main: "index.html", blockPreview: "block-preview.html", createPreview: "create-preview.html", docExample: "doc-example.html", typesetPreview: "typeset-preview.html" } } },
  server: {
    watch: {
      ignored: ["**/dist/**", "**/dist-lib/**", "**/output/**", "**/.tmp/**"],
    },
  },
})
