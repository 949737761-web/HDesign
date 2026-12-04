import fs from "node:fs"
import { fileURLToPath } from "node:url"
import ts from "typescript"
import { normalizePath, type Plugin } from "vite"
import project from "../package.json"
import { fixtures, typesetPreviewPath } from "../src/typeset/settings"
import { staticAppRoutes } from "./site-routes"

const urlModule = normalizePath(fileURLToPath(new URL("../src/site-url.ts", import.meta.url)))
const typesetCss = new URL("../vendor/shadcn-ui/apps/v4/app/(app)/(typeset)/typeset.css", import.meta.url)
const typesetPreviewPaths = fixtures.map(({ value }) => typesetPreviewPath(value))

// Apply deployment paths only to rendered JSX. Raw downloadable component source
// and the complete upstream snapshot must not acquire our website's basename.
export function rebaseJsxUrls(code: string, id: string): string | null {
  const ast = ts.createSourceFile(id, code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
  const edits: [number, number, string][] = []
  function visit(node: ts.Node) {
    if (ts.isJsxAttribute(node) && ["src", "href", "poster"].includes(node.name.getText(ast)) && node.initializer) {
      const value = node.initializer
      if (ts.isStringLiteral(value)) {
        if (value.text.startsWith("/") && !value.text.startsWith("//")) edits.push([value.getStart(ast), value.end, `{__hdesignSiteUrl(${JSON.stringify(value.text)})}`])
      } else if (ts.isJsxExpression(value) && value.expression) {
        edits.push([value.getStart(ast), value.end, `{__hdesignSiteUrl(${value.expression.getText(ast)})}`])
        return
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(ast)
  if (!edits.length) return null
  for (const [start, end, text] of edits.sort((a, b) => b[0] - a[0])) code = code.slice(0, start) + text + code.slice(end)
  return `import { siteUrl as __hdesignSiteUrl } from ${JSON.stringify(urlModule)};\n${code}`
}

export function siteDeployment(): Plugin {
  let base = "/"
  return {
    name: "hdesign-site-deployment",
    enforce: "pre",
    configResolved(config) { base = config.base },
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const [pathname = "", query] = request.url?.split(/\?(.*)/s) ?? []
        if (!pathname.startsWith(base)) return next()
        const path = "/" + pathname.slice(base.length)
        // Rewrite only known preview routes. The browser keeps its original URL.
        if (typesetPreviewPaths.includes(path.replace(/\/?$/, "/"))) {
          request.url = base + "typeset-preview.html" + (query ? `?${query}` : "")
          return next()
        }
        if (path !== "/typeset.css") return next()
        response.setHeader("Content-Type", "text/css; charset=utf-8")
        response.end(fs.readFileSync(typesetCss))
      })
    },
    transform(code, id) {
      if (base === "/" || id.includes("?") || !id.endsWith(".tsx") || !normalizePath(id).includes("/src/")) return null
      return rebaseJsxUrls(code, id)
    },
    transformIndexHtml: {
      order: "pre",
      handler(_html, context) {
        if (!context.filename.endsWith("index.html")) return []
        return [{ tag: "script", injectTo: "head-prepend", children: `(() => { const route = new URLSearchParams(location.search).get("__hdesign_route"); if (route && route.startsWith("/") && !route.startsWith("//")) history.replaceState(null, "", ${JSON.stringify(base.replace(/\/$/, ""))} + route); })();` }]
      },
    },
    generateBundle: {
      order: "post",
      handler(_options, bundle) {
        this.emitFile({ type: "asset", fileName: ".nojekyll", source: "" })
        this.emitFile({ type: "asset", fileName: "typeset.css", source: fs.readFileSync(typesetCss) })
        for (const dependency of Object.keys(project.dependencies).filter((name) => name.startsWith("@fontsource-variable/"))) {
          this.emitFile({
            type: "asset",
            fileName: `fonts/licenses/${dependency.split("/")[1]}.txt`,
            source: fs.readFileSync(new URL(`../node_modules/${dependency}/LICENSE`, import.meta.url)),
          })
        }
        this.emitFile({ type: "asset", fileName: "registry/official-docs.json", source: fs.readFileSync(new URL("../src/official/docs.json", import.meta.url), "utf8") })
        this.emitFile({ type: "asset", fileName: "registry/ai-docs.json", source: fs.readFileSync(new URL("../src/official/ai-docs.json", import.meta.url), "utf8") })
        this.emitFile({ type: "asset", fileName: "404.html", source: `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>HDesign · 正在打开页面</title><script>const base=${JSON.stringify(base)};const path=location.pathname.slice(base.length-1)+location.search+location.hash;if(location.pathname.startsWith(base))location.replace(base+"?__hdesign_route="+encodeURIComponent(path));</script></head><body><p>正在打开 HDesign… <a href="${base}">返回首页</a></p></body></html>` })
        // Serve direct links on static hosts, including GitHub Pages.
        const index = bundle["index.html"]
        if (index?.type === "asset") {
          for (const route of staticAppRoutes) {
            this.emitFile({ type: "asset", fileName: route + "/index.html", source: index.source })
          }
        }
        const preview = bundle["typeset-preview.html"]
        if (preview?.type === "asset") {
          for (const route of typesetPreviewPaths) {
            this.emitFile({ type: "asset", fileName: route.slice(1) + "index.html", source: preview.source })
          }
        }
      },
    },
  }
}
