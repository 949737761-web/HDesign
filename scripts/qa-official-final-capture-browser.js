const metrics = []
for (const component of ['button', 'dialog']) {
  await page.setViewportSize({ width: 1920, height: 1080 })
  await page.goto(`http://127.0.0.1:5174/docs/components/base/${component}`)
  const frame = page.locator('.hd-official-example-frame').first().contentFrame()
  const button = frame.getByRole('button').first()
  await button.waitFor()
  const codeHeight = await page.locator('.hd-official-source-preview').first().evaluate((element) => element.getBoundingClientRect().height)
  if (codeHeight !== 110) throw new Error('Collapsed source preview must be 110px')
  metrics.push({ component, codeHeight, button: await button.evaluate((element) => ({ box: element.getBoundingClientRect().toJSON(), font: getComputedStyle(element).fontSize, radius: getComputedStyle(element).borderRadius, padding: getComputedStyle(element).padding })) })
  await page.screenshot({ path: `output/playwright/official-${component}-doc-1920-1123.png` })
}
await page.getByRole('button', { name: '切换到深色主题', exact: true }).click()
const frame = page.locator('.hd-official-example-frame').first().contentFrame()
await frame.getByRole('button', { name: '打开对话框', exact: true }).click()
await frame.getByRole('dialog').waitFor()
await page.waitForFunction(() => document.querySelector('iframe').classList.contains('is-expanded'))
await page.waitForTimeout(200)
await page.keyboard.press('Escape')
await page.waitForFunction(() => !document.querySelector('iframe').classList.contains('is-expanded'))
await page.getByRole('button', { name: '切换到浅色主题', exact: true }).click()
return { result: 'passed', metrics }
