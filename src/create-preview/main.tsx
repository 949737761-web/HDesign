import * as React from "react"
import { createRoot } from "react-dom/client"
import Preview01 from "./blocks/preview-02"
import Preview02 from "./blocks/preview"
import { PreviewConfig } from "./config"
import { parseCreateQuery } from "../create-state"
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
    const themes: Record<string, string> = { HDesign: "#1c8da0", Neutral: state.dark ? "#fafafa" : "#171717", Blue: "#2563eb", Green: "#15803d", Rose: "#e11d48" }
    const bases: Record<string, [string, string]> = { Neutral: ["#f5f5f5", "#0a0a0a"], Zinc: ["#f4f4f5", "#09090b"], Stone: ["#f5f5f4", "#0c0a09"], Gray: ["#f3f4f6", "#030712"] }
    const charts: Record<string, string[]> = { Neutral: ["#737373", "#525252", "#404040", "#a3a3a3", "#d4d4d4"], Blue: ["#2563eb", "#3b82f6", "#60a5fa", "#93c5fd", "#bfdbfe"], Green: ["#15803d", "#16a34a", "#22c55e", "#4ade80", "#86efac"], Orange: ["#ea580c", "#f97316", "#fb923c", "#fdba74", "#fed7aa"] }
    const families: Record<string, string> = { "Noto Sans SC": '"Noto Sans SC", sans-serif', Inter: 'Inter, "Noto Sans SC", sans-serif', Geist: 'Geist, "Noto Sans SC", sans-serif' }
    const values: Record<string, string> = {
      "--primary": themes[options.theme], "--primary-foreground": options.theme === "Neutral" && state.dark ? "#171717" : "#fff",
      "--canvas": bases[options.base][state.dark ? 1 : 0], "--muted": state.dark ? "#262626" : bases[options.base][0],
      "--font-sans": families[options.font], "--font-heading": families[options.heading], "--radius": options.radius === "紧凑" ? "0.375rem" : options.radius === "圆润" ? "1rem" : "0.625rem",
      "--menu-accent": options.accent === "Solid" ? themes[options.theme] : state.dark ? "#303030" : "#f5f5f5",
      "--menu-accent-foreground": options.accent === "Solid" ? "#fff" : state.dark ? "#fafafa" : "#171717",
    }
    charts[options.chart].forEach((color, index) => { values[`--chart-${index + 1}`] = color })
    Object.entries(values).forEach(([key, value]) => element.style.setProperty(key, value))
  }, [state.query, state.dark])
  return <PreviewConfig.Provider value={options}><main className="hd-create-canvas" aria-label={`预览 ${state.mode}`} key={state.mode}>{state.mode === "01" ? <Preview01 /> : <Preview02 />}</main><Dialog open={!!notice} onOpenChange={(open) => { if (!open) setNotice(null) }}><DialogContent><DialogHeader><DialogTitle>{notice?.title}</DialogTitle><DialogDescription>{notice?.description}</DialogDescription></DialogHeader><DialogFooter><Button onClick={() => setNotice(null)}>完成</Button></DialogFooter></DialogContent></Dialog></PreviewConfig.Provider>
}

createRoot(document.getElementById("root")!).render(<React.StrictMode><TooltipProvider><Preview /></TooltipProvider></React.StrictMode>)
