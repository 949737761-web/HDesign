// Start at /HDesign/. Verifies every AI document and its primary live example.
const root = new URL('/HDesign/', page.url())
const assert = (value, message) => { if (!value) throw new Error(message) }
const response = await page.request.get(new URL('registry/ai-docs.json', root).href)
assert(response.ok(), 'Missing AI documentation manifest')
const catalog = await response.json()
const matrix = Object.entries(catalog).flatMap(([source, docs]) => Object.entries(docs).map(([name, doc]) => ({ source, name, doc })))
assert(matrix.length === 63, 'Expected 21 patterns across three implementations')
const workers = await Promise.all(Array.from({ length: 4 }, () => page.context().newPage()))
const failures = [], results = [], interactions = []
let cursor = 0
try {
  await Promise.all(workers.map(async worker => {
    const errors = []
    worker.on('pageerror', error => errors.push(error.message))
    while (cursor < matrix.length) {
      const { source, name, doc } = matrix[cursor++]
      const before = errors.length
      try {
        await worker.setViewportSize({ width: 1920, height: 1080 })
        const url = new URL(`docs/ai-elements/${source}/${name}/`, root).href
        const result = await worker.goto(url)
        assert(result.ok(), 'No direct static entry')
        await worker.locator('.hd-official-component-doc h1').waitFor()
        assert(await worker.locator('article h1').textContent() === doc.title, 'Wrong document loaded')
        const preview = worker.locator('.hd-component-doc-preview').first()
        await preview.scrollIntoViewIfNeeded()
        const frame = preview.locator('iframe').contentFrame()
        await frame.locator('html[data-example-ready=true]').waitFor({ state: 'attached' })
        assert((await frame.locator('.hd-live-example').textContent()).trim().length > 0, 'Primary example is empty')
        const intro = worker.locator('.hd-official-introduction')
        assert(await intro.locator('p').count() === (doc.introduction?.length ?? 0), 'Introduction paragraphs missing')
        if (doc.introduction?.length) {
          const before = await preview.boundingBox(), middle = await intro.boundingBox(), after = await worker.locator('#installation').boundingBox()
          assert(before.y + before.height <= middle.y + 1 && middle.y + middle.height <= after.y + 1, 'Expected preview, introduction, installation order')
        }
        assert(await preview.locator('.hd-official-frame-space').evaluate(element => getComputedStyle(element).minHeight) === '240px', 'AI canvas has extra minimum height')
        const command = await worker.locator('#installation').textContent()
        assert(command.includes('node scripts/hdesign-ui.mjs source add') && command.includes('--base ' + source), 'Incorrect source installation')
        for (const mode of ['light', 'dark']) {
          await worker.evaluate(value => { localStorage.setItem('hdesign-theme', value); document.documentElement.dataset.theme = value }, mode)
          for (const width of [1920, 615, 390]) {
            await worker.setViewportSize({ width, height: 1080 })
            await worker.evaluate(() => window.scrollTo(0, 0))
            const metrics = await worker.locator('.hd-doc-title-row').evaluate(node => {
              const range = document.createRange(); range.selectNodeContents(node.querySelector('h1'))
              const title = range.getBoundingClientRect(), actions = node.querySelector('.hd-doc-actions').getBoundingClientRect()
              return { overflow: document.documentElement.scrollWidth > innerWidth + 1, overlap: title.right > actions.left && title.top < actions.bottom && title.bottom > actions.top, actionRight: actions.right }
            })
            assert(!metrics.overflow && !metrics.overlap && metrics.actionRight <= width + 1, 'Layout error at ' + mode + '/' + width + ': ' + JSON.stringify(metrics))
            results.push({ source, name, width, mode })
          }
        }
        if (name === 'prompt-input') {
          await preview.scrollIntoViewIfNeeded()
          await frame.getByRole('textbox').fill('文档内预览交互')
          await frame.getByRole('button', { name: /^模型：/ }).click()
          await frame.getByRole('menuitemradio', { name: 'Claude Sonnet 4.5', exact: true }).or(frame.getByRole('menuitem', { name: 'Claude Sonnet 4.5', exact: true })).click()
          await frame.getByRole('button', { name: '模型：Claude Sonnet 4.5', exact: true }).waitFor()
          await frame.getByRole('button', { name: /^推理强度：/ }).click()
          await worker.locator('article h1').click()
          await frame.getByRole('menuitemradio', { name: '高', exact: true }).or(frame.getByRole('menuitem', { name: '高', exact: true })).waitFor({ state: 'hidden' })
          const expand = preview.getByRole('button', { name: '查看代码', exact: true })
          await expand.click()
          await preview.getByRole('button', { name: '隐藏代码', exact: true }).waitFor()
          assert((await preview.locator('.hd-official-code pre').innerText()).includes('PromptInputDemo'), 'Wrong expanded source')
          interactions.push(source + ': 390px embedded menu selection, external dismissal and source expansion')
        }
        assert(errors.length === before, errors.slice(before).join('\n'))
      } catch (error) { failures.push({ source, name, error: String(error) }) }
    }
  }))
} finally { await Promise.all(workers.map(worker => worker.close())) }
assert(!failures.length, JSON.stringify(failures))
await page.setViewportSize({ width: 1920, height: 1080 })
await page.goto(new URL('docs/ai-elements/', root).href)
await page.locator('.hd-ai-pattern-grid > a').first().waitFor()
assert(await page.locator('.hd-ai-pattern-grid > a').count() === 21, 'Missing pattern cards')
await page.screenshot({ path: 'output/playwright/hdesign-ai-elements-1920-1204.png', animations: 'disabled' })
return { result: 'passed', documents: matrix.length, layouts: results.length, interactions, failures }
