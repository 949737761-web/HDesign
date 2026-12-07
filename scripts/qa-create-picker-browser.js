// Run against a /create?library=... URL. The CLI reports its file chooser;
// complete it with `upload <path>`, then verify the local filename in the card.
await page.setViewportSize({ width: 1920, height: 1080 })
await page.locator('.hd-create-canvas-mode').getByRole('button', { name: '02', exact: true }).click()
const frame = page.locator('.hd-create-official-preview').contentFrame()
const card = frame.locator('[data-slot="card"]').filter({ has: frame.locator('[data-slot="card-title"]').filter({ hasText: /^文件上传$/ }) })
await card.locator('input[type="file"]').waitFor({ state: 'attached', timeout: 60000 })
await card.getByRole('button', { name: '浏览文件', exact: true }).click()
