// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
"use client"

import { IconCreditCard as CreditCardIcon, IconLogout as LogOutIcon, IconSettings as SettingsIcon, IconUser as UserIcon } from "@tabler/icons-react"

import { Button } from "../ui/button"
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu"

export function DropdownMenuIcons() {
  return (
    <DropdownMenuTrigger>
      <Button variant="outline">打开</Button>
      <DropdownMenu>
        <DropdownMenuItem>
          <UserIcon />
          个人资料
        </DropdownMenuItem>
        <DropdownMenuItem>
          <CreditCardIcon />
          账单
        </DropdownMenuItem>
        <DropdownMenuItem>
          <SettingsIcon />
          设置
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <LogOutIcon />
          退出登录
        </DropdownMenuItem>
      </DropdownMenu>
    </DropdownMenuTrigger>
  )
}
