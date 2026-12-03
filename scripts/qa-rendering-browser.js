const origin = new URL(".", page.url()).href.replace(/\/$/, "")
const assert = (value, message) => { if (!value) throw new Error(message) }
await page.setViewportSize({ width: 1920, height: 1080 })
await page.goto(`${origin}/create`)
await page.evaluate(async () => { await document.fonts.load('400 16px Inter'); await document.fonts.load('400 16px Geist') })
const fonts = await page.evaluate(() => [...document.fonts].filter((font) => ['Inter', 'Geist'].includes(font.family)).map((font) => ({ family: font.family, status: font.status })))
assert(fonts.length === 2 && fonts.every((font) => font.status === 'loaded'), 'Preview font assets did not load')
await page.getByRole('button', { name: '切换到深色主题', exact: true }).click()
await page.waitForTimeout(250)
await page.screenshot({ path: 'output/playwright/parity-create-dark-final-1920.png' })
await page.getByRole('button', { name: '切换到浅色主题', exact: true }).click()
await page.waitForTimeout(250)
await page.screenshot({ path: 'output/playwright/parity-create-light-final-1920.png' })
const create = await page.evaluate(() => ({
  panel: document.querySelector('.hd-create-panel').getBoundingClientRect().toJSON(),
  canvas: document.querySelector('.hd-create-canvas-shell').getBoundingClientRect().toJSON(),
}))
const previewFrame = page.frames().find((frame) => frame.url().includes('/create-preview.html'))
await previewFrame.locator('[data-slot="card"]').first().waitFor()
create.cards = await previewFrame.locator('[data-slot="card"]').evaluateAll((elements) => elements.slice(0, 8).map((element) => ({ title: element.querySelector('[data-slot="card-title"]')?.textContent, box: element.getBoundingClientRect().toJSON() })))
assert(create.cards.length === 8, 'Official Create cards were not rendered')
await page.goto(`${origin}/docs/components/base/dialog`)
await page.setViewportSize({ width: 615, height: 603 })
await page.screenshot({ path: 'output/playwright/parity-dialog-top-final-615.png' })
await page.setViewportSize({ width: 1920, height: 1080 })
const copyButton = page.getByRole('button', { name: '复制页面，打开复制选项', exact: true })
const copyMetrics = await copyButton.evaluate((el) => ({ box: el.getBoundingClientRect().toJSON(), content: el.querySelector('.abc-button-content').getBoundingClientRect().toJSON(), color: getComputedStyle(el).color }))
await page.setViewportSize({ width: 615, height: 603 })
await page.goto(`${origin}/blocks/`)
const newButtonOffset = await page.getByRole('button', { name: '新建', exact: true }).evaluate((el) => {
  const box = el.getBoundingClientRect(); const content = el.querySelector('.abc-button-content').getBoundingClientRect()
  return Math.abs(box.y + box.height / 2 - content.y - content.height / 2)
})
assert(newButtonOffset <= 1, 'Header button content is not vertically centered')
await page.goto(`${origin}/block-preview.html?name=chart-pie-donut-text`)
const donut = await page.locator('.recharts-surface text:has(tspan.fill-foreground)').evaluate((el) => {
  const { width, height } = el.ownerSVGElement.viewBox.baseVal
  return { dx: width / 2 - Number(el.getAttribute('x')), dy: height / 2 - Number(el.getAttribute('y')) }
})
assert(Math.abs(donut.dx) < 1 && Math.abs(donut.dy) < 1, 'Donut center label anchor is not centered')
await page.setViewportSize({ width: 390, height: 844 })
await page.goto(`${origin}/create`)
await page.screenshot({ path: 'output/playwright/parity-create-mobile-final-390.png' })
await page.setViewportSize({ width: 1920, height: 1080 })
await page.goto(`${origin}/docs/components`)
await page.screenshot({ path: 'output/playwright/parity-components-final-1920.png' })
return { result: 'passed', fonts, create, copyMetrics, newButtonOffset, donut }
