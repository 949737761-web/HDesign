import * as React from "react"
import { siteUrl } from "./site-url"
import { createRoot } from "react-dom/client"
import catalog from "./blocks/catalog.json"
import chartCatalog from "./charts/catalog.json"
import { Toaster } from "./blocks/ui/sonner"
import "@fontsource-variable/noto-sans-sc"
import "./styles/tokens.css"
import "./styles/upstream.css"

const pages = import.meta.glob<{ default: React.ComponentType<Record<string, unknown>> }>("./blocks/*/page.tsx")
const charts = import.meta.glob<{ default: React.ComponentType<Record<string, unknown>> }>("./charts/examples/*.tsx")
const params = new URLSearchParams(location.search)
const name = params.get("name") ?? "login-03"
const chart = Object.values(chartCatalog).flat().find(item => item.name === name)
document.documentElement.dataset.theme = params.get("theme") === "dark" ? "dark" : "light"
document.documentElement.dataset.hdesignBlockPreview = "true"
document.documentElement.classList.toggle("dark", document.documentElement.dataset.theme === "dark")
document.title = `HDesign · ${chart?.title ?? catalog.find(item => item.name === name)?.title ?? "区块预览"}`

function Preview() {
  const [Page, setPage] = React.useState<React.ComponentType<Record<string, unknown>>>()
  const [message, setMessage] = React.useState("")
  const [error, setError] = React.useState(false)
  React.useEffect(() => {
    const load = chart ? charts[`./charts/examples/${name}.tsx`] : pages[`./blocks/${name}/page.tsx`]
    if (!load) { setError(true); return }
    void load().then(module => setPage(() => module.default), () => setError(true))
  }, [])
  React.useEffect(() => {
    if (!message) return
    const timeout = window.setTimeout(() => setMessage(""), 5000)
    return () => window.clearTimeout(timeout)
  }, [message])

  function validatePasswords(form: HTMLFormElement) {
    const password = form.elements.namedItem("password") as HTMLInputElement | null
    const confirmation = form.elements.namedItem("confirm-password") as HTMLInputElement | null
    confirmation?.setCustomValidity(confirmation.value !== password?.value ? "两次输入的密码不一致" : "")
  }

  const isAuth = name.startsWith("login-") || name.startsWith("signup-")

  if (error) return <p className="p-8" role="alert">未找到此区块。</p>
  if (!Page) return <p className="p-8 text-muted-foreground" role="status">正在加载区块…</p>
  if (chart) return <Page />
  return <div onSubmit={event => {
    if (!isAuth) return
    event.preventDefault()
    const form = event.target as HTMLFormElement
    validatePasswords(form)
    if (!form.reportValidity()) return
    setMessage("表单校验通过。此为组件预览，提交事件可接入你的认证服务。")
  }} onInput={event => {
    if (!isAuth) return
    const input = event.target as HTMLInputElement
    if (input.form) validatePasswords(input.form)
  }} onClick={event => {
    const target = event.target as HTMLElement
    const button = target.closest<HTMLButtonElement>('button[type="button"]')
    if (button && isAuth) setMessage(`${button.textContent?.trim() || button.getAttribute("aria-label") || "账号服务"}：可通过表单的 onClick 回调接入认证。`)
    const link = target.closest<HTMLAnchorElement>('a[href="#"]')
    if (link) {
      event.preventDefault()
      const text = link.textContent?.trim()
      if (isAuth && (text === "注册" || text === "登录")) {
        location.href = siteUrl(`/block-preview.html?name=${text === "注册" ? "signup" : "login"}-${name.split("-")[1]}&theme=${document.documentElement.dataset.theme}`)
      } else if (isAuth) setMessage(`${text || "链接"}：在应用中配置对应页面或回调。`)
      else {
        for (const item of document.querySelectorAll('[data-preview-active="true"]')) item.removeAttribute("data-preview-active")
        link.dataset.previewActive = "true"
        setMessage(`已选择「${text || "导航项"}」。业务路由由接入项目配置。`)
      }
    }
  }}>
    <Page />
    <Toaster />
    {message && <div role="status" className="fixed right-4 bottom-4 left-4 z-50 mx-auto max-w-md rounded-lg border bg-popover p-4 text-sm text-popover-foreground shadow-lg">{message}</div>}
  </div>
}

createRoot(document.getElementById("root")!).render(<Preview />)
