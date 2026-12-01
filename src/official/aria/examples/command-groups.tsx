// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
"use client"

import * as React from "react"
import { IconCalculator as CalculatorIcon, IconCalendar as CalendarIcon, IconCreditCard as CreditCardIcon, IconSettings as SettingsIcon, IconMoodSmile as SmileIcon, IconUser as UserIcon } from "@tabler/icons-react"

import { Button } from "../ui/button"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "../ui/command"

export function CommandWithGroups() {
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
              <CommandItem textValue="日历">
                <CalendarIcon />
                <span>日历</span>
              </CommandItem>
              <CommandItem textValue="搜索表情">
                <SmileIcon />
                <span>搜索表情</span>
              </CommandItem>
              <CommandItem textValue="计算器">
                <CalculatorIcon />
                <span>计算器</span>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="设置">
              <CommandItem textValue="个人资料">
                <UserIcon />
                <span>个人资料</span>
                <CommandShortcut>⌘P</CommandShortcut>
              </CommandItem>
              <CommandItem textValue="账单">
                <CreditCardIcon />
                <span>账单</span>
                <CommandShortcut>⌘B</CommandShortcut>
              </CommandItem>
              <CommandItem textValue="设置">
                <SettingsIcon />
                <span>设置</span>
                <CommandShortcut>⌘S</CommandShortcut>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </div>
  )
}
