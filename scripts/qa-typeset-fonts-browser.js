// Run with scripts/run-browser-qa.mjs on the Typeset workbench.
const errors = []
page.on("pageerror", (error) => errors.push(error.message))
const check = (ok, message) => { if (!ok) throw new Error(message) }
const workbench = new URL(page.url())
workbench.search = "item=article&heading=geist&body=inter&flow=1em&scale=14&leading=1.9&measure=90"
await page.setViewportSize({ width: 1920, height: 1080 })
await page.goto(workbench.href)
const frame = page.frameLocator('iframe[title="字样预览"]')
const article = frame.locator(".typeset")
const body = page.getByRole("button", { name: "正文字体：Inter" })
const readFont = (target, family) => page.waitForFunction(({ target, family }) => {
  const root = document.querySelector('iframe[title="字样预览"]')?.contentDocument
  const node = root?.querySelector(target)
  return node && root.defaultView.getComputedStyle(node).fontFamily.includes(family)
}, { target, family })
await article.getByRole("heading", { level: 1 }).waitFor()
await readFont(".typeset", "Inter Variable")
await readFont(".typeset h1", "Geist Variable")
await article.evaluate(() => document.fonts.ready.then(() => undefined))
check(await article.evaluate((el) => getComputedStyle(el).fontSize === "14px"), "Legacy article size failed to restore")
await body.click()
const menu = page.getByRole("menu", { name: "正文字体：Inter" })
await menu.waitFor()
const groups = ["无衬线", "衬线", "等宽"]
check(await menu.getByRole("menuitemradio").count() === 25, "Expected all 23 upstream faces and two HDesign choices")
for (const label of groups) await menu.getByRole("group", { name: label, exact: true }).waitFor({ state: "attached" })
check(await menu.getByRole("menuitemradio", { name: "Inter", exact: true }).getAttribute("aria-checked") === "true", "Inter not selected")
await page.screenshot({ path: "output/playwright/hdesign-typeset-font-picker-1920.png" })
const lora = menu.getByRole("menuitemradio", { name: "Lora", exact: true })
await lora.scrollIntoViewIfNeeded()
await lora.hover()
await readFont(".typeset", "Lora Variable")
check(new URL(page.url()).searchParams.get("body") === "inter", "Hover wrote to the URL")
await page.keyboard.press("Escape")
await readFont(".typeset", "Inter Variable")
check(await body.evaluate(el => el === document.activeElement), "Escape did not restore trigger focus")
await body.click()
await lora.click()
await readFont(".typeset", "Lora Variable")
check(new URL(page.url()).searchParams.get("body") === "lora", "Font was not committed")
const loaded = await article.evaluate(async () => {
  const families = [...new Set([...document.fonts].map(font => font.family.replace(/^['"]|['"]$/g, "")))]
  return Promise.all(families.map(async (family) => {
    try {
      const faces = await document.fonts.load(`400 16px "${family}"`, "Typography")
      return { family, loaded: faces.some(face => face.status === "loaded") }
    } catch {
      return { family, loaded: false }
    }
  }))
})
check(loaded.length === 24 && loaded.every(font => font.loaded), "Self-hosted font failure: " + JSON.stringify(loaded))
await page.reload()
await readFont(".typeset", "Lora Variable")
await page.context().grantPermissions(["clipboard-read", "clipboard-write"], { origin: workbench.origin })
await page.getByRole("combobox", { name: "项目框架" }).selectOption("Vite")
await page.getByRole("button", { name: "复制预设 CSS" }).click()
let copied = await page.evaluate(() => navigator.clipboard.readText())
check(copied.includes('@import "@fontsource-variable/lora";') && copied.includes("--typeset-font-body: var(--hd-typeset-lora)"), "Vite export omits the selected serif")
await page.getByRole("combobox", { name: "项目框架" }).selectOption("Next.js")
await page.getByRole("tab", { name: "提示词" }).click()
await page.getByRole("button", { name: "复制提示词" }).click()
copied = await page.evaluate(() => navigator.clipboard.readText())
check(copied.includes("Lora") && copied.includes('from "next/font/google"'), "Next.js export omits the selected serif")

await page.setViewportSize({ width: 390, height: 1080 })
const trigger = page.getByRole("button", { name: "正文字体：Lora" })
const triggerBounds = await trigger.boundingBox()
await trigger.click()
const mobileMenu = page.getByRole("menu", { name: "正文字体：Lora" })
const menuBounds = await mobileMenu.boundingBox()
check(menuBounds.x >= 15 && menuBounds.x + menuBounds.width <= 375 && menuBounds.y + menuBounds.height <= triggerBounds.y, "Mobile font picker is clipped or covers the trigger")
await page.screenshot({ path: "output/playwright/hdesign-typeset-font-picker-390.png" })
await mobileMenu.getByRole("menuitemradio", { name: "JetBrains Mono", exact: true }).click()
await readFont(".typeset", "JetBrains Mono Variable")
check(new URL(page.url()).searchParams.get("body") === "jetbrains-mono", "Mobile font selection failed")
check(errors.length === 0, errors.join("\n"))
return { fontFamilies: loaded.length, groupedOptions: 25, mobileMenu: menuBounds, errors }
