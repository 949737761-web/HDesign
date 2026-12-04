const root = new URL('/HDesign/', page.url())
const assert = (value, message) => { if (!value) throw new Error(message) }
const errors = []
page.on('pageerror', error => errors.push(error.message))
const checks = []
for (const source of ['base', 'radix', 'aria']) for (const width of [1920, 390]) {
  await page.setViewportSize({ width, height: 1080 })
  await page.goto(new URL(`docs/components/${source}/select/`, root).href)
  const iframe = page.locator('.hd-official-example-frame').first()
  const frame = iframe.contentFrame()
  const trigger = frame.locator('[data-slot="select-trigger"]').first()
  await trigger.click()
  const list = frame.getByRole('listbox').first()
  await list.waitFor()
  await page.waitForFunction(() => document.querySelector('.hd-official-example-frame')?.style.clipPath.startsWith('path('))
  await page.locator('article h1').click()
  await list.waitFor({ state: 'hidden' })
  await trigger.click()
  await frame.getByRole('option', { name: '蓝莓', exact: true }).click()
  await trigger.filter({ hasText: '蓝莓' }).waitFor()
  await page.getByRole('button', { name: '查看代码', exact: true }).first().click()
  await page.locator('.hd-official-code').first().waitFor()
  checks.push({ source, width, outsideDismiss: true, optionClick: true, codeClick: true })
}
assert(!errors.length, errors.join('\n'))
return { result: 'passed', checks, errors }
