const current = new URL(page.url())
const origin = current.origin + (current.pathname.startsWith('/HDesign/') ? '/HDesign' : '')
const assert = (value, message) => { if (!value) throw new Error(message) }
const errors = [], posts = [], flows = [], layouts = []
let stage = 'start'
page.on('pageerror', error => errors.push(String(error)))
page.on('request', request => { if (request.method() === 'POST') posts.push(request.url()) })
await page.context().grantPermissions(['clipboard-read', 'clipboard-write'], { origin: current.origin })
await page.evaluate(() => localStorage.setItem('hdesign-theme', 'light'))
const cardFor = (frame, title) => frame.locator('[data-slot="card"]').filter({ has: frame.locator('[data-slot="card-title"]').filter({ hasText: new RegExp('^' + title + '$') }) })
async function checkLayouts(library, frame, titles) {
  for (const width of [1920, 615, 390]) for (const theme of ['light', 'dark']) {
    await page.setViewportSize({ width, height: 1080 })
    const themeButton = page.getByRole('button', { name: theme === 'dark' ? '切换到深色主题' : '切换到浅色主题', exact: true })
    if (await themeButton.count()) await themeButton.click()
    const runtime = page.frames().find(item => item.url().includes('create-preview.html'))
    await runtime.waitForFunction(dark => document.documentElement.classList.contains('dark') === dark, theme === 'dark')
    await page.mouse.move(0, 0)
    await runtime.evaluate(async () => { await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))); document.querySelectorAll('button.cn-button-variant-default').forEach(el => el.getAnimations().forEach(animation => animation.finish())) })
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${library}/${width}/${theme}: outer overflow`)
    for (const title of titles) {
      const card = cardFor(frame, title)
      const bounds = await card.evaluate(el => {
        const card = el.getBoundingClientRect()
        const invalid = [...el.querySelectorAll('input, button, [role="alert"], [role="status"], li, dd')].filter(child => {
          const r = child.getBoundingClientRect(), style = getComputedStyle(child)
          return r.width > 1 && child.getAttribute('aria-hidden') !== 'true' && style.clipPath === 'none' && (r.left < card.left - 1 || r.right > card.right + 1)
        }).map(child => child.id || child.textContent.slice(0, 30))
        const primary = el.querySelector('button.cn-button-variant-default')
        const style = primary && getComputedStyle(primary)
        return { width: card.width, height: card.height, invalid, color: style?.color, background: style?.backgroundColor, align: style?.alignItems }
      })
      assert(bounds.width > 200 && !bounds.invalid.length, JSON.stringify({ library, width, theme, title, bounds }))
      assert(bounds.color === 'rgb(255, 255, 255)' && bounds.background === 'rgb(28, 141, 160)' && bounds.align === 'center', JSON.stringify({ library, width, theme, title, bounds }))
      layouts.push({ library, width, theme, title, bounds })
      if (library === 'base' && [1920, 390].includes(width)) {
        await card.scrollIntoViewIfNeeded()
        await page.locator('.hd-create-official-preview').evaluate(el => el.scrollIntoView({ block: 'start' }))
        await card.screenshot({ path: `output/playwright/create-workflow-${title}-${theme}-${width}-1207.png`, animations: 'disabled' })
      }
    }
  }
}
try { for (const library of ['base', 'radix', 'aria']) {
  stage = library + '/payout'
  await page.setViewportSize({ width: 1920, height: 1080 })
  await page.goto(`${origin}/create?preset=b0&library=${library}&style=nova`)
  const frame = page.locator('.hd-create-official-preview').contentFrame()
  const payout = cardFor(frame, '收款方式')
  await payout.getByRole('button', { name: '保存收款设置', exact: true }).click()
  assert(await frame.locator('#iban').getAttribute('aria-invalid') === 'true', `${library}: empty bank account accepted`)
  await frame.locator('#account-holder').fill(' ')
  await payout.getByRole('button', { name: '保存收款设置', exact: true }).click()
  assert(await frame.locator('#account-holder').evaluate(el => el === document.activeElement), `${library}: holder focus missing`)
  await frame.locator('#account-holder').fill('HDesign 演示工作室与设备维护服务中心'.repeat(3))
  await frame.locator('#iban').fill('123')
  await frame.locator('#iban').press('Enter')
  assert((await payout.getByRole('alert').textContent()).includes('6 至 34'), `${library}: bank format unchecked`)
  await frame.locator('#iban').fill('DE89 3704 0044 0532 0130 00')
  await frame.locator('#iban').press('Enter')
  await payout.getByRole('status').waitFor()
  assert((await payout.getByRole('status').textContent()).includes('未绑定真实'), `${library}: misleading payout status`)
  assert((await payout.locator('dl').textContent()).includes('•••• 3000'), `${library}: account masking missing`)
  await payout.locator('label[for="method-paypal"]').click()
  assert(await frame.locator('#iban').inputValue() === '', `${library}: bank account leaked into PayPal field`)
  await frame.locator('#iban').fill('not-email')
  await frame.locator('#iban').press('Enter')
  assert((await payout.getByRole('alert').textContent()).includes('PayPal'), `${library}: PayPal validation missing`)
  await frame.locator('#iban').fill('demo@example.com')
  await frame.locator('#iban').press('Enter')
  assert((await payout.locator('dl').textContent()).includes('de•••@example.com'), `${library}: saved method/email not displayed`)
  await payout.locator('label[for="method-bank"]').click()
  assert(await frame.locator('#iban').inputValue() === 'DE89370400440532013000', `${library}: switching method lost bank draft`)
  await payout.getByRole('button', { name: '恢复已保存设置', exact: true }).click()
  assert(await frame.locator('#iban').inputValue() === 'demo@example.com', `${library}: restore did not restore saved method`)
  flows.push({ library, card: 'payout', checks: ['required', 'focus', 'bank-format', 'masked-summary', 'method-switch', 'paypal-validation', 'enter-save', 'restore'] })
  await checkLayouts(library, frame, ['收款方式'])
  stage = library + '/payout-close'
  await payout.getByRole('button', { name: '关闭收款方式', exact: true }).click()
  assert(await frame.locator('#account-holder').count() === 0, `${library}: close payout is inert`)

  await page.setViewportSize({ width: 1920, height: 1080 })
  await page.locator('.hd-create-canvas-mode').getByRole('button', { name: '02', exact: true }).click()
  const upload = cardFor(frame, '文件上传')
  stage = library + '/file-input'
  const input = upload.locator('input[type="file"]')
  await input.waitFor({ state: 'attached', timeout: 60000 })
  await input.setInputFiles([{ name: 'picker.pdf', mimeType: 'application/pdf', buffer: Buffer.from('local sample') }])
  assert(await upload.getByRole('listitem').count() === 1, `${library}: input did not select file`)
  await input.setInputFiles([{ name: 'empty.pdf', mimeType: 'application/pdf', buffer: Buffer.alloc(0) }, { name: 'wrong.exe', mimeType: 'application/octet-stream', buffer: Buffer.from('invalid') }, { name: 'large.pdf', mimeType: 'application/pdf', buffer: Buffer.alloc(10 * 1024 * 1024 + 1) }])
  assert((await upload.getByRole('alert').textContent()).includes('10MB') && (await upload.getByRole('alert').textContent()).includes('空文件'), `${library}: invalid files not rejected`)
  assert(await upload.getByRole('list', { name: '已选择的本地文件' }).getByRole('listitem').count() === 1, `${library}: invalid selection removed accepted file`)
  const runtime = page.frames().find(item => item.url().includes('create-preview.html'))
  stage = library + '/file-drop'
  const drop = async names => {
    const transfer = await runtime.evaluateHandle(names => {
      const data = new DataTransfer()
      names.forEach(name => data.items.add(new File(['sample'], name, { type: 'image/png', lastModified: 1 })))
      return data
    }, names)
    await upload.locator('[data-slot="empty"]').dispatchEvent('dragover', { dataTransfer: transfer })
    assert((await upload.locator('[data-slot="empty"]').getAttribute('class')).includes('border-primary'), `${library}: missing drag state`)
    await upload.locator('[data-slot="empty"]').dispatchEvent('drop', { dataTransfer: transfer })
    await transfer.dispose()
  }
  await drop(['scan.png'])
  await drop(['scan.png'])
  assert((await upload.getByRole('alert').textContent()).includes('不重复'), `${library}: duplicate drop accepted`)
  await upload.getByRole('button', { name: '移除文件 scan.png', exact: true }).click()
  await drop(['scan.png'])
  assert(await upload.getByRole('list', { name: '已选择的本地文件' }).getByRole('listitem').count() === 2, `${library}: same file cannot be reselected`)
  await drop(Array.from({ length: 10 }, (_, index) => '检查报告与设备记录-超长文件名'.repeat(3) + index + '.png'))
  assert(await upload.getByRole('list', { name: '已选择的本地文件' }).getByRole('listitem').count() === 10, `${library}: queue not capped at 10`)
  assert((await upload.getByRole('alert').textContent()).includes('最多选择 10'), `${library}: cap feedback missing`)
  flows.push({ library, card: 'files', checks: ['input-selection', 'empty-type-size', 'preserve-valid-files', 'drag-over', 'drop', 'deduplicate', 'remove-reselect', 'queue-cap'] })

  const invite = cardFor(frame, '邀请团队')
  stage = library + '/invite-add'
  await invite.getByRole('button', { name: '再添加一个', exact: true }).click()
  const third = frame.locator('#invite-email-3')
  assert(await third.evaluate(el => el === document.activeElement), `${library}: add row focus missing`)
  await invite.getByRole('button', { name: '发送邀请', exact: true }).click()
  assert(await third.getAttribute('aria-invalid') === 'true' && await third.evaluate(el => el === document.activeElement), `${library}: empty invite not focused`)
  await third.fill(' ALEX@EXAMPLE.COM ')
  await invite.getByRole('button', { name: '发送邀请', exact: true }).click()
  assert((await invite.getByRole('alert').textContent()).includes('重复'), `${library}: duplicate email allowed`)
  await third.fill('team3@example.com')
  stage = library + '/invite-role'
  await invite.locator('[data-slot="select-trigger"]').nth(2).click()
  await frame.getByRole('option', { name: '管理员', exact: true }).click()
  await third.press('Enter')
  assert((await invite.getByRole('status').textContent()).includes('未发送邮件'), `${library}: local-only notice missing`)
  const records = invite.getByRole('list', { name: '本地邀请记录' })
  assert(await records.getByRole('listitem').count() === 3 && (await records.textContent()).includes('管理员'), `${library}: record ignores selected data`)
  await invite.getByRole('button', { name: '发送邀请', exact: true }).click()
  assert(await records.getByRole('listitem').count() === 3, `${library}: resave duplicated records`)
  await invite.getByRole('button', { name: '复制演示邀请链接', exact: true }).click()
  assert((await page.evaluate(() => navigator.clipboard.readText())).includes('/create?demo=invite'), `${library}: copied wrong URL`)
  await runtime.evaluate(() => Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: () => Promise.reject(new Error('denied')) } }))
  await invite.getByRole('button', { name: '复制演示邀请链接', exact: true }).click()
  assert((await invite.getByRole('alert').textContent()).includes('无法访问剪贴板') && await invite.getByRole('status').count() === 0, `${library}: rejected clipboard reports success`)
  await runtime.evaluate(() => delete navigator.clipboard)
  stage = library + '/invite-row-limit'
  for (let count = 3; count < 6; count++) await invite.getByRole('button', { name: '再添加一个', exact: true }).click()
  assert(await invite.getByRole('button', { name: '再添加一个', exact: true }).isDisabled(), `${library}: unlimited rows`)
  await invite.getByRole('button', { name: '移除邀请 6', exact: true }).click()
  assert(await invite.getByRole('button', { name: '再添加一个', exact: true }).isEnabled(), `${library}: remove did not free row slot`)
  flows.push({ library, card: 'invite', checks: ['add-focus', 'duplicate-email', 'role-save', 'enter-submit', 'idempotent-records', 'clipboard', 'clipboard-rejected', 'row-cap', 'remove'] })
  await checkLayouts(library, frame, ['文件上传', '邀请团队'])
} } catch (error) { return { result: 'failed', stage, error: String(error), flows, layouts, errors, posts } }
assert(!errors.length, errors.join('\n'))
assert(!posts.length, 'Unexpected POST requests: ' + posts.join(', '))
return { result: 'passed', flows, layouts, errors, posts }
