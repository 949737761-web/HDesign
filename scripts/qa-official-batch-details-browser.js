const origin = new URL(".", page.url()).href.replace(/\/$/, "")
const assert = (value, message) => { if (!value) throw new Error(message) }
const results = [], errors = []
page.on('pageerror', (error) => errors.push(String(error)))
async function example(source, name) {
  await page.goto(`${origin}/doc-example.html?source=${source}&name=${name}`)
  await page.waitForFunction(() => document.documentElement.dataset.exampleReady === 'true')
}
await page.setViewportSize({ width: 1920, height: 1080 })
for (const source of ['base', 'radix']) {
  await example(source, 'input-otp-controlled')
  await page.getByRole('textbox').fill('123456')
  assert((await page.locator('.hd-live-example').innerText()).includes('123456'), `${source}: OTP state missing`)
  await example(source, 'input-otp-disabled')
  assert(await page.getByRole('textbox').isDisabled(), `${source}: disabled OTP editable`)
  results.push({ source, test: 'otp-controlled-and-disabled' })

  await example(source, 'slider-range')
  const sliders = page.getByRole('slider')
  const initial = Number(await sliders.first().getAttribute('aria-valuenow'))
  await sliders.first().focus()
  await page.keyboard.press('ArrowRight')
  assert(Number(await sliders.first().getAttribute('aria-valuenow')) === initial + 5, `${source}: range step incorrect`)
  assert(Number(await sliders.first().getAttribute('aria-valuenow')) <= Number(await sliders.nth(1).getAttribute('aria-valuenow')), `${source}: range order incorrect`)
  results.push({ source, test: 'range-slider-keyboard-step' })

  await example(source, 'toggle-group-demo')
  const toggles = page.getByRole('button')
  await toggles.first().click()
  await toggles.nth(1).click()
  assert(await toggles.first().getAttribute('aria-pressed') === 'true' && await toggles.nth(1).getAttribute('aria-pressed') === 'true', `${source}: multiple toggle state incorrect`)
  results.push({ source, test: 'toggle-multiple-selection' })

  await example(source, 'collapsible-demo')
  const trigger = page.getByRole('button', { name: '切换详情', exact: true })
  assert(await trigger.getAttribute('aria-expanded') === 'false', `${source}: collapse initial state`)
  await trigger.click()
  await page.getByText('配送地址', { exact: true }).waitFor()
  assert(await trigger.getAttribute('aria-expanded') === 'true', `${source}: collapse did not expand`)
  await trigger.click()
  assert(await trigger.getAttribute('aria-expanded') === 'false', `${source}: collapse did not close`)
  results.push({ source, test: 'collapsible-state' })

  await example(source, 'scroll-area-demo')
  const scroll = await page.locator('[data-slot="scroll-area-viewport"]').evaluate(async (element) => {
    element.scrollTop = 180
    await new Promise((resolve) => requestAnimationFrame(resolve))
    return { top: element.scrollTop, height: element.clientHeight, total: element.scrollHeight }
  })
  assert(scroll.top > 0 && scroll.total > scroll.height, `${source}: scroll area did not scroll`)
  assert(scroll.height >= 280 && scroll.height <= 290, `${source}: scroll area lost its h-72 height`)
  results.push({ source, test: 'scroll-area-contained', ...scroll })

  await page.goto(`${origin}/docs/components/${source}/sheet`)
  const iframe = page.locator('.hd-official-example-frame').first()
  const frame = iframe.contentFrame()
  await frame.getByRole('button', { name: '打开', exact: true }).click()
  await frame.getByRole('dialog').waitFor()
  const name = frame.getByRole('textbox', { name: '姓名', exact: true })
  await name.fill('')
  assert(await frame.getByRole('button', { name: '保存更改', exact: true }).isDisabled(), `${source}: empty sheet name saved`)
  await name.fill('演示用户')
  await frame.getByRole('button', { name: '保存更改', exact: true }).click()
  await page.waitForFunction(() => !document.querySelector('iframe')?.classList.contains('is-expanded'))
  await frame.getByRole('button', { name: '打开', exact: true }).click()
  assert(await frame.getByRole('textbox', { name: '姓名', exact: true }).inputValue() === '演示用户', `${source}: sheet saved draft missing`)
  await frame.getByRole('textbox', { name: '姓名', exact: true }).fill('未保存内容')
  await page.keyboard.press('Escape')
  await page.waitForFunction(() => !document.querySelector('iframe')?.classList.contains('is-expanded'))
  await frame.getByRole('button', { name: '打开', exact: true }).click()
  assert(await frame.getByRole('textbox', { name: '姓名', exact: true }).inputValue() === '演示用户', `${source}: cancelled draft leaked`)
  await page.keyboard.press('Escape')
  results.push({ source, test: 'sheet-save-validation-cancel' })
}
const layouts = []
for (const width of [1920, 615, 390]) {
  await page.setViewportSize({ width, height: 1080 })
  for (const component of ['calendar', 'date-picker', 'drawer', 'dropdown-menu', 'context-menu', 'input-otp', 'slider', 'radio-group', 'scroll-area', 'sheet', 'skeleton', 'empty', 'button', 'dialog', 'tabs']) {
    await page.goto(`${origin}/docs/components/base/${component}`)
    const frame = page.locator('.hd-official-example-frame').first()
    await frame.contentFrame().locator('html[data-example-ready="true"]').waitFor({ state: 'attached' })
    const metrics = await page.evaluate(() => ({ viewport: innerWidth, scroll: document.documentElement.scrollWidth, frameWidth: document.querySelector('.hd-official-frame-space').getBoundingClientRect().width }))
    assert(metrics.scroll <= width, `${component}: horizontal overflow at ${width}`)
    assert(metrics.frameWidth >= width / 4, `${component}: collapsed frame at ${width}`)
    layouts.push({ component, ...metrics })
  }
  await page.goto(`${origin}/docs/components/base/date-picker`)
  const frame = page.locator('.hd-official-example-frame').first().contentFrame()
  await frame.getByRole('button', { name: '选择日期', exact: true }).click()
  await frame.locator('[data-slot="calendar"]').waitFor()
  await page.waitForTimeout(200)
  const bounds = await frame.locator('[data-slot="calendar"]').boundingBox()
  assert(bounds.x >= 0 && bounds.x + bounds.width <= width, `calendar popup overflows at ${width}`)
  await page.keyboard.press('Escape')
}
await page.setViewportSize({ width: 1920, height: 1080 })
await page.goto(`${origin}/docs/components/base/calendar`)
const localCalendar = await page.locator('.hd-official-example-frame').first().contentFrame().locator('[data-slot="calendar"]').evaluate((node) => {
  const box = node.getBoundingClientRect(), button = node.querySelector('button[data-day]'), style = getComputedStyle(button)
  return { width: box.width, height: box.height, buttonWidth: button.getBoundingClientRect().width, buttonHeight: button.getBoundingClientRect().height, fontSize: style.fontSize, borderRadius: style.borderRadius }
})
assert(localCalendar.buttonWidth === 28 && localCalendar.buttonHeight === 28 && localCalendar.fontSize === '14px' && localCalendar.borderRadius === '10px', 'Calendar cell differs from measured official Nova dimensions')
assert(localCalendar.height > 240 && localCalendar.height < 300, 'Calendar was stretched by preview styles')
await page.screenshot({ path: 'output/playwright/official-calendar-1920-1201.png' })
return { result: errors.length ? 'failed' : 'passed', interactions: results, layoutChecks: layouts.length, localCalendar, errors }
