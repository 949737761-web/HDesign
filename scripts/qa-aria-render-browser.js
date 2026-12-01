const origin = 'http://127.0.0.1:5174'
const catalog = await (await page.request.get(origin + '/registry/official-docs.json')).json()
const examples = [...new Map(Object.values(catalog.aria).flatMap(doc => doc.examples.map(example => [example.name, example]))).values()]
let cursor = 0
const results = [], failures = []
const workers = await Promise.all(Array.from({length:2}, () => page.context().newPage()))
try {
  await Promise.all(workers.map(async worker => {
    let errors = []
    worker.on('pageerror', error => errors.push(String(error)))
    await worker.setViewportSize({width:640,height:800})
    while (cursor < examples.length) {
      const example = examples[cursor++]
      errors = []
      try {
        await worker.goto(`${origin}/doc-example.html?source=aria&name=${example.name}&dir=${example.direction}&style=${example.style}&align=${example.align}&block=${example.block}&class=${encodeURIComponent(example.previewClassName)}`)
        await worker.waitForFunction(() => document.documentElement.dataset.exampleReady === 'true', null, {timeout:20000})
        const metrics = await worker.locator('.hd-live-example').evaluate(element => ({children:element.children.length,width:innerWidth,scroll:document.documentElement.scrollWidth}))
        if (!metrics.children || metrics.scroll > metrics.width || errors.length) throw new Error(errors.join('; ') || JSON.stringify(metrics))
        results.push(example.name)
      } catch(error) { failures.push({name:example.name,error:String(error)}) }
    }
  }))
} finally { await Promise.all(workers.map(worker => worker.close())) }
return {result:failures.length?'failed':'passed',total:examples.length,rendered:results.length,failures}
