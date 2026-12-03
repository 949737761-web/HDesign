// Run from the deployed (or locally built) registry overview.
const overview = new URL(page.url())
const assert = (condition, message) => { if (!condition) throw new Error(message) }
const topics = ["", "getting-started", "github", "registry-index", "health", "examples", "namespace", "authentication", "dynamic-search", "mcp", "open-in-v0", "api-reference", "registry-json", "registry-item-json"]
await page.setViewportSize({ width: 1440, height: 1080 })
for (const topic of topics) {
  const path = topic ? topic + "/" : "./"
  const response = await page.goto(new URL(path, overview).href)
  assert(response?.ok(), "Guide failed to load: " + topic)
  const article = page.locator(".hd-doc-topic article")
  await article.getByRole("heading", { level: 1 }).waitFor()
  assert(await article.getByRole("heading", { level: 2 }).count() >= 2, "Guide has placeholder sections: " + topic)
}
await page.setViewportSize({ width: 390, height: 844 })
assert(await page.evaluate(() => document.documentElement.scrollWidth === innerWidth), "Registry doc overflows on mobile")
return { guides: topics.length, mobile: true }
