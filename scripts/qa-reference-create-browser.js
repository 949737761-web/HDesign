await page.setViewportSize({ width: 1920, height: 1080 })
await page.goto('https://ui.shadcn.com/create')
await page.getByText('Contribution History', { exact: true }).waitFor({ timeout: 60000 })
await page.screenshot({ path: 'output/playwright/parity-reference-create-current-1920.png' })
return { url: page.url(), title: await page.title(), headings: await page.locator('[data-slot="card-title"]').allTextContents() }
