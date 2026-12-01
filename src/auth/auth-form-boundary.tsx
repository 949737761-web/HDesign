import * as React from "react"
import { AuthRequestError, type AuthClient, type AuthUser } from "./http-auth"
import "./auth.css"

export interface AuthFormBoundaryProps {
  client: AuthClient
  action: "signIn" | "signUp"
  children: React.ReactNode
  onAuthenticated: (user: AuthUser) => void
  onEmailConfirmation?: () => void
}

/** Wrap any HDesign login/signup page to connect its native form to a backend. */
export function AuthFormBoundary({ client, action, children, onAuthenticated, onEmailConfirmation }: AuthFormBoundaryProps) {
  const request = React.useRef<AbortController | null>(null)
  const [status, setStatus] = React.useState("")
  const [error, setError] = React.useState(false)
  React.useEffect(() => () => { request.current?.abort() }, [])
  return <div onInput={event => {
    const form = (event.target as HTMLInputElement).form
    if (form) {
      const password = form.elements.namedItem("password") as HTMLInputElement | null
      const confirm = form.elements.namedItem("confirm-password") as HTMLInputElement | null
      confirm?.setCustomValidity(confirm.value === password?.value ? "" : "两次输入的密码不一致")
    }
  }} onSubmitCapture={async event => {
    event.preventDefault()
    const form = event.target as HTMLFormElement
    if (!(form instanceof HTMLFormElement) || request.current || !form.reportValidity()) return
    const data = new FormData(form)
    const email = String(data.get("email") ?? "").trim()
    const password = String(data.get("password") ?? "")
    const confirmation = data.get("confirm-password")
    if (confirmation !== null && confirmation !== password) { setError(true); setStatus("两次输入的密码不一致"); return }
    const controller = new AbortController()
    request.current = controller
    setError(false); setStatus(action === "signIn" ? "正在登录…" : "正在创建账号…")
    form.setAttribute("aria-busy", "true")
    const submits = [...form.querySelectorAll<HTMLButtonElement>('button[type="submit"]')].map(button => ({ button, disabled: button.disabled }))
    for (const { button } of submits) button.disabled = true
    try {
      const result = action === "signIn" ? await client.signIn({ email, password }, controller.signal) : await client.signUp({ email, ...(password ? { password } : {}), ...(data.has("name") ? { name: String(data.get("name")) } : {}) }, controller.signal)
      if (controller.signal.aborted) return
      if (result.requiresEmailConfirmation) { setStatus("请检查邮箱并完成验证"); onEmailConfirmation?.() }
      else { setStatus("身份验证已完成"); onAuthenticated(result.user) }
    } catch (cause) {
      if (!controller.signal.aborted) { setError(true); setStatus(cause instanceof AuthRequestError ? cause.message : "无法连接认证服务，请检查网络后重试") }
    } finally {
      if (request.current === controller) request.current = null
      form.removeAttribute("aria-busy")
      for (const { button, disabled } of submits) button.disabled = disabled
    }
  }}>
    {children}
    {status && <div className="hd-auth-status" role={error ? "alert" : "status"} data-error={error || undefined}>{status}</div>}
  </div>
}
