const origin = new URL(page.url()).origin
const assert = (v, message) => { if (!v) throw new Error(message) }
const checks = []
for (const [source, name] of [['radix', 'menubar-checkbox'], ['base', 'menubar-checkbox']]) {
  await page.goto(`${origin}/doc-example.html?source=${source}&name=${name}`, { waitUntil: 'domcontentloaded' })
  await page.waitForFunction(() => document.documentElement.dataset.exampleReady === 'true')
  await page.getByRole('menuitem', { name: '视图', exact: true }).click()
  const item = page.getByRole('menuitemcheckbox', { name: '始终显示完整网址', exact: true })
  assert(await item.getAttribute('aria-checked') === 'true', `${source}: initial checked missing`)
  await item.click()
  await page.keyboard.press('Escape')
  await page.getByRole('menuitem', { name: '视图', exact: true }).click()
  assert(await item.getAttribute('aria-checked') === 'false', `${source}: menu state reset after closing`)
  checks.push(`${source}: checkbox retained after closing`)
}
await page.goto(`${origin}/doc-example.html?source=radix&name=menubar-demo`, { waitUntil: 'domcontentloaded' })
await page.waitForFunction(() => document.documentElement.dataset.exampleReady === 'true')
await page.getByRole('menuitem', { name: '用户资料', exact: true }).click()
await page.getByRole('menuitemradio', { name: 'Andy', exact: true }).click()
await page.getByRole('menuitem', { name: '用户资料', exact: true }).click()
assert(await page.getByRole('menuitemradio', { name: 'Andy', exact: true }).getAttribute('aria-checked') === 'true', 'Radix radio state was not retained')
checks.push('radix: radio retained after closing')
return { result: 'passed', checks }
