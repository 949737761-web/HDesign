// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
"use client"

import * as React from "react"
import { Pressable } from "react-aria-components"

import {
  ContextMenu,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "../ui/context-menu"

export function ContextMenuRadio() {
  const [user, setUser] = React.useState("pedro")
  const [theme, setTheme] = React.useState("light")

  return (
    <ContextMenuTrigger>
      <Pressable>
        <div
          role="button"
          className="flex aspect-video w-full max-w-xs items-center justify-center rounded-xl border border-dashed text-sm"
        >
          <span className="hidden pointer-fine:inline-block">
            在此右键点击
          </span>
          <span className="hidden pointer-coarse:inline-block">
            在此长按
          </span>
        </div>
      </Pressable>
      <ContextMenu>
        <ContextMenuGroup
          selectionMode="single"
          selectedKeys={[user]}
          onSelectionChange={(keys) =>
            setUser(
              keys === "all" ? "pedro" : (keys.values().next().value as string)
            )
          }
        >
          <ContextMenuLabel>成员</ContextMenuLabel>
          <ContextMenuItem id="pedro">Pedro Duarte</ContextMenuItem>
          <ContextMenuItem id="colm">Colm Tuite</ContextMenuItem>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuGroup
          selectionMode="single"
          selectedKeys={[theme]}
          onSelectionChange={(keys) =>
            setTheme(
              keys === "all" ? "system" : (keys.values().next().value as string)
            )
          }
        >
          <ContextMenuLabel>主题</ContextMenuLabel>
          <ContextMenuItem id="light">浅色</ContextMenuItem>
          <ContextMenuItem id="dark">深色</ContextMenuItem>
          <ContextMenuItem id="system">跟随系统</ContextMenuItem>
        </ContextMenuGroup>
      </ContextMenu>
    </ContextMenuTrigger>
  )
}
