// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
"use client"

import { toast } from "sonner"
import * as React from "react"

import { Button } from "../ui/button"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "../ui/command"

export function CommandBasic() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex flex-col gap-4">
      <Button onClick={() => setOpen(true)} variant="outline" className="w-fit">
        打开命令菜单
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <Command>
          <CommandInput placeholder="输入命令或搜索…" />
          <CommandList
            renderEmptyState={() => (
              <CommandEmpty>未找到结果。</CommandEmpty>
            )}
          >
            <CommandGroup heading="建议">
              <CommandItem onAction={() => { setOpen(false); toast("已选择：日历") }}>日历</CommandItem>
              <CommandItem onAction={() => { setOpen(false); toast("已选择：搜索表情") }}>搜索表情</CommandItem>
              <CommandItem onAction={() => { setOpen(false); toast("已选择：计算器") }}>计算器</CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </div>
  )
}
