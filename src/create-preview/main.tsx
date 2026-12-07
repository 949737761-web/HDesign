import * as React from "react"
import { createRoot } from "react-dom/client"
import { PreviewConfig } from "./config"
import { parseCreateQuery } from "../create-state"
import { createConfig } from "../create-command"
import { createThemeCss } from "../../registry/create-theme.mjs"
import { observeMenuAppearance } from "./menu-appearance"
import * as RadixDialog from "./demo-dialog-radix"
import * as BaseDialog from "./demo-dialog-base"
import * as AriaDialog from "./demo-dialog-aria"
import { TooltipProvider } from "./ui/tooltip"
import { TooltipProvider as BaseTooltipProvider } from "./base/ui/tooltip"
import { I18nProvider as AriaI18nProvider } from "react-aria-components"
import { DirectionProvider } from "@base-ui/react/direction-provider"
import { DirectionProvider as RadixDirectionProvider } from "../official/radix/ui/direction"
import { projectOptionsFromQuery } from "../create-project"
import { projectBehaviorCss } from "../../registry/project-options.mjs"
import "@fontsource-variable/noto-sans-sc"
import "./preview.css"

const previews = {
  radix: { "01": React.lazy(() => import("./blocks/preview-02")), "02": React.lazy(() => import("./blocks/preview")) },
  base: { "01": React.lazy(() => import("./base/blocks/preview-02")), "02": React.lazy(() => import("./base/blocks/preview")) },
  aria: { "01": React.lazy(() => import("./aria/blocks/preview-02")), "02": React.lazy(() => import("./aria/blocks/preview")) },
}
function I18nProvider({ children }: { locale: string; children: React.ReactNode }) {
  const { rtl } = React.useContext(ProjectDirection)
  const dir = rtl ? "rtl" : "ltr"
  return <AriaI18nProvider locale={rtl ? "ar-AE" : "zh-CN"}><DirectionProvider direction={dir}><RadixDirectionProvider dir={dir}>{children}</RadixDirectionProvider></DirectionProvider></AriaI18nProvider>
}
const ProjectDirection = React.createContext({ rtl: false })
function Canvas({ library, mode }: { library: keyof typeof previews; mode: "01" | "02" }) {
  const Component = previews[library][mode]
  return <Component />
}
type State = { query: string; mode: "01" | "02"; dark: boolean }
function Preview() {
  const [state, setState] = React.useState<State>({ query: window.location.search, mode: "01", dark: false })
  const options = parseCreateQuery(state.query).options
  const project = projectOptionsFromQuery(state.query)
  const library = createConfig(options).library as keyof typeof previews
  const Modal = { radix: RadixDialog, base: BaseDialog, aria: AriaDialog }[library]
  const Provider = library === "base" ? BaseTooltipProvider : library === "radix" ? TooltipProvider : React.Fragment
  const [notice, setNotice] = React.useState<{ title: string; description: string } | null>(null)
  React.useEffect(() => {
    let wasOpen = false
    const observe = () => {
      const open = Array.from(document.querySelectorAll('[role="dialog"], [role="alertdialog"]')).some(element => element.getClientRects().length > 0 && !element.closest('[aria-hidden="true"]'))
      if (open && !wasOpen) window.parent.postMessage({ type: "hdesign:create-preview-dialog-open" }, window.location.origin)
      wasOpen = open
    }
    const observer = new MutationObserver(observe)
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-state", "aria-hidden"] })
    return () => observer.disconnect()
  }, [])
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
    element.dir = project.rtl ? "rtl" : "ltr"
    const style = document.getElementById("hd-create-theme") ?? document.head.appendChild(Object.assign(document.createElement("style"), { id: "hd-create-theme" }))
    style.textContent = createThemeCss(createConfig(options)) + projectBehaviorCss(project)
  }, [state.query, state.dark])
  React.useLayoutEffect(() => observeMenuAppearance(document, createConfig(options).menu), [options.menu])
  React.useEffect(() => { setNotice(null) }, [library, state.mode])
  return <ProjectDirection.Provider value={project}><PreviewConfig.Provider value={options}><I18nProvider locale="zh-CN"><Provider><main className="hd-create-canvas" data-library={library} aria-label={`预览 ${state.mode}`} key={`${library}-${state.mode}`}><React.Suspense fallback={<p role="status" className="p-10 text-sm text-muted-foreground">加载组件画布…</p>}><Canvas library={library} mode={state.mode} /></React.Suspense></main><Modal.Dialog open={!!notice} onOpenChange={(open) => { if (!open) setNotice(null) }}><Modal.DialogContent><Modal.DialogHeader><Modal.DialogTitle>{notice?.title}</Modal.DialogTitle><Modal.DialogDescription>{notice?.description}</Modal.DialogDescription></Modal.DialogHeader><Modal.DialogFooter><button type="button" data-slot="button" className="cn-button cn-button-variant-default cn-button-size-default" onClick={() => setNotice(null)}>完成</button></Modal.DialogFooter></Modal.DialogContent></Modal.Dialog></Provider></I18nProvider></PreviewConfig.Provider></ProjectDirection.Provider>
}

createRoot(document.getElementById("root")!).render(<React.StrictMode><Preview /></React.StrictMode>)
