// Run with scripts/run-browser-qa.mjs on the Typeset page.
const errors = []
page.on("pageerror", (error) => errors.push(error.message))
const check = (value, message) => { if (!value) throw new Error(message) }
const frame = page.frameLocator('iframe[title="字样预览"]')
const specimen = frame.locator(".typeset")
const url = () => new URL(page.url())
const wait = (fn, arg) => page.waitForFunction(fn, arg)
const layout = []
const reference = {
  1920: { preview: [272, 70, 1184, 986], controls: [24, 70, 224, 620] },
  1024: { preview: [240, 70, 760, 986], controls: [24, 70, 192, 660] },
  390: { preview: [16, 60, 358, 845], controls: [16, 921, 358, 143] },
}
for (const width of [1920, 1024, 390]) {
  await page.setViewportSize({ width, height: 1080 })
  await specimen.waitFor({ timeout: 90000 })
  const fontLoaded = await specimen.evaluate(async () => {
    await document.fonts.ready
    return (await document.fonts.load('16px "Noto Sans SC Variable"', "Building 字样")).length > 0
  })
  const geometry = await page.evaluate(() => {
    const box = (selector) => {
      const { x, y, width, height } = document.querySelector(selector).getBoundingClientRect()
      return [x, y, width, height]
    }
    return {
      preview: box(".hd-ts-preview"), controls: box(".hd-ts-controls"), docs: box(".hd-ts-docs"),
      overflow: document.documentElement.scrollWidth > innerWidth,
    }
  })
  check(!geometry.overflow, "Viewport overflows at " + width)
  for (const key of ["preview", "controls"]) {
    check(geometry[key].every((value, i) => Math.abs(value - reference[width][key][i]) <= 2), key + " differs from reference at " + width + ": " + geometry[key])
  }
  check(fontLoaded, "Specimen font failed to load")
  layout.push({ width, ...geometry })
  await page.screenshot({ path: "output/playwright/hdesign-typeset-" + width + ".png" })
}

await page.getByRole("button", { name: "获取代码", exact: true }).click()
const drawer = page.getByRole("dialog", { name: "获取代码" })
await drawer.waitFor()
await drawer.getByRole("combobox", { name: "项目框架" }).selectOption("Vite")
await drawer.getByRole("button", { name: "npm", exact: true }).click()
check((await drawer.innerText()).includes("npm install @fontsource-variable/noto-sans-sc"), "Missing Fontsource install command")
await drawer.getByRole("tab", { name: "提示词" }).click()
check((await drawer.innerText()).includes("--typeset-size: 16px"), "Prompt does not contain preset")
await page.screenshot({ path: "output/playwright/hdesign-typeset-code-390.png" })
await page.keyboard.press("Escape")
await drawer.waitFor({ state: "hidden" })
check(await page.getByRole("button", { name: "获取代码", exact: true }).evaluate(el => el === document.activeElement), "Drawer did not return focus")

await page.setViewportSize({ width: 1920, height: 1080 })
const widthField = page.getByRole("button", { name: /^行宽：/ })
await widthField.click()
const option = page.getByRole("menuitemradio", { name: "60ch" })
await option.hover()
await page.waitForFunction(() => document.querySelector("iframe").contentDocument?.querySelector(".hd-typeset-measure")?.style.maxWidth === "28em")
check(url().searchParams.get("measure") === null, "Hover changed committed settings")
await option.click()
await wait(() => new URL(location.href).searchParams.get("measure") === "60")
await page.getByRole("button", { name: "锁定行宽" }).click()
await page.getByRole("button", { name: "随机组合", exact: true }).click()
check(url().searchParams.get("measure") === "60", "Shuffle changed a locked value")
const randomized = url().search
await page.keyboard.press("Control+z")
await wait(() => location.search === "?measure=60")
await page.keyboard.press("Control+Shift+z")
await wait((search) => location.search === search, randomized)
await page.keyboard.press("Control+z")
await wait(() => location.search === "?measure=60")
await page.keyboard.press("Control+y")
await wait((search) => location.search === search, randomized)
await page.keyboard.press("Shift+r")
await wait(() => location.search === "")

