const metrics = []
await page.setViewportSize({ width: 1920, height: 1080 })
for (const name of ['code-block', 'trace']) {
  if (!page.url().endsWith('/base/' + name)) await page.goto('https://ui.shadcn.com/docs/components/base/' + name)
  const example = page.locator(`main [data-slot="${name}"]`).first()
  await example.waitFor()
  metrics.push({ name, root: await example.evaluate(element => ({ box: element.getBoundingClientRect().toJSON(), font: getComputedStyle(element).fontSize, radius: getComputedStyle(element).borderRadius, gap: getComputedStyle(element).gap, padding: getComputedStyle(element).padding })), slots: await example.locator('[data-slot]').evaluateAll(elements => elements.slice(0, 10).map(element => ({ slot: element.dataset.slot, box: element.getBoundingClientRect().toJSON(), font: getComputedStyle(element).fontSize, padding: getComputedStyle(element).padding, gap: getComputedStyle(element).gap }))) })
  await page.screenshot({ path: `output/playwright/reference-${name}-1920-1201.png` })
}
return metrics
