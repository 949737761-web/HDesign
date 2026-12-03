// Open a generated production project, then run this check against its URL.
const errors = []
page.on("pageerror", error => errors.push(error.message))
const response = await page.reload()
if (!response?.ok()) throw new Error("Production entry did not return 2xx")
const title = page.getByRole("heading", { name: "HDesign 项目已就绪" })
await title.waitFor()
const counter = page.getByRole("button", { name: "已点击 0 次", exact: true })
await counter.waitFor()
// An SSR island may paint before it is hydrated. Wait for the delegated handler.
for (let attempt = 0; attempt < 10 && await counter.count(); attempt++) {
  await counter.click()
  if (await counter.count()) await page.waitForTimeout(100)
}
await page.getByRole("button", { name: "已点击 1 次", exact: true }).waitFor()
const metrics = await page.evaluate(() => ({
  dir: document.documentElement.dir,
  style: document.documentElement.className,
  overflow: document.documentElement.scrollWidth > innerWidth,
  primary: getComputedStyle(document.documentElement).getPropertyValue("--primary").trim(),
}))
if (!metrics.style.includes("style-") || metrics.overflow || !metrics.primary || errors.length) {
  throw new Error(JSON.stringify({ metrics, errors }))
}
return { url: page.url(), result: "passed", metrics, errors }
