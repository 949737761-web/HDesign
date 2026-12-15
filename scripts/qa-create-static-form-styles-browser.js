const current = new URL(page.url())
const origin = current.origin + (current.pathname.startsWith('/HDesign/') ? '/HDesign' : '')
page.setDefaultTimeout(20000)
page.setDefaultNavigationTimeout(60000)
const assert = (value, message) => { if (!value) throw new Error(message) }
const layouts = [], errors = []
let stage = 'start'
page.on('pageerror', error => errors.push(String(error)))
try {
  for (const library of ['base', 'radix', 'aria']) for (const style of ['nova', 'vega', 'maia', 'lyra', 'mira', 'luma', 'sera', 'rhea']) {
    stage = `${library}/${style}/load`
    await page.setViewportSize({ width: 1920, height: 1080 })
    await page.goto(`${origin}/create?preset=b0&library=${library}&style=${style}`)
    await page.locator('.hd-create-canvas-mode').getByRole('button', { name: '02', exact: true }).click()
    const frame = page.locator('.hd-create-official-preview').contentFrame()
    await frame.locator('#topic').waitFor({ state: 'attached', timeout: 60000 })
    const cardFor = title => frame.locator('[data-slot="card"]').filter({ has: frame.locator('[data-slot="card-title"]').filter({ hasText: new RegExp('^' + title + '$') }) })
    const feedback = frame.locator('[data-slot="card"]').filter({ has: frame.locator('#feedback-form') })
    const bug = cardFor('报告问题'), shipping = cardFor('收货地址'), appointment = cardFor('预约')
    await frame.locator('#topic').selectOption('billing')
    await frame.locator('#feedback').fill('检查长反馈的换行、底部操作布局、默认和禁用状态。'.repeat(12))
    await feedback.getByRole('button', { name: '提交', exact: true }).click()
    await frame.locator('#bug-title').fill('检查完整表单与底部操作')
    await frame.locator('#bug-steps').fill('打开组件预览，提交完整表单后检查布局。'.repeat(20))
    await bug.getByRole('button', { name: '提交问题', exact: true }).click()
    await shipping.getByRole('button', { name: '保存地址', exact: true }).click()
    assert(await frame.locator('#shipping-street').getAttribute('aria-invalid') === 'true', `${library}/${style}: error missing`)
    await appointment.getByRole('button', { name: '预约', exact: true }).click()
    for (const theme of ['light', 'dark']) {
      const runtime = page.frames().find(item => item.url().includes('create-preview.html'))
      await runtime.evaluate(dark => document.documentElement.classList.toggle('dark', dark), theme === 'dark')
      for (const width of [1920, 615, 390]) {
        await page.setViewportSize({ width, height: 1080 })
        for (const [name, card] of [['feedback', feedback], ['bug', bug], ['shipping', shipping], ['appointment', appointment]]) {
          stage = `${library}/${style}/${theme}/${width}/${name}`
          await card.scrollIntoViewIfNeeded()
          const metrics = await card.evaluate(el => {
            const box = el.getBoundingClientRect()
            const parts = [el, ...el.querySelectorAll('form, [data-slot="field"], [data-slot="card-footer"]')]
            const overflow = parts.filter(item => item.scrollWidth > item.clientWidth + 2).map(item => item.getAttribute('data-slot') || item.tagName)
            const footer = el.querySelector('[data-slot="card-footer"]')
            const actions = footer ? [...footer.querySelectorAll('button')].map(button => button.getBoundingClientRect()) : []
            const overlap = actions.some((a, i) => actions.some((b, j) => i < j && Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1))
            const escape = actions.some(a => a.left < box.left - 1 || a.right > box.right + 1)
            return { width: box.width, viewport: innerWidth, overflow, overlap, escape }
          })
          assert(!metrics.overflow.length && !metrics.overlap && !metrics.escape, JSON.stringify({ stage, metrics }))
          assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), stage + ': parent overflow')
          layouts.push({ library, style, theme, width, name, ...metrics })
        }
      }
    }
  }
  assert(!errors.length, errors.join('\n'))
  return { result: 'passed', layouts, errors }
} catch (error) { return { result: 'failed', stage, error: String(error), layouts, errors } }
