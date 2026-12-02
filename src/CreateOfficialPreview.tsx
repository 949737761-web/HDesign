import * as React from "react"
import { CreateCodeDialog } from "./CreateCodeDialog"

export function CreateOfficialPreview({ query, mode }: { query: string; mode: "01" | "02" }) {
  const frame = React.useRef<HTMLIFrameElement>(null)
  const send = React.useCallback(() => frame.current?.contentWindow?.postMessage({ type: "hdesign:create-preview", query, mode, dark: document.documentElement.dataset.theme === "dark" }, window.location.origin), [query, mode])
  React.useEffect(() => {
    send()
    const observer = new MutationObserver(send)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] })
    const ready = (event: MessageEvent) => { if (event.origin === window.location.origin && event.source === frame.current?.contentWindow && event.data?.type === "hdesign:create-preview-ready") send() }
    window.addEventListener("message", ready)
    return () => { observer.disconnect(); window.removeEventListener("message", ready) }
  }, [send])
  return <><iframe ref={frame} src="/create-preview.html" className="hd-create-official-preview" title={`组件预览画布 ${mode}`} onLoad={send} /><CreateCodeDialog query={query} /></>
}
