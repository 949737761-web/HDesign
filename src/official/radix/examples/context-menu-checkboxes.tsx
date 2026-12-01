// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
"use client"

import * as React from "react"
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuTrigger,
} from "../ui/context-menu"

export function ContextMenuCheckboxes() {
  const [menuChecks, setMenuChecks] = React.useState<Record<string, boolean>>({})
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex aspect-video w-full max-w-xs items-center justify-center rounded-xl border border-dashed text-sm">
        <span className="hidden pointer-fine:inline-block">
          在此右键点击
        </span>
        <span className="hidden pointer-coarse:inline-block">
          在此长按
        </span>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuGroup>
          <ContextMenuCheckboxItem checked={menuChecks["check-0"] ?? true} onCheckedChange={(next) => setMenuChecks((values) => ({ ...values, "check-0": !!next }))}>
            显示书签栏
          </ContextMenuCheckboxItem>
          <ContextMenuCheckboxItem checked={menuChecks["check-1"] ?? false} onCheckedChange={(next) => setMenuChecks((values) => ({ ...values, "check-1": !!next }))}>显示完整网址</ContextMenuCheckboxItem>
          <ContextMenuCheckboxItem checked={menuChecks["check-2"] ?? true} onCheckedChange={(next) => setMenuChecks((values) => ({ ...values, "check-2": !!next }))}>
            显示开发者工具
          </ContextMenuCheckboxItem>
        </ContextMenuGroup>
      </ContextMenuContent>
    </ContextMenu>
  )
}
