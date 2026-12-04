// Start from the site root, including the Pages deployment prefix if present.
const root = new URL(".", page.url())
const results = []
const errors = []
page.on("pageerror", error => errors.push(error.message))
await page.setViewportSize({ width: 1440, height: 1080 })
for (const [path, selector, frameSelector] of [
  ["", ".hd-landing h1"],
  ["docs/components/base/dialog/", ".hd-live-example button", ".hd-official-example-frame"],
  ["create/?preset=b0", "[data-slot=card-title]", ".hd-create-official-preview"],
  ["block-preview.html?name=dashboard-01", "[data-slot=sidebar-wrapper]"],
]) {
  const url = new URL(path, root)
  const response = await page.goto(url.href)
  if (!response?.ok()) throw new Error("Could not load " + url.href)
  const target = frameSelector ? page.frameLocator(frameSelector).first().locator(selector).first() : page.locator(selector).first()
  await target.waitFor()
  const metrics = await target.evaluate(async element => {
    const family = getComputedStyle(element).fontFamily
    const faces = await document.fonts.load('600 16px "Noto Sans SC Variable"', "中文对话框")
    const fonts = performance.getEntriesByType("resource").filter(entry => entry.name.includes("noto-sans-sc") && entry.name.includes(".woff2"))
    return {
      family, size: getComputedStyle(document.body).fontSize,
      loaded: faces.length > 0 && faces.every(face => face.status === "loaded"),
      weight: faces[0]?.weight,
      local: fonts.length > 0 && fonts.every(font => new URL(font.name).origin === location.origin),
    }
  })
  if (!metrics.family.startsWith('"Noto Sans SC Variable"') || !metrics.loaded || !metrics.local || metrics.weight !== "100 900") throw new Error(path + ": " + JSON.stringify(metrics))
  if (path.startsWith("block-preview") && metrics.size !== "16px") throw new Error("Block body font should stay at 16px")
  results.push({ path: path || "/", ...metrics })
}
if (errors.length) throw new Error(errors.join("\n"))
return { results, errors }
