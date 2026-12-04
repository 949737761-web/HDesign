// Start at /HDesign/. Complements the AI render scan with form-state checks.
const root = new URL('/HDesign/', page.url())
const assert = (value, message) => { if (!value) throw new Error(message) }
const checks = [], errors = [], sent = []
page.on('pageerror', error => errors.push(error.message))
page.on('request', request => { if (request.method() === 'POST') sent.push(request.url()) })
async function example(source, name) {
  const url = new URL('doc-example.html', root)
  url.search = new URLSearchParams({ source, name, style: 'rhea' }).toString()
  await page.goto(url.href)
  await page.locator('html[data-example-ready=true]').waitFor({ state: 'attached' })
}
const attachment = name => ({ name, mimeType: 'text/plain', buffer: Buffer.from('local attachment fixture') })
for (const source of ['base', 'radix', 'aria']) {
  await page.setViewportSize({ width: 615, height: 1080 })
  await example(source, 'prompt-input-demo')
  const input = page.getByRole('textbox').first()
  const fileInput = page.locator('input[type=file]')
  await input.fill('删除附件后保留这段内容')
  await fileInput.setInputFiles([attachment('one.txt'), attachment('two.txt')])
  await page.getByText('one.txt', { exact: true }).waitFor()
  await page.getByText('two.txt', { exact: true }).waitFor()
  assert(await fileInput.inputValue() === '', source + ': native file input not reset')
  await page.getByRole('button', { name: '移除 one.txt', exact: true }).click()
  assert(await input.inputValue() === '删除附件后保留这段内容', source + ': removing attachment submitted the form')
  await page.getByText('one.txt', { exact: true }).waitFor({ state: 'hidden' })
  await page.getByText('two.txt', { exact: true }).waitFor()
  await fileInput.setInputFiles(attachment('one.txt'))
  await page.getByText('one.txt', { exact: true }).waitFor()
  assert(await page.locator('[data-slot=attachment]').count() === 2, source + ': append/reselect lost an attachment')
  await page.getByRole('button', { name: '移除 two.txt', exact: true }).click()
  await page.getByRole('button', { name: '移除 one.txt', exact: true }).click()
  assert(await input.inputValue() === '删除附件后保留这段内容', source + ': removing all attachments cleared text')
  checks.push(source + ': snapshot, multiple files, remove, append and same-file reselect')

  const longName = '用于验证长文件名不会遮挡移除按钮的附件'.repeat(4) + '.txt'
  await fileInput.setInputFiles(attachment(longName))
  await page.getByRole('button', { name: '移除 ' + longName, exact: true }).waitFor()
  await page.getByRole('button', { name: /^模型：/ }).click()
  const modelOption = page.getByRole('menuitemradio', { name: 'Claude Sonnet 4.5', exact: true })
    .or(page.getByRole('menuitem', { name: 'Claude Sonnet 4.5', exact: true }))
  await modelOption.click()
  for (const dark of [false, true]) {
    await page.evaluate(value => document.documentElement.classList.toggle('dark', value), dark)
    for (const width of [1920, 615, 390]) {
      await page.setViewportSize({ width, height: 1080 })
      const metrics = await page.locator('.hd-live-example').evaluate(element => {
        const width = document.documentElement.clientWidth
        const controls = [...element.querySelectorAll('button')].map(button => {
          const r = button.getBoundingClientRect()
          return { name: button.getAttribute('aria-label'), x: r.x, right: r.right, width: r.width }
        })
        return { width, scroll: document.documentElement.scrollWidth, controls }
      })
      assert(metrics.scroll <= metrics.width + 1, source + ': overflow ' + width + '/' + dark)
      assert(metrics.controls.every(control => control.x >= -1 && control.right <= width + 1 && control.width > 20), source + ': controls clipped ' + JSON.stringify(metrics))
      const colors = await page.getByRole('button', { name: '发送', exact: true }).evaluate(button => {
        const style = getComputedStyle(button), icon = button.querySelector('svg')
        return { background: style.backgroundColor, color: style.color, icon: icon && getComputedStyle(icon).color }
      })
      assert(colors.background === 'rgb(28, 141, 160)' && colors.color === 'rgb(255, 255, 255)' && colors.icon === 'rgb(255, 255, 255)', source + ': brand button contrast ' + JSON.stringify(colors))
      if (source === 'base' && width !== 615) await page.screenshot({ path: `output/playwright/hdesign-ai-prompt-populated-${dark ? 'dark' : 'light'}-${width}.png`, animations: 'disabled' })
      checks.push(source + ': long model and file at ' + width + '/' + (dark ? 'dark' : 'light'))
    }
  }
  await page.getByRole('button', { name: '发送', exact: true }).click()
  assert(await input.inputValue() === '' && await page.locator('[data-slot=attachment]').count() === 0, source + ': send did not reset text and attachments')

  await example(source, 'model-selector-demo')
  const decorative = page.getByRole('button', { name: '此示例仅展示模型选择', exact: true })
  assert(await decorative.isDisabled(), source + ': inactive attachment control is enabled')
  await page.getByRole('textbox').fill('模型选择演示')
  assert(await decorative.isDisabled(), source + ': typing enabled inactive attachment control')
  await page.getByRole('button', { name: /^推理强度：/ }).click()
  await page.getByRole('menuitemradio', { name: '中', exact: true }).or(page.getByRole('menuitem', { name: '中', exact: true })).waitFor()
  await page.keyboard.press('Escape')
  checks.push(source + ': disabled attachment affordance and correct medium effort label')

  for (const decision of ['拒绝', '允许']) {
    await example(source, 'confirmation-demo')
    await page.getByRole('button', { name: '发送消息', exact: true }).click()
    await page.getByRole('button', { name: decision, exact: true }).click()
    await page.getByText(decision === '允许' ? '已删除 dist 目录（本地模拟）。' : '已保留 dist 目录。', { exact: true }).waitFor()
    assert(!await page.getByRole('button', { name: decision, exact: true }).count(), source + ': answered approval still active')
    checks.push(source + ': confirmation ' + decision)
  }

  await example(source, 'queue-descriptions')
  assert((await page.locator('[data-slot=trace-title]').allTextContents()).some(text => /项待完成/.test(text)), source + ': queue count not localized')
  await example(source, 'plan-description')
  await page.getByText('已完成 1 / 4', { exact: true }).waitFor()
  await example(source, 'test-results-suites')
  assert((await page.locator('[data-slot=trace-title]').allTextContents()).some(text => /项测试/.test(text)), source + ': test summary not localized')
  checks.push(source + ': plan, queue and test summaries')
}
assert(!sent.length, 'Unexpected network POST: ' + sent.join(', '))
assert(!errors.length, 'Page errors: ' + errors.join('\n'))
return { result: 'passed', checks, postRequests: sent, errors }
