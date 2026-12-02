// Compare the live official geometry with the adapted New York blocks.
const assert = (condition, message) => { if (!condition) throw new Error(message) }
const names = ['dashboard-01', ...Array.from({ length: 16 }, (_, i) => `sidebar-${String(i + 1).padStart(2, '0')}`)]
const measurements = []
const errors = []
page.on('pageerror', error => errors.push({ url: page.url(), error: String(error) }))
for (const width of [1920, 390]) for (const name of names) {
  await page.setViewportSize({ width, height: 1080 })
  const pair = { name, width }
  for (const site of ['reference', 'local']) {
    await page.goto(site === 'reference' ? `https://ui.shadcn.com/view/new-york-v4/${name}` : `http://127.0.0.1:5174/block-preview.html?name=${name}`)
    await page.locator('[data-slot="sidebar-wrapper"]').first().waitFor()
    if (name === 'sidebar-13') await page.getByRole('dialog').waitFor()
    await page.waitForTimeout(350)
    pair[site] = await page.evaluate(() => {
      const boxes = selector => [...document.querySelectorAll(selector)].map(el => {
        const rect = el.getBoundingClientRect()
        return { x: rect.x, y: rect.y, width: rect.width, height: rect.height, radius: getComputedStyle(el).borderRadius }
      }).filter(box => box.width && box.height)
      return { overflow: document.documentElement.scrollWidth - innerWidth, font: getComputedStyle(document.body).fontSize, sidebars: boxes('[data-slot="sidebar-container"]'), headers: boxes('[data-slot="sidebar-inset"] > header'), cards: boxes('[data-slot="card"]').slice(0, 1), dialog: name === 'sidebar-13' ? boxes('[role="dialog"]') : [] }
    })
    if (site === 'reference' && width === 1920 && ['dashboard-01', 'sidebar-07', 'sidebar-09', 'sidebar-13'].includes(name)) {
      await page.waitForTimeout(1000)
      await page.screenshot({ path: `output/playwright/reference-${name}-1920-1202.png` })
    }
  }
  assert(pair.local.overflow <= 1, `${name}/${width}: page overflow`)
  assert(pair.local.font === pair.reference.font, `${name}/${width}: body baseline differs`)
  for (const selector of ['sidebars', 'headers', 'cards', 'dialog']) {
    assert(pair.local[selector].length === pair.reference[selector].length, `${name}/${width}: ${selector} count differs`)
    for (let i = 0; i < pair.reference[selector].length; i++) {
      const ref = pair.reference[selector][i], local = pair.local[selector][i]
      for (const property of selector === 'cards' ? ['x', 'width', 'radius'] : ['x', 'y', 'width', 'height', 'radius']) {
        assert(typeof ref[property] === 'number' ? Math.abs(ref[property] - local[property]) < 1 : ref[property] === local[property], `${name}/${width}/${selector}/${property}: ${local[property]} vs ${ref[property]}`)
      }
    }
  }
  measurements.push(pair)
}
assert(!errors.some(entry => entry.url.startsWith('http://127.0.0.1')), 'Local page error: ' + JSON.stringify(errors))
return { compared: measurements.length, measurements, referenceErrors: errors }
