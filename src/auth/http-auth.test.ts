import { describe, expect, it, vi } from "vitest"
import { createHttpAuthClient } from "./http-auth"

const endpoints = { signIn: "/api/auth/login", signUp: "/api/auth/register", session: "/api/auth/session", signOut: "/api/auth/logout" }
describe("HTTP authentication contract", () => {
  it("uses cookie credentials and CSRF metadata and returns a validated user", async () => {
    const fetch = vi.fn().mockResolvedValue(new Response(JSON.stringify({ user: { id: "user-1", email: "user@example.com" } }), { headers: { "Content-Type": "application/json" } }))
    const client = createHttpAuthClient({ endpoints, fetch, csrfToken: () => "public-csrf-nonce" })
    await expect(client.signIn({ email: "user@example.com", password: "test-password" })).resolves.toEqual({ user: { id: "user-1", email: "user@example.com" } })
    expect(fetch).toHaveBeenCalledWith(endpoints.signIn, expect.objectContaining({ credentials: "include", redirect: "error", cache: "no-store", headers: expect.objectContaining({ "X-CSRF-Token": "public-csrf-nonce" }) }))
  })
  it("rejects an HTML fallback and never mistakes HTTP 200 for authentication", async () => {
    const fetch = vi.fn().mockResolvedValue(new Response("<html>SPA fallback</html>", { headers: { "Content-Type": "text/html" } }))
    await expect(createHttpAuthClient({ endpoints, fetch }).signIn({ email: "a@b.com", password: "x" })).rejects.toThrow("未返回 JSON")
    fetch.mockResolvedValue(new Response(JSON.stringify({ success: true }), { headers: { "Content-Type": "application/json" } }))
    await expect(createHttpAuthClient({ endpoints, fetch }).signIn({ email: "a@b.com", password: "x" })).rejects.toThrow("缺少有效用户")
  })
  it("handles unauthenticated sessions and required email verification distinctly", async () => {
    const fetch = vi.fn().mockResolvedValueOnce(new Response("", { status: 401 })).mockResolvedValueOnce(new Response(JSON.stringify({ user: null, requiresEmailConfirmation: true }), { headers: { "Content-Type": "application/json" } }))
    const client = createHttpAuthClient({ endpoints, fetch })
    await expect(client.getSession()).resolves.toBeNull()
    await expect(client.signUp({ email: "user@example.com" })).resolves.toEqual({ user: null, requiresEmailConfirmation: true })
  })
  it("rejects insecure remote endpoints and avoids echoing server error bodies", async () => {
    expect(() => createHttpAuthClient({ endpoints: { ...endpoints, signIn: "http://example.com/auth" } })).toThrow("HTTPS")
    const fetch = vi.fn().mockResolvedValue(new Response("password=secret; server stack trace", { status: 500 }))
    await expect(createHttpAuthClient({ endpoints, fetch }).signIn({ email: "user@example.com", password: "x" })).rejects.toThrow("认证请求失败，请稍后重试")
  })
})
