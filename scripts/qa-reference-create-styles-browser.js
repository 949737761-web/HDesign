const results = []
await page.setViewportSize({ width: 1920, height: 1080 })
for (const style of ['lyra','rhea']) {
  if (!page.url().includes('style=' + style)) await page.goto(`https://ui.shadcn.com/create?preset=b0&style=${style}`)
  const intro = page.getByRole('button', { name: 'Get Started', exact: true })
  if (await intro.count()) await intro.click()
  const frame = page.locator('iframe').first().contentFrame()
  const card = frame.locator('[data-slot="card"]').first()
  await card.waitFor()
  await page.getByRole('button', { name: /^Style / }).click()
  await page.getByRole('menuitemradio', { name: style[0].toUpperCase() + style.slice(1), exact: true }).click()
  await page.getByRole('button', { name: 'Style ' + style[0].toUpperCase() + style.slice(1), exact: true }).waitFor()
  await frame.locator(`body.style-${style}`).waitFor({ state: 'attached' })
  const metrics = await card.evaluate(element => ({ box: element.getBoundingClientRect().toJSON(), radius: getComputedStyle(element).borderRadius, padding: getComputedStyle(element).padding, gap: getComputedStyle(element).gap, font: getComputedStyle(element).fontSize }))
  await page.screenshot({ path: `output/playwright/reference-create-${style}-1920-1201.png` })
  results.push({ style, ...metrics })
}
return results
