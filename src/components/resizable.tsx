import * as React from "react"
import * as ResizablePrimitive from "react-resizable-panels"
import { cn } from "../lib/cn"
import { HDesignIcon } from "../icons"

export function ResizablePanelGroup({ className, ...props }: ResizablePrimitive.GroupProps) {
  return <ResizablePrimitive.Group className={cn("abc-resizable-group", className)} {...props} />
}

export function ResizablePanel(props: ResizablePrimitive.PanelProps) {
  return <ResizablePrimitive.Panel className={cn("abc-resizable-panel", props.className)} {...props} />
}

export function ResizableHandle({ withHandle = false, className, ...props }: ResizablePrimitive.SeparatorProps & { withHandle?: boolean }) {
  return <ResizablePrimitive.Separator className={cn("abc-resizable-handle", className)} {...props}>{withHandle ? <span className="abc-resizable-grip"><HDesignIcon name="more" size={14} /></span> : null}</ResizablePrimitive.Separator>
}
