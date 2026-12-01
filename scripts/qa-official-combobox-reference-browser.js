await page.setViewportSize({ width: 1920, height: 1080 })
const preview = page.locator('[data-slot="component-preview"]').first()
const input = preview.getByRole('combobox').first()
await input.waitFor()
const inputMetrics = await input.evaluate((node) => {
  const rect = node.getBoundingClientRect(), style = getComputedStyle(node), group = node.closest('[data-slot="input-group"]')
  return { width: group.getBoundingClientRect().width, height: group.getBoundingClientRect().height, fontSize: style.fontSize, padding: style.padding, radius: getComputedStyle(group).borderRadius }
})
await input.fill('Ast')
await page.getByRole('option', { name: 'Astro', exact: true }).waitFor()
await page.screenshot({ path: 'output/playwright/reference-combobox-1920-1201.png' })
const popup = await page.locator('[data-slot="combobox-content"]').first().boundingBox()
return { url: page.url(), inputMetrics, popup }
