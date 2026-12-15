// Start at the site root. Optional ?scan=base, ?scan=aria, or ?scan=radix.
const start = new URL(page.url())
const root = new URL(".", start)
const scan = start.searchParams.get("scan")
const response = await page.request.get(new URL("registry/official-docs.json", root).href)
if (!response.ok()) throw new Error("Official component inventory could not be read")
const catalog = await response.json()
const docs = Object.entries(catalog).filter(([source]) => !scan || scan === source)
  .flatMap(([source, entries]) => Object.keys(entries).map(name => ({ source, name })))
if (!docs.length) throw new Error("No component documents selected")
const pages = await Promise.all(Array.from({ length: 4 }, () => page.context().newPage()))
const widths = [390, 615, 1920]
const checked = [], failures = []
let cursor = 0
try {
  await Promise.all(pages.map(async worker => {
    const errors = []
    worker.on("pageerror", error => errors.push(error.message))
    while (cursor < docs.length) {
      const { source, name } = docs[cursor++]
      const label = source + "/" + name
      const from = errors.length
      try {
        await worker.setViewportSize({ width: 390, height: 880 })
        const result = await worker.goto(new URL(`docs/components/${source}/${name}/`, root).href, { waitUntil: "domcontentloaded", timeout: 30000 })
        if (!result?.ok()) throw new Error("HTTP " + result?.status())
        const doc = worker.locator(".hd-official-component-doc")
        await doc.getByRole("heading", { level: 1 }).waitFor({ timeout: 15000 })
        const frame = doc.locator("iframe").first()
        await frame.scrollIntoViewIfNeeded()
        await frame.contentFrame().locator("html[data-example-ready=true]").waitFor({ state: "attached", timeout: 20000 })
        await worker.evaluate(() => document.fonts.ready)
        for (const width of widths) {
          await worker.setViewportSize({ width, height: 880 })
          const metrics = await doc.evaluate(node => {
            const article = node.querySelector("article")
            const text = document.createRange()
            text.selectNodeContents(node.querySelector("h1"))
            const title = text.getBoundingClientRect()
            const actions = node.querySelector(".hd-doc-actions").getBoundingClientRect()
            return {
              overflow: document.documentElement.scrollWidth - innerWidth,
              right: Math.ceil(Math.max(title.right, actions.right) - article.getBoundingClientRect().right),
              overlap: Math.min(title.bottom, actions.bottom) - Math.max(title.top, actions.top) > 1 &&
                Math.min(title.right, actions.right) - Math.max(title.left, actions.left) > 1,
            }
          })
          if (metrics.overflow > 1 || metrics.right > 1 || metrics.overlap) throw new Error(`${width}px: ${JSON.stringify(metrics)}`)
          checked.push([label, width])
        }
        if (errors.length > from) throw new Error(errors.slice(from).join("; "))
      } catch (error) {
        failures.push({ label, error: String(error) })
      }
    }
  }))
} finally {
  await Promise.all(pages.map(worker => worker.close()))
}
return { result: failures.length ? 'failed' : 'passed', documents: docs.length, layouts: checked.length, failures }
