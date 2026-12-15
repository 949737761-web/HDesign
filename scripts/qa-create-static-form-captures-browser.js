// Full-page captures retain the real workbench geometry. Component captures
// use a separate same-origin preview at the measured iframe width and 2x DPR,
// with enough height to prevent iframe clipping. They are not full-page proof.
const current = new URL(page.url())
page.setDefaultTimeout(20000)
page.setDefaultNavigationTimeout(60000)
const origin = current.origin + (current.pathname.startsWith('/HDesign/') ? '/HDesign' : '')
const assert = (value, message) => { if (!value) throw new Error(message) }
const captures = [], errors = []
const browser = page.context().browser()
const context = await browser.newContext({ deviceScaleFactor: 2 })
const specimen = await context.newPage()
specimen.setDefaultTimeout(20000)
specimen.setDefaultNavigationTimeout(60000)
specimen.on('pageerror', error => errors.push(String(error)))
const cardFor = title => specimen.locator('[data-slot="card"]').filter({ has: specimen.locator('[data-slot="card-title"]').filter({ hasText: new RegExp('^' + title + '$') }) })
try {
  for (const library of ['base', 'radix', 'aria']) {
    const query = `?preset=b0&library=${library}&style=nova`
    await page.setViewportSize({ width: 1920, height: 1080 })
    await page.goto(`${origin}/create${query}`)
    await page.locator('.hd-create-canvas-mode').getByRole('button', { name: '02', exact: true }).click()
    const frame = page.locator('.hd-create-official-preview').contentFrame()
    await frame.locator('#topic').waitFor({ state: 'attached', timeout: 60000 })
    const widths = []
    for (const width of [1920, 390]) {
      await page.setViewportSize({ width, height: 1080 })
      widths.push({ parent: width, frame: await page.locator('.hd-create-official-preview').evaluate(el => el.clientWidth) })
    }
    for (const theme of ['light', 'dark']) {
      await page.setViewportSize({ width: 1920, height: 1080 })
      await page.evaluate(({ query, theme }) => {
        document.documentElement.dataset.theme = theme
        document.querySelector('.hd-create-official-preview').contentWindow.postMessage({ type: 'hdesign:create-preview', query, mode: '02', dark: theme === 'dark' }, location.origin)
      }, { query, theme })
      await frame.locator('html').evaluate((el, dark) => new Promise(resolve => {
        const check = () => el.classList.contains('dark') === dark ? resolve(true) : requestAnimationFrame(check)
        check()
      }), theme === 'dark')
      await page.screenshot({ path: `output/playwright/static-forms-workbench-${library}-${theme}-1920x1080-1207.png`, animations: 'disabled' })
      captures.push({ kind: 'workbench', library, theme, width: 1920, height: 1080 })
      for (const size of widths) {
        await specimen.setViewportSize({ width: size.frame, height: 1800 })
        await specimen.goto(`${origin}/create-preview.html${query}`)
        await specimen.evaluate(({ query, theme }) => window.postMessage({ type: 'hdesign:create-preview', query, mode: '02', dark: theme === 'dark' }, location.origin), { query, theme })
        await specimen.locator('#topic').waitFor({ state: 'attached', timeout: 60000 })
        await specimen.evaluate(() => document.fonts.ready)
        const feedback = specimen.locator('[data-slot="card"]').filter({ has: specimen.locator('#feedback-form') })
        const bug = cardFor('报告问题')
        const shipping = cardFor('收货地址')
        const appointment = cardFor('预约')
        const cards = [['feedback', feedback], ['bug', bug], ['shipping', shipping], ['appointment', appointment]]
        if (theme === 'light' && size.parent === 1920) for (const [name, card] of cards) await capture(card, name, library, theme, size, 'default')
        await specimen.locator('#topic').selectOption('dashboard-interface')
        await specimen.locator('#feedback').fill('建议完善窄屏下的错误反馈和键盘操作，让表单在不同尺寸中保持清晰易读。'.repeat(14))
        await feedback.getByRole('button', { name: '提交', exact: true }).click()
        await specimen.locator('#bug-title').fill('窄屏下的操作反馈需要保持完整')
        await specimen.locator('#bug-steps').fill('打开预览，切换深色模式并使用键盘提交表单，检查结果与错误提示是否正确。'.repeat(18))
        await bug.getByRole('button', { name: '提交问题', exact: true }).click()
        await specimen.locator('#shipping-street').fill('123 Long Example Street, Building 2')
        await specimen.locator('#shipping-city').fill('San Francisco')
        await specimen.locator('#shipping-zip').fill('94102')
        await shipping.getByRole('button', { name: '保存地址', exact: true }).click()
        await appointment.getByRole('button', { name: '预约', exact: true }).click()
        for (const [name, card] of cards) await capture(card, name, library, theme, size, 'populated')
      }
    }
  }
  assert(!errors.length, errors.join('\n'))
  return { result: 'passed', captures, errors }
} finally { await context.close() }

async function capture(card, name, library, theme, size, state) {
  await card.scrollIntoViewIfNeeded()
  const bounds = await card.evaluate(el => {
    const r = el.getBoundingClientRect()
    return { x: r.x, y: r.y, width: r.width, height: r.height, viewportWidth: innerWidth, viewportHeight: innerHeight, scrollX, scrollY }
  })
  assert(bounds.x >= -1 && bounds.x + bounds.width <= bounds.viewportWidth + 1 && bounds.y >= -1 && bounds.y + bounds.height <= bounds.viewportHeight + 1, JSON.stringify({ library, name, theme, size, bounds }))
  const file = `output/playwright/static-form-isolated-${name}-${library}-${theme}-${size.parent}-${state}-2x-1207.png`
  // Element screenshots auto-scroll nested horizontal containers a second
  // time. Clip the already-visible rectangle instead, preserving its origin.
  await specimen.screenshot({ path: file, animations: 'disabled', clip: { x: Math.max(0, bounds.x) + bounds.scrollX, y: Math.max(0, bounds.y) + bounds.scrollY, width: bounds.width, height: bounds.height } })
  captures.push({ kind: 'isolated-preview', library, name, theme, parentWidth: size.parent, frameWidth: size.frame, state, dpr: 2, bounds, file })
}
