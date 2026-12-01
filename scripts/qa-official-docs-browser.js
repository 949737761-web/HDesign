const origin = 'http://127.0.0.1:5174'
const assert = (value, message) => { if (!value) throw new Error(message) }
const errors = []
await Promise.all(page.context().pages().filter((item) => item !== page && item.url().includes('/doc-example.html')).map((item) => item.close()))
page.on('pageerror', (error) => errors.push(String(error)))
await page.setViewportSize({ width: 1920, height: 1080 })
await page.goto(`${origin}/docs/components/base/dialog`)
const first = page.locator('.hd-official-example-frame').first()
const frame = first.contentFrame()
await frame.getByRole('button', { name: '打开对话框', exact: true }).click()
await first.waitFor({ state: 'visible' })
await page.waitForFunction(() => document.querySelector('iframe').classList.contains('is-expanded'))
await page.frames().find((item) => item.url().includes('name=dialog-demo')).waitForFunction(() => document.documentElement.dataset.expanded === 'true')
const modal = frame.getByRole('dialog')
await modal.waitFor()
const bounds = await modal.boundingBox()
assert(bounds.width >= 320 && bounds.width <= 450, 'Dialog width differs from the source')
assert(Math.abs(bounds.y + bounds.height / 2 - 540) < 3, `Dialog did not center in the viewport: ${JSON.stringify(bounds)}`)
await frame.getByRole('textbox', { name: '姓名', exact: true }).fill('测试用户')
await page.waitForTimeout(200)
await page.screenshot({ path: 'output/playwright/official-dialog-open-1920-1123.png' })
await page.keyboard.press('Escape')
await page.waitForFunction(() => !document.querySelector('iframe').classList.contains('is-expanded'))
await page.frames().find((item) => item.url().includes('name=dialog-demo')).waitForFunction(() => document.activeElement?.textContent?.trim() === '打开对话框')
await frame.getByRole('button', { name: '打开对话框', exact: true }).evaluate((element) => { if (element !== document.activeElement) throw new Error('Dialog failed to restore focus') })
await page.getByRole('tab', { name: 'Radix UI', exact: true }).click()
await page.waitForURL('**/radix/dialog')
const radix = page.locator('.hd-official-example-frame').first().contentFrame()
await radix.getByRole('button', { name: '打开对话框', exact: true }).click()
await radix.getByRole('dialog').waitFor()
await page.keyboard.press('Escape')
await page.waitForFunction(() => !document.querySelector('iframe').classList.contains('is-expanded'))
await page.getByRole('tab', { name: 'Base UI', exact: true }).click()
await page.waitForURL('**/base/dialog')
await page.getByRole('button', { name: '查看代码', exact: true }).first().click()
assert(await page.locator('.hd-official-source-preview').first().evaluate((element) => element.classList.contains('is-expanded')), 'Source did not expand')
await page.context().grantPermissions(['clipboard-read', 'clipboard-write'], { origin })
await page.getByRole('button', { name: '复制预览示例源码', exact: true }).click()
assert((await page.evaluate(() => navigator.clipboard.readText())).includes('render={<Button'), 'Copied Base UI code does not match preview')
const layouts = []
for (const width of [1920, 1280, 615, 390]) {
  await page.setViewportSize({ width, height: 1080 })
  for (const component of ['button', 'input', 'dialog', 'alert-dialog', 'select', 'tabs']) {
    await page.goto(`${origin}/docs/components/base/${component}`)
    await page.locator('.hd-official-example-frame').first().contentFrame().locator('.hd-live-example').waitFor()
    const metrics = await page.evaluate(() => ({ viewport: innerWidth, scroll: document.documentElement.scrollWidth, iframe: document.querySelector('iframe').getBoundingClientRect().toJSON() }))
    assert(metrics.scroll <= width, `Page horizontal overflow: ${component} ${width}`)
    assert(metrics.iframe.width > width / 4, `Collapsed example: ${component} ${width}`)
    layouts.push({ component, ...metrics })
  }
}
await page.goto(`${origin}/docs/components/base/dialog`)
const mobile = page.locator('.hd-official-example-frame').first()
await mobile.contentFrame().getByRole('button', { name: '打开对话框', exact: true }).click()
await page.waitForFunction(() => document.querySelector('iframe').classList.contains('is-expanded'))
await page.frames().find((item) => item.url().includes('name=dialog-demo')).waitForFunction(() => document.documentElement.dataset.expanded === 'true')
await page.waitForTimeout(200)
await page.screenshot({ path: 'output/playwright/official-dialog-open-390-1123.png' })
const mobileModal = await mobile.contentFrame().getByRole('dialog').boundingBox()
assert(mobileModal.x >= 0 && mobileModal.x + mobileModal.width <= 390, 'Mobile dialog overflow')
await page.keyboard.press('Escape')
await page.waitForFunction(() => !document.querySelector('iframe').classList.contains('is-expanded'))
await page.screenshot({ path: 'output/playwright/official-dialog-doc-390-1123.png' })
await page.setViewportSize({ width: 1920, height: 1080 })
await page.goto(`${origin}/docs/components/base/button`)
await page.locator('.hd-official-example-frame').first().contentFrame().getByRole('button', { name: '按钮', exact: true }).waitFor()
await page.screenshot({ path: 'output/playwright/official-button-doc-1920-1123.png' })
const manifest = await (await page.request.get(`${origin}/registry/official-sources.json`)).json()
const examples = manifest.files.filter((file) => file.includes('/examples/'))
const workers = await Promise.all(Array.from({ length: 4 }, () => page.context().newPage()))
const renderResults = []
let cursor = 0
try { await Promise.all(workers.map(async (worker) => {
  const exceptions = []
  worker.on('pageerror', (error) => exceptions.push(String(error)))
  while (cursor < examples.length) {
    const file = examples[cursor++]
    const [source, , filename] = file.split('/')
    const before = exceptions.length
    await worker.goto(`${origin}/doc-example.html?source=${source}&name=${filename.replace('.tsx', '')}`)
    try {
      await worker.locator('.hd-live-example').waitFor({ timeout: 10000 })
      await worker.waitForFunction(() => document.documentElement.dataset.exampleReady === 'true', null, { timeout: 30000 })
    } catch (error) { throw new Error(`${file}: ${exceptions.slice(before).join('; ') || String(error)}`) }
    const result = await worker.locator('.hd-live-example').evaluate((element) => ({ children: element.children.length, scroll: document.documentElement.scrollWidth, viewport: innerWidth }))
    assert(result.children > 0, `Empty official example: ${file}`)
    assert(exceptions.length === before, `${file}: ${exceptions.slice(before).join('; ')}`)
    renderResults.push({ file, ...result })
  }
})) } finally { await Promise.all(workers.map((worker) => worker.close())) }
assert(errors.length === 0, errors.join('; '))
return { result: 'passed', layouts: layouts.length, sourceExamples: renderResults.length, modal: bounds, mobileModal, errors }
