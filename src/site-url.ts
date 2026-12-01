/** Website deployment paths. Component source copied by the CLI stays portable. */
export function siteUrl<T>(value: T, base = import.meta.env.BASE_URL): T {
  if (typeof value !== "string" || !value.startsWith("/") || value.startsWith("//") || base === "/") return value
  const prefix = base.replace(/\/$/, "")
  if (value === prefix || value.startsWith(`${prefix}/`) || value.startsWith(`${prefix}?`) || value.startsWith(`${prefix}#`)) return value
  return `${prefix}${value}` as T
}

export function sitePath(pathname: string, base = import.meta.env.BASE_URL): string {
  const prefix = base.replace(/\/$/, "")
  if (prefix && pathname === prefix) return "/"
  return prefix && pathname.startsWith(`${prefix}/`) ? pathname.slice(prefix.length) : pathname
}
