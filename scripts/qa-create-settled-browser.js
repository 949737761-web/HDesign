await page.setViewportSize({ width: 1920, height: 1080 })
await page.goto('http://127.0.0.1:5174/create')
const preview = page.frameLocator('.hd-create-official-preview')
await preview.getByText('贡献记录', { exact: true }).waitFor()
await page.waitForTimeout(1500)
const frame = page.frames().find((item) => item.url().includes('/create-preview.html'))
const measures = await frame.evaluate(() => ({
  bars: [...document.querySelectorAll('.recharts-bar-rectangle path')].slice(0, 6).map((element) => ({ bounds: element.getBoundingClientRect().toJSON(), fill: getComputedStyle(element).fill })),
  chartVariables: { color: getComputedStyle(document.querySelector('[data-slot="chart"]')).getPropertyValue('--color-amount'), chart: getComputedStyle(document.documentElement).getPropertyValue('--chart-2') },
  balanceFont: getComputedStyle([...document.querySelectorAll('[data-slot="card-title"]')].find((element) => element.textContent === '$0.00')).fontSize,
}))
if (measures.bars.length !== 6 || measures.bars.some((bar) => bar.bounds.height <= 0)) throw new Error('Contribution chart did not render all six bars')
if (measures.balanceFont !== '48px') throw new Error('Balance typography scale was overridden')
await page.screenshot({ path: 'output/playwright/parity-official-create-settled-1920.png' })
return measures
