export interface AuthUser { id: string; email?: string; name?: string }
export type AuthResult = { user: AuthUser; requiresEmailConfirmation?: false } | { user: null; requiresEmailConfirmation: true }
export interface AuthClient {
  signIn(input: { email: string; password: string }, signal?: AbortSignal): Promise<AuthResult>
  signUp(input: { email: string; password?: string; name?: string }, signal?: AbortSignal): Promise<AuthResult>
  getSession(signal?: AbortSignal): Promise<AuthUser | null>
  signOut(signal?: AbortSignal): Promise<void>
}
export class AuthRequestError extends Error {
  constructor(message: string, public readonly status: number) { super(message); this.name = "AuthRequestError" }
}

export interface HttpAuthOptions {
  /** Explicit endpoints from your authentication backend. No service is assumed. */
  endpoints: { signIn: string; signUp: string; session: string; signOut: string }
  /** Optional CSRF header value supplied by the server. Never place a server secret here. */
  csrfToken?: () => string | Promise<string>
  fetch?: typeof globalThis.fetch
}

function isUser(value: unknown): value is AuthUser {
  if (!value || typeof value !== "object") return false
  const user = value as Record<string, unknown>
  return typeof user.id === "string" && user.id.length > 0 && (user.email === undefined || typeof user.email === "string") && (user.name === undefined || typeof user.name === "string")
}

/** Cookie-session adapter. It does not store passwords or tokens in browser storage. */
export function createHttpAuthClient(options: HttpAuthOptions): AuthClient {
  const requestFetch = options.fetch ?? globalThis.fetch.bind(globalThis)
  for (const endpoint of Object.values(options.endpoints)) {
    if (!endpoint || /^(?:javascript|data|file):/i.test(endpoint) || /^https?:\/\/[^/]*@/i.test(endpoint)) throw new Error("请配置有效的认证服务地址")
    const url = new URL(endpoint, "http://localhost")
    if (!["http:", "https:"].includes(url.protocol)) throw new Error("认证接口仅支持 HTTP 或 HTTPS")
    if (url.protocol === "http:" && !["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)) throw new Error("远程认证接口必须使用 HTTPS")
  }
  async function request(endpoint: string, body: unknown, signal?: AbortSignal): Promise<unknown> {
    const headers: Record<string, string> = { Accept: "application/json" }
    if (body !== undefined) {
      headers["Content-Type"] = "application/json"
      if (options.csrfToken) headers["X-CSRF-Token"] = await options.csrfToken()
    }
    const response = await requestFetch(endpoint, { method: body === undefined ? "GET" : "POST", headers, credentials: "include", redirect: "error", cache: "no-store", signal, ...(body === undefined ? {} : { body: JSON.stringify(body) }) })
    if (response.status === 401 && endpoint === options.endpoints.session) return { user: null }
    if (!response.ok) {
      // Avoid exposing arbitrary server bodies, stack traces or echoed credentials.
      const message = response.status === 401 ? "邮箱或密码不正确" : response.status === 429 ? "请求过于频繁，请稍后重试" : response.status === 403 ? "请求未获授权，请刷新页面后重试" : "认证请求失败，请稍后重试"
      throw new AuthRequestError(message, response.status)
    }
    if (response.status === 204 && endpoint === options.endpoints.signOut) return undefined
    if (!response.headers.get("content-type")?.includes("application/json")) throw new AuthRequestError("认证接口未返回 JSON 数据，请检查服务配置", response.status)
    return response.json()
  }
  async function authenticate(endpoint: string, input: unknown, signal?: AbortSignal): Promise<AuthResult> {
    const data = await request(endpoint, input, signal) as Record<string, unknown> | null
    if (data?.requiresEmailConfirmation === true && data.user === null) return { user: null, requiresEmailConfirmation: true }
    if (!isUser(data?.user)) throw new AuthRequestError("认证响应缺少有效用户信息", 502)
    return { user: data.user }
  }
  return {
    signIn: (input, signal) => authenticate(options.endpoints.signIn, input, signal),
    signUp: (input, signal) => authenticate(options.endpoints.signUp, input, signal),
    async getSession(signal) {
      const data = await request(options.endpoints.session, undefined, signal) as Record<string, unknown> | null
      if (data?.user === null) return null
      if (!isUser(data?.user)) throw new AuthRequestError("会话响应格式不正确", 502)
      return data.user
    },
    async signOut(signal) { await request(options.endpoints.signOut, {}, signal) },
  }
}
