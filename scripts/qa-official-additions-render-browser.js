const origin = 'http://127.0.0.1:5174'
const catalog = await (await page.request.get(origin + '/registry/official-docs.json')).json()
const examples = [...new Map(Object.entries(catalog).flatMap(([source, docs]) => ['code-block','trace'].flatMap(name => docs[name].examples.map(example => [`${source}/${example.name}`, { source, ...example }])))).values()]
const failures = [], results = []
await page.setViewportSize({ width: 640, height: 800 })
let errors = []
page.on('pageerror', error => errors.push(String(error)))
for (const example of examples) {
  errors = []
  try {
    await page.goto(`${origin}/doc-example.html?source=${example.source}&name=${example.name}&dir=${example.direction}&style=${example.style}&align=${example.align}&block=${example.block}&class=${encodeURIComponent(example.previewClassName)}`)
    await page.waitForFunction(() => document.documentElement.dataset.exampleReady === 'true', null, { timeout: 20000 })
    const metrics = await page.locator('.hd-live-example').evaluate(element => ({ children: element.children.length, scroll: document.documentElement.scrollWidth, viewport: innerWidth }))
    if (errors.length || !metrics.children || metrics.scroll > metrics.viewport) throw new Error(errors.join('; ') || JSON.stringify(metrics))
    results.push(`${example.source}/${example.name}`)
  } catch (error) { failures.push({ name: `${example.source}/${example.name}`, error: String(error) }) }
}
return { result: failures.length ? 'failed' : 'passed', total: examples.length, rendered: results.length, failures }
