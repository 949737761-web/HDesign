const root = new URL('/', page.url())
const assert = (value, message) => { if (!value) throw new Error(message) }
const errors = []
page.on('pageerror', error => errors.push(error.message))
const results = []
for (const base of ['base', 'aria', 'radix']) {
  await page.goto(new URL(base + '/', root).href)
  await page.getByRole('button', { name: '已点击 0 次', exact: true }).click()
  await page.getByRole('button', { name: '已点击 1 次', exact: true }).waitFor()
  await page.getByRole('button', { name: '打开对话框', exact: true }).click()
  await page.getByRole('dialog').waitFor()
  await page.keyboard.press('Escape')
  await page.getByRole('dialog').waitFor({ state: 'hidden' })
  await page.getByRole('button', { name: 'dark', exact: true }).click()
  await page.locator('html.dark').waitFor({ state: 'attached' })
  assert(await page.locator('html').evaluate(node => node.classList.contains('style-nova')), 'Theme removed style')
  await page.reload()
  await page.getByRole('status').filter({ hasText: /^dark$/ }).waitFor()
  await page.getByRole('button', { name: 'system', exact: true }).click()
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.locator('html.dark').waitFor({ state: 'attached' })
  await page.emulateMedia({ colorScheme: 'light' })
  await page.locator('html.light:not(.dark)').waitFor({ state: 'attached' })
  // A preference changed in another tab must update an already mounted provider.
  const other = await page.context().newPage()
  await other.goto(new URL(base + '/', root).href)
  await other.getByRole('button', { name: 'dark', exact: true }).click()
  await page.locator('html.dark').waitFor({ state: 'attached' })
  await other.close()
  for (const width of [1920, 615, 390]) {
    await page.setViewportSize({ width, height: 1080 })
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Consumer overflow: ' + base + '/' + width)
    await page.getByRole('button', { name: '打开对话框', exact: true }).click()
    const dialog = page.getByRole('dialog')
    await dialog.waitFor()
    const bounds = await dialog.boundingBox()
    assert(bounds.x >= 0 && bounds.x + bounds.width <= width + 1, 'Dialog exceeds viewport: ' + base + '/' + width)
    await page.keyboard.press('Escape')
    await dialog.waitFor({ state: 'hidden' })
  }
  results.push(base)
}
assert(!errors.length, errors.join('\n'))
return { result: 'passed', libraries: results, layouts: 9, checks: ['real button', 'dialog', 'theme persistence', 'system theme changes', 'cross-tab sync', 'style preservation'], errors }
