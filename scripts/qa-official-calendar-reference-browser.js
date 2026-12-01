await page.setViewportSize({ width: 1920, height: 1080 })
await page.locator('[data-slot="calendar"]').first().waitFor({ timeout: 30000 })
await page.screenshot({ path: 'output/playwright/reference-calendar-1920-1201.png' })
const calendar = await page.locator('[data-slot="calendar"]').first().evaluate((node) => {
  const b = node.getBoundingClientRect(), c = getComputedStyle(node)
  const button = node.querySelector('button[data-day]'), s = getComputedStyle(button)
  return { x: b.x, y: b.y, width: b.width, height: b.height, padding: c.padding, cellSize: c.getPropertyValue('--cell-size'), button: { width: button.getBoundingClientRect().width, height: button.getBoundingClientRect().height, fontSize: s.fontSize, borderRadius: s.borderRadius } }
})
return { url: page.url(), calendar }
