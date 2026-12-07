const current = new URL(page.url())
const origin = current.origin + (current.pathname.startsWith('/HDesign/') ? '/HDesign' : '')
const assert = (value, message) => { if (!value) throw new Error(message) }
const errors = [], cases = []
page.on('pageerror', error => errors.push(String(error)))
await page.setViewportSize({ width: 1920, height: 1080 })
for (const library of ['base', 'radix', 'aria']) for (const style of ['nova', 'lyra', 'sera']) {
  await page.goto(`${origin}/create?preset=b0&library=${library}&style=${style}`)
  await page.locator('.hd-create-canvas-mode').getByRole('button', { name: '02', exact: true }).click()
  const frame = page.locator('.hd-create-official-preview').contentFrame()
  const card = frame.locator('[data-slot="card"]').filter({ has: frame.locator('[data-slot="card-title"]').filter({ hasText: /^邀请团队$/ }) })
  const roles = card.locator('[data-slot="select-trigger"]')
  await roles.nth(0).waitFor()
  assert((await roles.nth(0).textContent()).includes('编辑者'), `${library}/${style}: editor default missing`)
  assert((await roles.nth(1).textContent()).includes('查看者'), `${library}/${style}: viewer default missing`)
  await roles.nth(0).click()
  await frame.getByRole('option', { name: '管理员', exact: true }).click()
  assert((await roles.nth(0).textContent()).includes('管理员'), `${library}/${style}: admin selection failed`)
  await roles.nth(1).click()
  await frame.getByRole('option', { name: '编辑者', exact: true }).click()
  assert((await roles.nth(1).textContent()).includes('编辑者'), `${library}/${style}: editor selection failed`)
  const bounds = await card.evaluate(el => {
    const card = el.getBoundingClientRect()
    return { width: card.width, overflow: [...el.querySelectorAll('input, button')].some(child => { const r = child.getBoundingClientRect(); return !child.closest('[aria-hidden="true"]') && r.width > 1 && (r.left < card.left - 1 || r.right > card.right + 1) }) }
  })
  assert(!bounds.overflow && bounds.width > 200, JSON.stringify({ library, style, bounds }))
  if (style === 'nova') await card.screenshot({ path: `output/playwright/create-invite-${library}-1207.png`, animations: 'disabled' })
  cases.push({ library, style, checks: ['editor-default', 'viewer-default', 'admin-selection', 'editor-selection', 'control-bounds'] })
}
assert(!errors.length, errors.join('\n'))
return { result: 'passed', cases, errors }
