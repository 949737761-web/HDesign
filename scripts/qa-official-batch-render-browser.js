const origin = 'http://127.0.0.1:5176'
const subset = new URL(page.url()).searchParams.get('scan')
const assert = (value, message) => { if (!value) throw new Error(message) }
await page.setViewportSize({ width: 1920, height: 1080 })
await page.goto(`${origin}/docs/components/base/calendar`)
const catalog = await (await page.request.get(`${origin}/registry/official-docs.json`)).json()
const examples = [...new Map(Object.entries(catalog).flatMap(([source, docs]) => Object.values(docs).flatMap((doc) => doc.examples.map((example) => [`${source}/${example.name}`, { source, ...example }])))).values()].filter((example) => subset !== 'menus' || /(?:menu|command)/.test(example.name))
const workers = await Promise.all(Array.from({ length: subset === 'menus' ? 1 : 4 }, () => page.context().newPage()))
const failures = [], results = []
let cursor = 0
try {
  await Promise.all(workers.map(async (worker) => {
    const errors = []
    worker.on('pageerror', (error) => errors.push(String(error)))
    await worker.setViewportSize({ width: 640, height: 800 })
    while (cursor < examples.length) {
      const example = examples[cursor++]
      const before = errors.length
      try {
        await worker.goto(`${origin}/doc-example.html?source=${example.source}&name=${example.name}&dir=${example.direction}&style=${example.style}&align=${example.align}&block=${example.block}&class=${encodeURIComponent(example.previewClassName)}`)
        await worker.waitForFunction(() => document.documentElement.dataset.exampleReady === 'true', null, { timeout: 20000 })
        const metrics = await worker.locator('.hd-live-example').evaluate((element) => ({ children: element.children.length, scroll: document.documentElement.scrollWidth, viewport: innerWidth }))
        assert(metrics.children > 0, 'Empty example')
        assert(errors.length === before, errors.slice(before).join('; '))
        results.push({ name: `${example.source}/${example.name}`, ...metrics })
      } catch (error) {
        failures.push({ name: `${example.source}/${example.name}`, error: errors.slice(before).join('; ') || String(error) })
      }
    }
  }))
} finally { await Promise.all(workers.map((worker) => worker.close())) }
return { result: failures.length ? 'failed' : 'passed', examples: examples.length, rendered: results.length, failures, overflow: results.filter((item) => item.scroll > item.viewport) }