const names = ["聊天", "文章", "更新日志", "笔记", "文档"]
const items = ["chat", "article", "changelog", "notes", null]
const headings = []
const openPreview = page.getByRole("link", { name: "在新标签页打开预览" })
const firstPill = page.getByRole("button", { name: "文档", exact: true })
await firstPill.focus()
await page.getByRole("tooltip", { name: "文档", exact: true }).waitFor()
await page.keyboard.press("Escape")
check(await firstPill.evaluate(el => el === document.activeElement), "Tooltip dismissal moved focus")
await page.getByRole("tooltip", { name: "文档", exact: true }).waitFor({ state: "hidden" })
let lastHeading = "Building a Streaming Chatbot"
for (let i = 0; i < names.length; i++) {
  await page.getByRole("button", { name: names[i], exact: true }).click()
  await wait((item) => new URL(location.href).searchParams.get("item") === item, items[i])
  await wait((previous) => {
    const title = document.querySelector("iframe").contentDocument?.querySelector(".typeset h1, .typeset h3")?.textContent
    return Boolean(title && title !== previous)
  }, lastHeading)
  lastHeading = await specimen.locator("h1, h3").first().innerText()
  headings.push(lastHeading)
  const standaloneHref = new URL(await openPreview.getAttribute("href"), url())
  check(standaloneHref.pathname.endsWith("/preview/typeset/" + (items[i] ?? "docs") + "/"), "Wrong standalone preview path")
  check(!standaloneHref.searchParams.has("item"), "Path fixture was duplicated as a query param")
  const result = await page.request.get(standaloneHref.href)
  check(result.ok() && (await result.text()).includes("HDesign · 字样预览"), "No direct entry for " + standaloneHref.pathname)
}
check(new Set(headings).size === 5, "Content fixtures did not render independently")
await page.getByRole("button", { name: "笔记", exact: true }).click()
await page.reload()
await frame.getByRole("heading", { name: headings[3], exact: true }).waitFor()
const [standalone] = await Promise.all([
  page.waitForEvent("popup"),
  openPreview.click(),
])
await standalone.getByRole("heading", { name: headings[3], exact: true }).waitFor()
await specimen.locator("h1").click()
await page.keyboard.press("d")
await wait(() => document.querySelector("iframe").contentDocument?.documentElement.dataset.theme === "dark")
await standalone.waitForFunction(() => document.documentElement.dataset.theme === "dark")
await page.screenshot({ path: "output/playwright/hdesign-typeset-dark-1920.png" })
await page.getByRole("button", { name: "切换到浅色主题" }).click()
await wait(() => document.querySelector("iframe").contentDocument?.documentElement.dataset.theme === "light")
await standalone.waitForFunction(() => document.documentElement.dataset.theme === "light")
const legacy = new URL("typeset-preview.html?item=notes&heading=system&body=figtree", new URL(url().pathname.replace(/\/typeset\/?$/, "/"), url()))
await standalone.goto(legacy.href)
await standalone.getByRole("heading", { name: headings[3], exact: true }).waitFor()
check(await standalone.locator(".typeset").evaluate(el => getComputedStyle(el).fontFamily.includes("Figtree")), "Legacy font selection changed")
const direct = new URL(await openPreview.getAttribute("href"), url())
direct.search = "item=chat&heading=system&body=figtree"
await standalone.goto(direct.href)
await standalone.getByRole("heading", { name: headings[3], exact: true }).waitFor()
check(await standalone.locator(".typeset h1").evaluate(el => getComputedStyle(el).fontFamily.includes("ui-monospace")), "Direct link lost system heading")
await standalone.close()

await page.context().grantPermissions(["clipboard-read", "clipboard-write"], { origin: url().origin })
await page.getByRole("button", { name: "复制 typeset.css" }).click()
let copied = await page.evaluate(() => navigator.clipboard.readText())
check(copied.includes(".not-typeset") && copied.includes("--typeset-leading"), "Clipboard did not contain raw CSS")
const css = await page.request.get(new URL("../typeset.css", page.url().replace(/\/typeset(?:\/)?(?=\?|$)/, "/typeset/")).href)
check(css.ok() && (await css.text()).replace(/\r\n/g, "\n") === copied.replace(/\r\n/g, "\n"), "Export asset differs from copied CSS")
await page.getByRole("button", { name: "复制预设 CSS" }).click()
copied = await page.evaluate(() => navigator.clipboard.readText())
check(copied.includes(".typeset-notes") && copied.includes("max-width: 37em"), "Clipboard did not contain preset CSS")
await page.getByRole("tab", { name: "提示词" }).click()
await page.getByRole("button", { name: "复制提示词" }).click()
copied = await page.evaluate(() => navigator.clipboard.readText())
check(copied.includes("typeset-notes") && copied.includes(css.url()), "Clipboard did not contain current prompt")
check(!errors.length, errors.join("\n"))
return { layout, headings, pageErrors: errors, verified: ["keyboard and tooltip", "locks and shuffle", "undo and redo", "five fixture paths", "URL reload", "legacy standalone preview", "cross-tab theme", "mobile drawer", "CSS and prompt clipboard"] }
