// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
"use client"

import { IconCalculator as Calculator, IconCalendar as Calendar, IconCreditCard as CreditCard, IconSettings as Settings, IconMoodSmile as Smile, IconUser as User } from "@tabler/icons-react"

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "../ui/command"

export function CommandDemo() {
  return (
    <Command className="max-w-sm rounded-lg border">
      <CommandInput placeholder="输入命令或搜索…" />
      <CommandList
        renderEmptyState={() => <CommandEmpty>未找到结果。</CommandEmpty>}
      >
        <CommandGroup heading="建议">
          <CommandItem textValue="日历">
            <Calendar />
            <span>日历</span>
          </CommandItem>
          <CommandItem textValue="搜索表情">
            <Smile />
            <span>搜索表情</span>
          </CommandItem>
          <CommandItem textValue="计算器" isDisabled>
            <Calculator />
            <span>计算器</span>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="设置">
          <CommandItem textValue="个人资料">
            <User />
            <span>个人资料</span>
            <CommandShortcut>⌘P</CommandShortcut>
          </CommandItem>
          <CommandItem textValue="账单">
            <CreditCard />
            <span>账单</span>
            <CommandShortcut>⌘B</CommandShortcut>
          </CommandItem>
          <CommandItem textValue="设置">
            <Settings />
            <span>设置</span>
            <CommandShortcut>⌘S</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}
