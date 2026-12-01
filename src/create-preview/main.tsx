import * as React from "react"
import { createRoot } from "react-dom/client"
import Preview01 from "./blocks/preview-02"
import Preview02 from "./blocks/preview"
import { PreviewConfig } from "./config"
import { parseCreateQuery } from "../create-state"
import { createConfig } from "../create-command"
import { createThemeCss } from "../../registry/create-theme.mjs"
import { observeMenuAppearance } from "./menu-appearance"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "./ui/dialog"
import { Button } from "./ui/button"
import { TooltipProvider } from "./ui/tooltip"
import "./preview.css"

type State = { query: string; mode: "01" | "02"; dark: boolean }
function Preview() {
  const [state, setState] = React.useState<State>({ query: window.location.search, mode: "01", dark: false })
  const options = parseCreateQuery(state.query).options
  const [notice, setNotice] = React.useState<{ title: string; description: string } | null>(null)
  React.useEffect(() => {
    const show = (event: Event) => setNotice((event as CustomEvent<{ title: string; description: string }>).detail)
    window.addEventListener("hdesign:preview-notice", show)
    return () => window.removeEventListener("hdesign:preview-notice", show)
  }, [])
  React.useEffect(() => {
    const receive = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || event.source !== window.parent || event.data?.type !== "hdesign:create-preview") return
      if (typeof event.data.query !== "string" || !["01", "02"].includes(event.data.mode) || typeof event.data.dark !== "boolean") return
      setState({ query: event.data.query, mode: event.data.mode, dark: event.data.dark })
    }
    window.addEventListener("message", receive)
    window.parent.postMessage({ type: "hdesign:create-preview-ready" }, window.location.origin)
    return () => window.removeEventListener("message", receive)
  }, [])
  React.useLayoutEffect(() => {
    const element = document.documentElement
    element.className = `style-${options.style.toLowerCase()}${state.dark ? " dark" : ""}`
    const style = document.getElementById("hd-create-theme") ?? document.head.appendChild(Object.assign(document.createElement("style"), { id: "hd-create-theme" }))
    style.textContent = createThemeCss(createConfig(options))
  }, [state.query, state.dark])
  React.useLayoutEffect(() => observeMenuAppearance(document, createConfig(options).menu), [options.menu])
  return <PreviewConfig.Provider value={options}><main className="hd-create-canvas" aria-label={`预览 ${state.mode}`} key={state.mode}>{state.mode === "01" ? <Preview01 /> : <Preview02 />}</main><Dialog open={!!notice} onOpenChange={(open) => { if (!open) setNotice(null) }}><DialogContent><DialogHeader><DialogTitle>{notice?.title}</DialogTitle><DialogDescription>{notice?.description}</DialogDescription></DialogHeader><DialogFooter><Button onClick={() => setNotice(null)}>完成</Button></DialogFooter></DialogContent></Dialog></PreviewConfig.Provider>
}

createRoot(document.getElementById("root")!).render(<React.StrictMode><TooltipProvider><Preview /></TooltipProvider></React.StrictMode>)
