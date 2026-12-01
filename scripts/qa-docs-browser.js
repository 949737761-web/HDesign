const assert = (value, message) => { if (!value) throw new Error(message) }
const origin = 'http://127.0.0.1:5174'
const overflow = async (label) => assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${label}: page overflows horizontally`)
await page.goto(`${origin}/docs/components/base/dialog`)
await page.setViewportSize({ width: 615, height: 603 })
await page.getByRole('button', { name: '打开导航菜单', exact: true }).click()
await page.getByRole('dialog', { name: '网站导航', exact: true }).waitFor()
await page.keyboard.press('Escape')
await page.waitForFunction(() => document.activeElement?.getAttribute('aria-label') === '打开导航菜单')
assert(await page.getByRole('button', { name: '打开导航菜单', exact: true }).evaluate((element) => element === document.activeElement), 'Mobile menu did not return focus')
const mainPreview = page.getByRole('region', { name: '预览 示例', exact: true })
const exampleFrame = mainPreview.locator('iframe').contentFrame()
const trigger = exampleFrame.getByRole('button', { name: '打开对话框', exact: true })
await trigger.click()
const dialog = exampleFrame.getByRole('dialog')
await dialog.waitFor()
assert(await dialog.evaluate((element) => element.contains(document.activeElement)), 'Dialog did not receive focus')
await page.keyboard.press('Escape')
await page.frames().find((frame) => frame.url().includes('name=dialog-demo')).waitForFunction(() => document.activeElement?.textContent?.trim() === '打开对话框')
await page.waitForFunction(() => !document.querySelector('iframe').classList.contains('is-expanded'))
assert(await trigger.evaluate((element) => element === document.activeElement), 'Dialog did not restore focus')
await mainPreview.getByRole('button', { name: '查看代码', exact: true }).click()
assert(await mainPreview.locator('.hd-official-source-preview').evaluate((element) => element.classList.contains('is-expanded')), 'Code preview did not expand')
await mainPreview.getByRole('button', { name: '隐藏代码', exact: true }).click()
await overflow('Dialog 615')
await page.evaluate(() => window.scrollTo(0, 0))
await page.screenshot({ path: 'output/playwright/parity-dialog-final-615.png' })
await page.setViewportSize({ width: 1920, height: 1080 })
await page.getByRole('button', { name: '复制页面，打开复制选项', exact: true }).click()
await page.getByRole('menuitem', { name: '复制页面链接', exact: true }).click()
await page.getByRole('button', { name: '搜索文档...', exact: true }).click()
const search = page.getByRole('dialog', { name: '搜索 HDesign', exact: true })
await search.getByRole('combobox').fill('calendar')
await page.keyboard.press('ArrowDown')
await page.keyboard.press('Enter')
await page.waitForURL('**/docs/components/base/calendar')
await page.goto(`${origin}/docs/installation/vite`)
const manager = page.getByRole('tablist', { name: '包管理器', exact: true }).first()
await manager.getByRole('tab', { name: 'npm', exact: true }).click()
await page.keyboard.press('End')
assert(await manager.getByRole('tab', { name: 'bun', exact: true }).getAttribute('aria-selected') === 'true', 'Manager End key did not select bun')
assert((await page.locator('.hd-install-command pre').first().textContent()).startsWith('bun create vite'), 'Manager tab does not match actual command')
await page.keyboard.press('Home')
assert((await page.locator('.hd-install-command pre').first().textContent()).startsWith('pnpm create vite'), 'Manager Home key did not restore pnpm command')
const metrics = []
for (const width of [1920, 1280, 615, 390]) {
  await page.setViewportSize({ width, height: width < 700 ? 844 : 1080 })
  for (const path of ['/', '/docs/installation', '/docs/components', '/docs/components/base/button', '/docs/components/base/dialog', '/create']) {
    await page.goto(`${origin}${path}`)
    if (path.includes('/docs/components/base/')) {
      await page.locator('.hd-official-component-doc').waitFor()
      await page.locator('.hd-official-example-frame').first().contentFrame().getByRole('button').first().waitFor()
    }
    await overflow(`${path} ${width}`)
    const dimensions = await page.evaluate(() => ({
      width: innerWidth, scroll: document.documentElement.scrollWidth,
      article: document.querySelector('.hd-doc-article')?.getBoundingClientRect().toJSON(),
      header: document.querySelector('.hd-header')?.getBoundingClientRect().toJSON(),
      heading: document.querySelector('h1')?.getBoundingClientRect().toJSON(),
      actions: document.querySelector('.hd-doc-actions')?.getBoundingClientRect().toJSON()
    }))
    if (dimensions.heading && dimensions.actions && dimensions.actions.width > 0) {
      assert(dimensions.heading.x + dimensions.heading.width <= width + 1, `Heading overflow at ${path}`)
    }
    metrics.push({ path, ...dimensions })
  }
}
await page.goto(`${origin}/create`)
await page.screenshot({ path: 'output/playwright/parity-create-mobile-390.png' })
await page.goto(`${origin}/docs/installation`)
await page.getByRole('button', { name: '切换到深色主题', exact: true }).click()
await page.screenshot({ path: 'output/playwright/parity-installation-dark-390.png' })
await page.getByRole('button', { name: '切换到浅色主题', exact: true }).click()
await page.setViewportSize({ width: 1920, height: 1080 })
await page.goto(`${origin}/docs/components`)
await page.screenshot({ path: 'output/playwright/parity-components-final-1920.png' })
return { result: 'passed', interactions: 11, responsivePages: metrics.length, metrics }
