// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
"use client"

import * as React from "react"
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "../ui/menubar"

export function MenubarCheckbox() {
  const [menuChecks, setMenuChecks] = React.useState<Record<string, boolean>>({})
  return (
    <Menubar className="w-72">
      <MenubarMenu>
        <MenubarTrigger>视图</MenubarTrigger>
        <MenubarContent className="w-64">
          <MenubarCheckboxItem checked={menuChecks["check-0"] ?? false} onCheckedChange={(next) => setMenuChecks((values) => ({ ...values, "check-0": !!next }))}>始终显示书签栏</MenubarCheckboxItem>
          <MenubarCheckboxItem checked={menuChecks["check-1"] ?? true} onCheckedChange={(next) => setMenuChecks((values) => ({ ...values, "check-1": !!next }))}>
            始终显示完整网址
          </MenubarCheckboxItem>
          <MenubarSeparator />
          <MenubarItem inset>
            重新加载 <MenubarShortcut>⌘R</MenubarShortcut>
          </MenubarItem>
          <MenubarItem disabled inset>
            强制重新加载 <MenubarShortcut>⇧⌘R</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>格式</MenubarTrigger>
        <MenubarContent>
          <MenubarCheckboxItem checked={menuChecks["check-2"] ?? true} onCheckedChange={(next) => setMenuChecks((values) => ({ ...values, "check-2": !!next }))}>删除线</MenubarCheckboxItem>
          <MenubarCheckboxItem checked={menuChecks["check-3"] ?? false} onCheckedChange={(next) => setMenuChecks((values) => ({ ...values, "check-3": !!next }))}>代码</MenubarCheckboxItem>
          <MenubarCheckboxItem checked={menuChecks["check-4"] ?? false} onCheckedChange={(next) => setMenuChecks((values) => ({ ...values, "check-4": !!next }))}>上标</MenubarCheckboxItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}
