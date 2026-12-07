const current = new URL(page.url())
const origin = current.origin + (current.pathname.startsWith('/HDesign/') ? '/HDesign' : '')
const assert = (value, message) => { if (!value) throw new Error(message) }
const flows = [], layouts = [], errors = [], posts = [], downloads = []
let stage = 'start'
page.on('pageerror', error => errors.push(String(error)))
page.on('request', request => { if (request.method() === 'POST') posts.push(request.url()) })
const cardFor = (frame, title) => frame.locator('[data-slot="card"]').filter({ has: frame.locator('[data-slot="card-title"]').filter({ hasText: new RegExp('^' + title + '$') }) })
try { for (const library of ['base', 'radix', 'aria']) {
  stage = library + '/access'
  await page.setViewportSize({ width: 1920, height: 1080 })
  await page.goto(`${origin}/create?preset=b0&library=${library}&style=nova`)
  const frame = page.locator('.hd-create-official-preview').contentFrame()
  const access = cardFor(frame, '账户访问')
  const email = frame.locator('#email-address'), password = frame.locator('#current-password')
  await email.waitFor({ state: 'attached', timeout: 60000 })
  await email.fill('wrong')
  await access.getByRole('button', { name: '更新安全设置', exact: true }).click()
  assert(await email.getAttribute('aria-invalid') === 'true' && await email.evaluate(el => el === document.activeElement), library + ': invalid email not focused')
  assert(await email.getAttribute('aria-describedby') === 'account-access-error', library + ': missing error association')
  await email.fill(' demo@example.com ')
  await password.fill('short')
  await password.press('Enter')
  assert(await password.getAttribute('aria-invalid') === 'true' && await password.evaluate(el => el === document.activeElement), library + ': password validation missing')
  await password.fill('password123')
  await password.press('Enter')
  assert((await access.getByRole('status').textContent()).includes('未修改真实') && await password.inputValue() === '', library + ': local save/password clearing missing')
  assert(await email.inputValue() === 'demo@example.com', library + ': email not normalized')
  stage = library + '/recovery'
  await access.getByRole('button', { name: '忘记密码？', exact: true }).click()
  let dialog = frame.getByRole('dialog')
  assert((await dialog.textContent()).includes('demo@example.com'), library + ': recovery uses wrong email')
  await dialog.getByRole('button', { name: '取消', exact: true }).press('Escape')
  await dialog.waitFor({ state: 'detached' })
  await access.getByRole('button', { name: '忘记密码？', exact: true }).click()
  await dialog.getByRole('button', { name: '取消', exact: true }).click()
  await frame.locator('#account-recovery-demo').evaluate(el => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve(el === document.activeElement))))).then(value => assert(value, library + ': recovery cancel focus lost'))
  await access.getByRole('button', { name: '忘记密码？', exact: true }).click()
  await dialog.getByRole('button', { name: '创建重置请求', exact: true }).click()
  assert((await access.getByRole('status').textContent()).includes('未发送邮件'), library + ': recovery claims real email')
  stage = library + '/archive'
  const archive = access.getByRole('button', { name: /危险操作/ })
  await archive.focus(); await archive.press('Space')
  await dialog.getByRole('button', { name: '取消', exact: true }).click()
  assert(await email.isEnabled(), library + ': cancel archived account')
  await archive.focus(); await archive.press('Enter')
  await dialog.getByRole('button', { name: '确认本地归档', exact: true }).click()
  assert(await email.isDisabled() && await password.isDisabled(), library + ': archive not applied')
  await access.getByRole('button', { name: /恢复账户演示/ }).click()
  assert(await email.isEnabled() && (await access.getByRole('status').textContent()).includes('已恢复'), library + ': restore failed')
  flows.push({ library, card: 'account-access', checks: ['email-password-validation', 'error-focus', 'enter-submit', 'password-cleared', 'recovery-cancel-confirm', 'keyboard-archive', 'restore'] })
  await checkLayouts(library, frame, '账户访问')

  stage = library + '/invoice'
  await page.locator('.hd-create-canvas-mode').getByRole('button', { name: '02', exact: true }).click()
  const invoice = cardFor(frame, '发票 #INV-2847')
  await invoice.waitFor({ state: 'attached', timeout: 60000 })
  assert((await invoice.textContent()).includes('设计系统许可') && !(await invoice.textContent()).includes('Design System License'), library + ': invoice not localized')
  await invoice.getByRole('button', { name: '立即支付', exact: true }).click()
  dialog = frame.getByRole('dialog')
  assert((await dialog.textContent()).includes('2,437.00'), library + ': wrong invoice total')
  await dialog.getByRole('button', { name: '取消', exact: true }).click()
  assert((await invoice.textContent()).includes('待处理'), library + ': cancel changed invoice')
  await invoice.getByRole('button', { name: '立即支付', exact: true }).click()
  await dialog.getByRole('button', { name: '确认本地支付', exact: true }).click()
  assert((await invoice.textContent()).includes('已支付（演示）') && (await invoice.textContent()).includes('DEMO-INV-2847'), library + ': receipt missing')
  assert((await invoice.textContent()).includes('已付总额（演示）') && !(await invoice.textContent()).includes('待付总额'), library + ': paid total is mislabeled')
  await invoice.getByRole('button', { name: '查看回执', exact: true }).click()
  assert(await dialog.getByRole('button', { name: '确认本地支付', exact: true }).count() === 0, library + ': repeated payment possible')
  await dialog.getByRole('button', { name: '关闭回执', exact: true }).click()
  stage = library + '/pdf'
  // Inspect the real Blob bytes in the page; additionally capture the browser download event.
  const runtime = page.frames().find(item => item.url().includes('create-preview.html'))
  await runtime.evaluate(() => {
    window.__originalCanvasBlob = HTMLCanvasElement.prototype.toBlob
    HTMLCanvasElement.prototype.toBlob = function(callback) { callback(null) }
  })
  await invoice.getByRole('button', { name: '下载 PDF', exact: true }).click()
  await invoice.getByRole('alert').waitFor()
  assert((await invoice.getByRole('alert').textContent()).includes('生成失败'), library + ': failed PDF reports success')
  assert(await invoice.getByRole('button', { name: '下载 PDF', exact: true }).isEnabled(), library + ': export failure prevents retry')
  await runtime.evaluate(() => {
    HTMLCanvasElement.prototype.toBlob = window.__originalCanvasBlob
    delete window.__originalCanvasBlob
    const original = URL.createObjectURL
    window.__invoiceBlobs = []
    URL.createObjectURL = function(blob) { window.__invoiceBlobs.push(blob); return original.call(this, blob) }
  })
  const pending = page.waitForEvent('download', { timeout: 60000 })
  await invoice.getByRole('button', { name: '下载 PDF', exact: true }).click()
  const download = await pending
  const path = `output/playwright/invoice-${library}-1207.pdf`
  await download.saveAs(path)
  assert(download.suggestedFilename() === 'HDesign-INV-2847.pdf' && !(await download.failure()), library + ': PDF download failed')
  const pdf = await runtime.evaluate(async () => {
    const blob = window.__invoiceBlobs.find(item => item.type === 'application/pdf')
    const bytes = new Uint8Array(await blob.arrayBuffer())
    return { size: blob.size, header: new TextDecoder().decode(bytes.slice(0, 8)), footer: new TextDecoder().decode(bytes.slice(-6)) }
  })
  assert(pdf.size > 30000 && pdf.header === '%PDF-1.4' && pdf.footer === '%%EOF\n', library + ': invalid PDF bytes')
  assert((await invoice.getByRole('status').textContent()).includes('发起浏览器下载'), library + ': download status missing')
  downloads.push({ library, ...pdf, path })
  flows.push({ library, card: 'invoice', checks: ['localized-items', 'total', 'cancel', 'confirm', 'receipt', 'no-repeated-payment', 'pdf-failure-retry', 'pdf-browser-download'] })
  await checkLayouts(library, frame, '发票 #INV-2847')
} } catch (error) { return { result: 'failed', stage, error: String(error), flows, layouts, errors, posts, downloads } }
assert(!errors.length, errors.join('\n'))
assert(!posts.length, 'Unexpected POST requests: ' + posts.join(', '))
return { result: 'passed', flows, layouts, errors, posts, downloads }

