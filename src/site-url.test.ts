import { describe, expect, it } from "vitest"
import { sitePath, siteUrl } from "./site-url"
import { rebaseJsxUrls } from "../scripts/site-deployment"

describe("GitHub Pages deployment paths", () => {
  it("keeps local development, external URLs and empty values intact", () => {
    for (const value of [undefined, "", "#usage", "https://example.com/x", "//example.com/x", "data:image/png;base64,a"]) expect(siteUrl(value, "/HDesign/")).toBe(value)
    expect(siteUrl("/docs", "/")).toBe("/docs")
  })
  it("prefixes internal paths once and preserves query/hash", () => {
    expect(siteUrl("/", "/HDesign/")).toBe("/HDesign/")
    expect(siteUrl("/create?preset=b1#demo", "/HDesign/")).toBe("/HDesign/create?preset=b1#demo")
    expect(siteUrl("/HDesign/docs", "/HDesign/")).toBe("/HDesign/docs")
    expect(sitePath("/HDesign/docs/components/base/dialog", "/HDesign/")).toBe("/docs/components/base/dialog")
    expect(sitePath("/HDesign", "/HDesign/")).toBe("/")
    expect(sitePath("/HDesigner/docs", "/HDesign/")).toBe("/HDesigner/docs")
  })
  it("rebases rendered URLs without changing copied source strings", () => {
    const source = 'const code = \'<img src="/demo.png" />\'; const el = <><a href="/docs">Docs</a><iframe src={loaded ? `/doc-example.html?name=${name}` : undefined} /><a href="https://example.com">External</a></>'
    const result = rebaseJsxUrls(source, "example.tsx")!
    expect(result).toContain('const code = \'<img src="/demo.png" />\'')
    expect(result).toContain('href={__hdesignSiteUrl("/docs")}')
    expect(result).toContain('src={__hdesignSiteUrl(loaded ? `/doc-example.html?name=${name}` : undefined)}')
    expect(result).toContain('href="https://example.com"')
  })
})
