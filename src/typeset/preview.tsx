import * as React from "react"
import { createRoot } from "react-dom/client"
import { ARTICLE_HTML } from "../../vendor/shadcn-ui/apps/v4/app/(app)/(typeset)/lib/fixtures/article"
import { CHANGELOG_HTML } from "../../vendor/shadcn-ui/apps/v4/app/(app)/(typeset)/lib/fixtures/changelog"
import { CHAT_HTML, CHAT_QUESTION } from "../../vendor/shadcn-ui/apps/v4/app/(app)/(typeset)/lib/fixtures/chat"
import { DOCS_HTML } from "../../vendor/shadcn-ui/apps/v4/app/(app)/(typeset)/lib/fixtures/docs"
import { NOTES_HTML } from "../../vendor/shadcn-ui/apps/v4/app/(app)/(typeset)/lib/fixtures/notes"
import { sitePath } from "../site-url"
import { fixtures, fonts, measureWidths, readSettings, readTypesetPreviewSettings, shortcut } from "./settings"
import "@fontsource-variable/noto-sans-sc"
import "./font-assets"
import "../styles/tokens.css"
import "../../vendor/shadcn-ui/apps/v4/app/(app)/(typeset)/typeset.css"
import "./preview.css"

const markup = {
  docs: DOCS_HTML.replace('href="/docs/ai-sdk-ui/chatbot-tool-usage"', 'href="https://ai-sdk.dev/docs/ai-sdk-ui/chatbot-tool-usage" target="_blank" rel="noreferrer"'),
  chat: CHAT_HTML, article: ARTICLE_HTML, changelog: CHANGELOG_HTML, notes: NOTES_HTML,
}
const embedded = window.parent !== window

function Preview() {
  const [settings, setSettings] = React.useState(() => readTypesetPreviewSettings(sitePath(location.pathname), new URLSearchParams(location.search)))
  const [theme, setTheme] = React.useState(() => localStorage.getItem("hdesign-theme") === "dark" ? "dark" : "light")
  React.useEffect(() => { document.documentElement.dataset.theme = theme }, [theme])
  React.useEffect(() => {
    if (!embedded) {
      const syncTheme = (event: StorageEvent) => {
        if (event.key === "hdesign-theme") setTheme(event.newValue === "dark" ? "dark" : "light")
      }
      window.addEventListener("storage", syncTheme)
      return () => window.removeEventListener("storage", syncTheme)
    }
    function onMessage(event: MessageEvent) {
      if (event.origin !== location.origin || event.source !== window.parent) return
      if (event.data?.type !== "hdesign:typeset-preview" || typeof event.data.settings !== "string") return
      setSettings(readSettings(new URLSearchParams(event.data.settings)))
      setTheme(event.data.theme === "dark" ? "dark" : "light")
    }
    function onKey(event: KeyboardEvent) {
      const action = shortcut(event)
      if (!action) return
      event.preventDefault()
      window.parent.postMessage({ type: "hdesign:typeset-action", action }, location.origin)
    }
    window.addEventListener("message", onMessage)
    window.addEventListener("keydown", onKey)
    window.parent.postMessage({ type: "hdesign:typeset-ready" }, location.origin)
    return () => {
      window.removeEventListener("message", onMessage)
      window.removeEventListener("keydown", onKey)
    }
  }, [])
  React.useEffect(() => { window.scrollTo(0, 0) }, [settings.item])
  React.useEffect(() => {
    const label = fixtures.find(fixture => fixture.value === settings.item)?.label
    document.title = `HDesign · 字样预览 · ${label}`
  }, [settings.item])

  const body = fonts[settings.body].family
  const styles = {
    "--typeset-font-body": body,
    "--typeset-font-heading": settings.heading === "inherit" ? body : fonts[settings.heading].family,
    "--typeset-font-mono": fonts[settings.mono].family,
    "--typeset-size": settings.scale + "px",
    "--typeset-leading": settings.leading,
    "--typeset-flow": settings.flow,
  } as React.CSSProperties
  return (
    <main lang="en" className="hd-typeset-specimen">
      <div className="hd-typeset-measure" style={{ fontFamily: body, fontSize: settings.scale + "px", maxWidth: measureWidths[settings.measure] }}>
        {settings.item === "chat" && <div className="hd-typeset-chat-question">{CHAT_QUESTION}</div>}
        {/* The only HTML input is the pinned shadcn sample collection. */}
        <article key={settings.item} className="typeset" style={styles} dangerouslySetInnerHTML={{ __html: markup[settings.item] }} />
      </div>
    </main>
  )
}

createRoot(document.getElementById("root")!).render(<Preview />)
