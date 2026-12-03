// Run with run-browser-qa.mjs in a session started on the target HDesign site.
const base = new URL(page.url())
base.pathname = base.pathname.startsWith('/HDesign/') ? '/HDesign' : ''
const origin = base.origin + base.pathname.replace(/\/$/, '')
const assert = (condition, message) => { if (!condition) throw new Error(message) }
const errors = []
page.on('pageerror', error => errors.push(String(error)))
page.on('console', message => {
  if (message.type() === 'error') errors.push(message.text())
})
page.on('response', response => {
  if (response.status() >= 400) errors.push(response.status() + ' ' + response.url())
})
const groups = { area: 10, bar: 10, line: 10, pie: 11, radar: 14, radial: 6, tooltip: 9 }
const open = async (category) => {
  const response = await page.goto(origin + '/charts/' + category, { waitUntil: 'domcontentloaded' })
  assert(response?.ok(), category + ' route HTTP ' + response?.status())
  await page.locator('.hd-chart-frame').first().waitFor()
}
const frameFor = name => page.locator('#' + name + ' .hd-chart-frame').contentFrame()
const svg = name => frameFor(name).locator('svg.recharts-surface').first()
const series = '.recharts-area-area, .recharts-line-curve, .recharts-bar-rectangle path, .recharts-pie-sector path, .recharts-radar-polygon, path.recharts-radial-bar-sector'
const assertFits = async (locator, label) => {
  assert(await locator.evaluate(el => el.ownerDocument.documentElement.scrollWidth <= el.ownerDocument.defaultView.innerWidth + 1), label + ' overflows horizontally')
}
await page.setViewportSize({ width: 1920, height: 1080 })
await open('area')
if (await page.getByRole('button', { name: '切换到浅色主题' }).count()) {
  await page.getByRole('button', { name: '切换到浅色主题' }).click()
}
let renders = 0
for (const [category, count] of Object.entries(groups)) {
  await open(category)
  const frames = page.locator('.hd-chart-frame')
  assert(await frames.count() === count, category + ' card count differs')
  for (const frame of await frames.all()) {
    await frame.scrollIntoViewIfNeeded()
    const name = await frame.getAttribute('title')
    const graphic = frame.contentFrame().locator(series).first()
    await graphic.waitFor({ state: 'attached' })
    const { width, height } = await svg(name).boundingBox()
    assert(width > 100 && height > 100, name + ' chart has no usable plotting area')
    await assertFits(graphic, name)
    renders++
  }
}
await open('area')
const first = page.locator('.hd-chart-frame').first()
const box = await first.boundingBox()
const toolbar = await page.locator('.hd-chart-toolbar').first().boundingBox()
const regular = await page.locator('.hd-chart-frame').nth(1).boundingBox()
const firstChart = frameFor('chart-area-interactive')
const chart = firstChart.locator('[data-slot="card"]')
await chart.waitFor()
assert(box.width === 1472 && box.height === 460 && box.x === 224, 'Desktop full-width frame differs')
assert(toolbar.height === 44 && regular.width === 464, 'Desktop toolbar or three-column width differs')
assert(await chart.evaluate(el => getComputedStyle(el).borderRadius) === '14px', 'Card corner radius differs')
await page.waitForTimeout(1200)
await page.screenshot({ path: 'output/playwright/hdesign-charts-area-1920-1203.png' })
const chartPath = firstChart.locator('.recharts-area-area').first()
const beforeRange = await chartPath.getAttribute('d')
await firstChart.getByRole('combobox', { name: '选择时间范围' }).click()
await firstChart.getByRole('option', { name: '最近 7 天', exact: true }).click()
await firstChart.getByText('展示最近 7 天的访客总数').waitFor()
await page.waitForTimeout(1300)
assert(await chartPath.getAttribute('d') !== beforeRange, 'Time selection leaves chart data unchanged')
const area = await chartPath.boundingBox()
await page.mouse.move(area.x + area.width / 2, area.y + Math.min(area.height / 2, 40))
await firstChart.locator('.recharts-tooltip-wrapper').waitFor()
await firstChart.locator('.recharts-tooltip-wrapper').getByText('桌面端', { exact: true }).waitFor()
const openCode = page.getByRole('button', { name: '查看源码', exact: true }).first()
await openCode.click()
const drawer = page.getByRole('dialog')
await drawer.locator('.shiki').waitFor()
const panel = await drawer.boundingBox()
assert(Math.abs(panel.width - 700) < 1, 'Desktop code panel width differs')
const code = drawer.locator('pre')
assert((await code.innerText()).includes('export function ChartAreaInteractive'), 'Incorrect source in drawer')
await page.context().grantPermissions(['clipboard-read', 'clipboard-write'])
await drawer.getByRole('button', { name: '复制当前源码' }).click()
await drawer.getByRole('status').getByText('已复制源码').waitFor()
assert((await page.evaluate(() => navigator.clipboard.readText())).includes('ChartAreaInteractive'), 'Copied source differs')
await page.screenshot({ path: 'output/playwright/hdesign-charts-code-1920-1203.png' })
await page.keyboard.press('Escape')
await drawer.waitFor({ state: 'hidden' })
assert(await openCode.evaluate(el => el === document.activeElement), 'Code panel did not restore focus')
await page.locator('#charts').getByRole('link', { name: '柱状图' }).click()
await page.waitForURL('**/charts/bar#charts')
const bar = frameFor('chart-bar-interactive')
const mobileSeries = bar.getByRole('button', { name: /移动端/ })
await mobileSeries.click()
assert(await mobileSeries.getAttribute('data-active') === 'true', 'Bar series did not switch')
await page.goBack()
await page.waitForURL(/\/charts\/area\/?$/)
await page.getByRole('button', { name: '切换到深色主题' }).click()
await firstChart.locator('html[data-theme="dark"]').waitFor({ state: 'attached' })
await svg('chart-area-interactive').waitFor()
await page.waitForTimeout(1200)
await page.screenshot({ path: 'output/playwright/hdesign-charts-dark-1920-1203.png' })
let layoutChecks = 0
for (const width of [768, 390]) {
  await page.setViewportSize({ width, height: 1080 })
  for (const category of Object.keys(groups)) {
    await open(category)
    await assertFits(page.locator('main.hd-charts-page'), category + ' page at ' + width)
    const heading = page.locator('.hd-chart-frame').first().contentFrame().locator('[data-slot="card"]')
    await heading.waitFor()
    await assertFits(heading, category + ' chart at ' + width)
    layoutChecks++
  }
}
await open('area')
await firstChart.getByRole('combobox', { name: '选择时间范围' }).click()
await firstChart.getByRole('option', { name: '最近 30 天', exact: true }).click()
await openCode.click()
await drawer.locator('.shiki').waitFor()
assert(Math.abs((await drawer.boundingBox()).height - 864) < 2, 'Mobile code drawer is not 80% tall')
assert(await drawer.locator('iframe').count() === 0, 'Mobile drawer preview is occupying source space')
await page.keyboard.press('Escape')
await drawer.waitFor({ state: 'hidden' })
await page.evaluate(() => window.scrollTo(0, 0))
await page.screenshot({ path: 'output/playwright/hdesign-charts-mobile-390-1203.png' })
assert(!errors.length, errors.join('\n'))
return { renders, layoutChecks, geometry: { box, toolbar, regular }, interactions: ['time filter', 'tooltip', 'source highlight', 'clipboard', 'focus restoration', 'category/history', 'bar series', 'theme sync', 'mobile code drawer'], errors }
