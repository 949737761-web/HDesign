// Run from the HDesign homepage with scripts/run-browser-qa.mjs.
const errors = []
page.on("pageerror", error => errors.push(error.message))
const assert = (ok, message) => { if (!ok) throw new Error(message) }
const widths = [1920, 1440, 1024, 768, 390]
const columns = [5, 4, 3, 2, 0]
for (let index = 0; index < widths.length; index++) {
  const width = widths[index]
  await page.setViewportSize({ width, height: 1080 })
  await page.locator(".hd-landing h1").waitFor()
  await page.evaluate(() => document.fonts.ready.then(() => undefined))
  assert(await page.locator(".hd-landing-column:visible").count() === columns[index], "Wrong column count at " + width)
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "Homepage overflows at " + width)
  if ([1920, 390].includes(width)) {
    if (width === 390) await page.locator(".hd-landing-mobile-showcase img:visible").evaluate(img => img.decode())
    await page.screenshot({ path: "output/playwright/hdesign-home-" + width + ".png" })
  }
}
await page.setViewportSize({ width: 1920, height: 1080 })
assert(await page.locator(".hd-landing-column > section").count() === 16, "Missing a card section")
await page.screenshot({ path: "output/playwright/hdesign-home-full-1920.png", fullPage: true })
const quick = page.getByRole("button", { name: "打开快捷操作" })
await quick.click()
await page.getByRole("menuitem", { name: "查看下拉菜单" }).waitFor()
await page.keyboard.press("Escape")
await page.waitForFunction(() => document.activeElement?.getAttribute("aria-label") === "打开快捷操作")
assert(await quick.evaluate(el => document.activeElement === el), "Quick menu lost keyboard focus")
await page.getByRole("button", { name: "警告对话框", exact: true }).click()
const alert = page.getByRole("alertdialog", { name: "允许连接配件？" })
await alert.getByRole("button", { name: "取消" }).click()
await alert.waitFor({ state: "hidden" })

const access = page.getByRole("region", { name: "账户访问", exact: true })
await access.getByRole("textbox", { name: "电子邮箱" }).fill("example@example.com")
await access.getByLabel("当前密码").fill("demo-password")
await access.getByRole("button", { name: "更新安全设置" }).click()
await access.getByRole("status").waitFor()
assert(await access.getByLabel("当前密码").inputValue() === "", "Demo password retained")
const payments = page.getByRole("region", { name: "付款", exact: true })
await payments.getByRole("button", { name: "账户选项" }).click()
await page.getByRole("menuitem", { name: "账单", exact: true }).click()
await payments.getByRole("navigation").getByText("账单", { exact: true }).waitFor()
await payments.getByRole("button", { name: /计划转账/ }).click()
await page.getByRole("dialog", { name: "计划转账" }).waitFor()
await page.keyboard.press("Escape")
const dividend = page.getByRole("region", { name: "第二季度股息收入" })
await dividend.getByRole("button", { name: "关闭股息收入卡片" }).click()
await dividend.waitFor({ state: "hidden" })
await page.getByRole("button", { name: "切换到深色主题" }).click()
await page.waitForFunction(() => document.documentElement.dataset.theme === "dark")
await page.screenshot({ path: "output/playwright/hdesign-home-dark-1920.png", fullPage: true })
await page.getByRole("button", { name: "切换到浅色主题" }).click()
assert(!errors.length, errors.join("\n"))
return { widths, columns, cardSections: 16, errors }
