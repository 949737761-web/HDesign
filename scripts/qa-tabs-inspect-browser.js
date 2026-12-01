const results = []
for (const source of ['base', 'radix']) {
  await page.goto(`http://127.0.0.1:5174/docs/components/${source}/tabs`)
  const frame = page.locator('iframe').first().contentFrame()
  await frame.getByRole('tab', { name: '分析', exact: true }).click()
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('Enter')
  await page.waitForTimeout(100)
  results.push(await frame.locator('body').evaluate((body) => ({ url: location.href, active: document.activeElement.outerHTML, tabs: [...body.querySelectorAll('[role="tab"]')].map((item) => ({ text: item.textContent, selected: item.getAttribute('aria-selected') })) })))
}
return results