async function checkLayouts(library, frame, title) {
  const runtime = page.frames().find(item => item.url().includes('create-preview.html'))
  for (const [width, height] of [[1920, 1080], [615, 1080], [390, 1080], [615, 603], [390, 603]]) for (const theme of ['light', 'dark']) {
    stage = `${library}/${width}x${height}/${theme}`
    await page.setViewportSize({ width, height })
    const toggle = page.getByRole('button', { name: theme === 'dark' ? '切换到深色主题' : '切换到浅色主题', exact: true })
    if (await toggle.count()) await toggle.click()
    await runtime.waitForFunction(dark => document.documentElement.classList.contains('dark') === dark, theme === 'dark')
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), stage + ': page overflow')
    {
      const card = cardFor(frame, title)
      const bounds = await card.evaluate(el => {
        const rect = el.getBoundingClientRect()
        const invalid = [...el.querySelectorAll('input, button, [role="status"], [role="alert"]')].filter(child => { const r = child.getBoundingClientRect(); return r.width > 1 && (r.left < rect.left - 1 || r.right > rect.right + 1) }).map(child => child.textContent || child.id)
        return { width: rect.width, height: rect.height, invalid }
      })
      assert(bounds.width > 200 && bounds.invalid.length === 0, JSON.stringify({ stage, title, bounds }))
      layouts.push({ library, width, height, theme, title, bounds })
      if (library === 'base' && height === 1080 && [1920, 390].includes(width)) {
        await card.scrollIntoViewIfNeeded()
        await page.locator('.hd-create-official-preview').evaluate(el => el.scrollIntoView({ block: 'start' }))
        await card.screenshot({ path: `output/playwright/create-security-${title}-${theme}-${width}-1207.png`, animations: 'disabled' })
        if (width === 1920) {
          await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
          await page.screenshot({ path: `output/playwright/create-security-page-${title}-${theme}-1920x1080-1207.png`, animations: 'disabled' })
        }
      }
    }
    const controls = await page.locator('.hd-create-canvas-mode').boundingBox()
    const canvas = await page.locator('.hd-create-official-preview').boundingBox()
    assert(controls && canvas && controls.y >= canvas.y + canvas.height - 1, stage + ': mode control overlaps the canvas')
    if (title === '账户访问') await cardFor(frame, title).getByRole('button', { name: '忘记密码？', exact: true }).click()
    else await cardFor(frame, title).getByRole('button', { name: '查看回执', exact: true }).click()
    const modal = frame.getByRole('dialog')
    const modalBounds = await modal.evaluate(el => { const r = el.getBoundingClientRect(); return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, width: innerWidth, height: innerHeight } })
    assert(modalBounds.left >= -1 && modalBounds.right <= modalBounds.width + 1 && modalBounds.top >= -1 && modalBounds.bottom <= modalBounds.height + 1, JSON.stringify({ stage, modalBounds }))
    await page.waitForFunction(() => {
      const iframe = document.querySelector('.hd-create-official-preview')
      const dialog = iframe?.contentDocument?.querySelector('[role="dialog"]')
      if (!iframe || !dialog) return false
      const outer = iframe.getBoundingClientRect(), inner = dialog.getBoundingClientRect()
      return outer.top + inner.top >= -1 && outer.top + inner.bottom <= innerHeight + 1
    })
    await modal.getByRole('button', { name: title === '账户访问' ? '取消' : '关闭回执', exact: true }).click()
  }
}
