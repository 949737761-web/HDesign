// Start from the homepage of either Pages or the local build.
const root = new URL(".", page.url())
const assert = (condition, message) => { if (!condition) throw new Error(message) }
const errors = []
page.on("pageerror", error => errors.push(error.message))
const formLibraries = ["react-hook-form", "tanstack-form", "formisch"]
const routes = ["", "installation", "installation/vite", "installation/react-router", "cli", "changelog", "legacy", "helpers/ai-sdk", "helpers/tanstack-ai",
  ...formLibraries.map(library => "forms/" + library), "utils/shimmer", "utils/scroll-fade"]
const results = []
for (const width of [1440, 390]) {
  await page.setViewportSize({ width, height: 880 })
  for (const route of routes) {
    const response = await page.goto(new URL("docs/" + (route ? route + "/" : ""), root).href)
    assert(response?.ok(), "Failed guide " + route)
    await page.locator("article h1").waitFor()
    assert(await page.locator("article h2").count() >= 2, "Missing sections in " + route)
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "Overflow in " + route + " at " + width)
    assert(!await page.getByText("该页面保留官方导航入口", { exact: false }).count(), "Placeholder in " + route)
    if (route.startsWith("installation") || route === "cli") {
      const commands = await page.locator("article pre").allTextContents()
      assert(commands.some(command => command.includes("scripts/hdesign-ui.mjs")), "No working source CLI in " + route)
      assert(commands.every(command => !command.includes("npx hdesign-medical-ui")), "Unpublished npm command in " + route)
    }
    if (route === "installation") {
      await page.locator(".hd-framework-grid img").evaluateAll(images => Promise.all(images.map(image => image.decode())))
    }
    if (width === 390 && route.startsWith("forms/")) {
      const preview = page.locator(".hd-component-doc-preview")
      await preview.scrollIntoViewIfNeeded()
      const frame = preview.locator("iframe").contentFrame()
      const title = frame.getByRole("textbox", { name: "问题标题" })
      const description = frame.getByRole("textbox", { name: "问题描述" })
      await frame.getByRole("button", { name: "提交", exact: true }).click()
      await frame.getByText("标题至少需要 5 个字符。", { exact: true }).waitFor()
      assert(await title.getAttribute("aria-invalid") === "true", "No invalid feedback: " + route)
      await title.fill("手机端表单校验示例")
      await description.fill("这是用来验证表单提交和重置的演示输入，只会显示在本页。")
      await frame.getByRole("button", { name: "提交", exact: true }).click()
      await frame.getByText("演示表单已提交", { exact: true }).waitFor()
      await frame.getByRole("button", { name: "重置", exact: true }).click()
      assert(await title.inputValue() === "" && await description.inputValue() === "", "Reset failed: " + route)
      await preview.getByRole("button", { name: "查看代码", exact: true }).click()
      const source = preview.locator(".hd-official-code")
      await source.locator("button:not([disabled])").waitFor()
      assert((await source.textContent()).includes("@/components/ui/field"), "Missing portable source: " + route)
    }
    if (width === 390 && route.startsWith("utils/")) {
      const preview = page.locator(".hd-component-doc-preview")
      await preview.scrollIntoViewIfNeeded()
      const frame = preview.locator("iframe").contentFrame()
      if (route.endsWith("shimmer")) {
        const shimmer = frame.locator(".shimmer")
        await shimmer.waitFor()
        assert(await shimmer.evaluate(el => getComputedStyle(el).animationName !== "none"), "Missing shimmer animation")
        await page.emulateMedia({ reducedMotion: "reduce" })
        assert(await shimmer.evaluate(el => getComputedStyle(el).animationName === "none"), "Reduced motion not respected")
        await page.emulateMedia({ reducedMotion: "no-preference" })
      } else {
        const scroller = frame.getByRole("region", { name: "滚动渐隐示例" })
        await scroller.focus()
        await page.keyboard.press("End")
        await page.waitForFunction(() => {
          const node = document.querySelector("iframe")?.contentDocument?.querySelector(".scroll-fade")
          return node && node.scrollTop > 0 && getComputedStyle(node).maskImage !== "none"
        })
      }
    }
    results.push([route || "docs", width])
  }
}
assert(!errors.length, errors.join("\n"))
return { checked: results.length, interactive: 5, errors }
