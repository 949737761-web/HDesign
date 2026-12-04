import * as React from "react"
import { createRoot, type Root } from "react-dom/client"
import { TooltipProvider as BaseTooltipProvider } from "../official/base/ui/tooltip"
import { Toaster as BaseToaster } from "../official/base/ui/toast"
import { TooltipProvider as RadixTooltipProvider } from "../official/radix/ui/tooltip"
import { DirectionProvider } from "@base-ui/react/direction-provider"
import { DirectionProvider as RadixDirectionProvider } from "../official/radix/ui/direction"
import { Toaster } from "sonner"
import { I18nProvider } from "react-aria-components"
import "@fontsource-variable/noto-sans-sc"
import "./style.css"

const modules = import.meta.glob<Record<string, React.ComponentType>>("../official/*/examples/*.tsx")
const guideModules = import.meta.glob<Record<string, React.ComponentType>>("../guide-examples/*.tsx")
const params = new URLSearchParams(window.location.search)
const source = params.get("source") ?? "base"
const name = params.get("name") ?? "dialog-demo"
const direction = params.get("dir") === "rtl" ? "rtl" : "ltr"
document.documentElement.classList.replace("style-nova", params.get("style") === "rhea" ? "style-rhea" : "style-nova")
const key = `../official/${source}/examples/${name}.tsx`
const load = source === "guide" ? guideModules[`../guide-examples/${name}.tsx`] : modules[key]
let pointerPressed = false
const Example = React.lazy(async () => {
  if (!load) throw new Error(`Unknown official example: ${source}/${name}`)
  const module = await load()
  const component = module.default ?? Object.values(module).find((value) => typeof value === "function")
  if (!component) throw new Error(`No example export: ${key}`)
  function ReadyExample() {
    React.useEffect(() => { document.documentElement.dataset.exampleReady = "true"; report() }, [])
    return React.createElement(component)
  }
  return { default: ReadyExample }
})
function report() {
  const main = document.querySelector<HTMLElement>(".hd-live-example")
  if (!main) return
  const modal = [...document.querySelectorAll<HTMLElement>('[data-slot="dialog-overlay"], [data-slot="alert-dialog-overlay"], [data-slot="sheet-overlay"], [data-slot="drawer-overlay"]')].some((node) => node.dataset.state !== "closed" && !node.hasAttribute("data-ending-style") && node.getBoundingClientRect().width > 0)
  const floating = [...document.querySelectorAll<HTMLElement>('[data-slot="popover-content"], [data-slot="dropdown-menu-content"], [data-slot="context-menu-content"], [data-slot="hover-card-content"], [data-slot="select-content"], [data-slot="tooltip-content"], [data-slot="combobox-content"], [data-slot="navigation-menu-content"], [data-slot="menubar-content"], [data-slot="menubar-sub-content"], [data-slot="toast"], [data-sonner-toast]')].filter((node) => node.dataset.state !== "closed" && !node.hasAttribute("data-ending-style") && node.getBoundingClientRect().width > 0)
  window.parent.postMessage({ type: "hdesign:example-state", height: Math.ceil(main.scrollHeight), modal, floating: floating.length > 0 && (!pointerPressed || document.documentElement.dataset.expanded === "true"), floatingBounds: floating.map(node => { const box = node.getBoundingClientRect(); return { x: box.x - 16, y: box.y - 16, width: box.width + 32, height: box.height + 32 } }) }, window.location.origin)
}
function ReadingDirectionProvider({ children }: { children: React.ReactNode }) {
  if (source === "aria") return <I18nProvider locale={direction === "rtl" ? "ar-AE" : "zh-CN"}>{children}</I18nProvider>
  return source === "base" ? <DirectionProvider direction={direction}>{children}</DirectionProvider> : <RadixDirectionProvider dir={direction}>{children}</RadixDirectionProvider>
}
function App() {
  const [dark, setDark] = React.useState(false)
  const [anchor, setAnchor] = React.useState<{ x: number; y: number; width: number; height: number } | null>(null)
  React.useEffect(() => {
    const receive = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || event.source !== window.parent) return
      if (event.data?.type === "hdesign:example-dismiss") {
        const target = document.activeElement ?? document.body
        target.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", code: "Escape", bubbles: true }))
        return
      }
      if (event.data?.type !== "hdesign:example-theme") return
      // This guide demonstrates an independent theme provider. Viewport/portal
      // messages still apply, but must not overwrite the user's demo selection.
      if (!(source === "guide" && name === "mode-toggle-demo")) document.documentElement.classList.toggle("dark", !!event.data.dark)
      setDark(!!event.data.dark)
      document.documentElement.dataset.expanded = event.data.expanded ? "true" : "false"
      document.documentElement.dataset.modal = event.data.modal ? "true" : "false"
      setAnchor(event.data.anchor ?? null)
    }
    const mutation = new MutationObserver(report)
    mutation.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-state", "data-open", "data-closed", "data-ending-style", "data-entering", "data-exiting"] })
    const resize = new ResizeObserver(report)
    resize.observe(document.querySelector(".hd-live-example")!)
    window.addEventListener("message", receive)
    window.addEventListener("resize", report)
    const press = () => { pointerPressed = true }
    const release = () => { pointerPressed = false; requestAnimationFrame(report) }
    window.addEventListener("pointerdown", press, true)
    window.addEventListener("pointerup", release, true)
    window.addEventListener("pointercancel", release, true)
    window.parent.postMessage({ type: "hdesign:example-ready" }, window.location.origin)
    return () => { mutation.disconnect(); resize.disconnect(); window.removeEventListener("message", receive); window.removeEventListener("resize", report); window.removeEventListener("pointerdown", press, true); window.removeEventListener("pointerup", release, true); window.removeEventListener("pointercancel", release, true) }
  }, [])
  const Provider = source === "base" ? BaseTooltipProvider : source === "radix" ? RadixTooltipProvider : React.Fragment
  const ToastProvider = source === "base" ? BaseToaster : React.Fragment
  return <Provider><ReadingDirectionProvider><ToastProvider>
    <main className={`hd-live-example ${params.get("class") ?? ""}`} data-align={params.get("align") ?? "center"} data-block={params.get("block")} data-example={name} dir={direction} style={{ ...(params.get("minHeight") === "240" ? { minHeight: 240 } : {}), ...(anchor ? { left: anchor.x, top: anchor.y, width: anchor.width } : {}) }}>
      <React.Suspense fallback={<span className="text-sm text-muted-foreground">加载示例…</span>}><Example /></React.Suspense>
    </main>
    <Toaster theme={dark ? "dark" : "light"} position="bottom-right" />
  </ToastProvider></ReadingDirectionProvider></Provider>
}
const container = document.getElementById("root")! as HTMLElement & { hdesignRoot?: Root }
const root = container.hdesignRoot ??= createRoot(container)
root.render(<App />)
