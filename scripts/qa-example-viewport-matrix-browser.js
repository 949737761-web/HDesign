// Open the homepage of a deployed build. Optional scan=base|radix|aria, example=<name[,name]>.
const start = new URL(page.url())
const root = new URL(".", start)
const sourceFilter = start.searchParams.get("scan")
const nameFilter = start.searchParams.get("example")
const selectedNames = nameFilter ? new Set(nameFilter.split(',')) : null
const catalogFile = start.searchParams.get("catalog") === "ai" ? "ai-docs.json" : "official-docs.json"
const catalog = await (await page.request.get(new URL("registry/" + catalogFile, root).href)).json()
const matrix = [...new Map(Object.entries(catalog).filter(([source]) => !sourceFilter || source === sourceFilter)
  .flatMap(([source, docs]) => Object.values(docs).flatMap(doc =>
    doc.examples.map(example => [source + "/" + example.name, { ...example, source }])))).values()]
  .filter(example => !selectedNames || selectedNames.has(example.name))
if (!matrix.length) throw new Error("No examples in scope")
const workers = await Promise.all(Array.from({ length: 5 }, () => page.context().newPage()))
const runtime = [], geometry = []
let count = 0, cursor = 0
try {
  await Promise.all(workers.map(async worker => {
    await worker.setViewportSize({ width: 390, height: 880 })
    const pageErrors = []
    worker.on("pageerror", error => pageErrors.push(error.message))
    while (cursor < matrix.length) {
      const example = matrix[cursor++]
      const label = example.source + "/" + example.name
      const before = pageErrors.length
      try {
        const url = new URL("doc-example.html", root)
        url.search = new URLSearchParams({ source: example.source, name: example.name,
          dir: example.direction, style: example.style, align: example.align,
          block: String(example.block), class: example.previewClassName, minHeight: catalogFile === "ai-docs.json" ? "240" : "288" }).toString()
        const response = await worker.goto(url.href, { waitUntil: "domcontentloaded", timeout: 20000 })
        if (!response?.ok()) throw new Error("Example HTTP " + response?.status())
        const live = worker.locator(".hd-live-example")
        await worker.locator("html[data-example-ready=true]").waitFor({ state: "attached", timeout: 15000 })
        for (const dark of [false, true]) {
          const metrics = await live.evaluate((element, dark) => {
            document.documentElement.classList.toggle("dark", dark)
            const width = document.documentElement.clientWidth
            const clipped = [...element.children].filter(node => {
              const rect = node.getBoundingClientRect()
              return rect.width > 1 && (rect.left < -1 || rect.right > width + 1)
            }).length
            return { clipped, children: element.childElementCount, scroll: document.documentElement.scrollWidth, width }
          }, dark)
          if (!metrics.children) throw new Error("No rendered example")
          if (metrics.clipped || metrics.scroll > metrics.width + 1) geometry.push({ label, dark, ...metrics })
          count++
        }
        if (pageErrors.length > before) throw new Error(pageErrors.slice(before).join("; "))
      } catch (error) {
        runtime.push({ label, error: String(error) })
      }
    }
  }))
} finally {
  await Promise.all(workers.map(worker => worker.close()))
}
return { result: runtime.length || geometry.length ? 'failed' : 'passed', examples: matrix.length, checks: count, runtime, geometry }
