// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
"use client"

import { IconAlertTriangle as AlertTriangleIcon, IconCheck as CheckIcon, IconChevronDown as ChevronDownIcon, IconCopy as CopyIcon, IconShare as ShareIcon, IconTrash as TrashIcon, IconUserX as UserRoundXIcon, IconVolumeOff as VolumeOffIcon } from "@tabler/icons-react"

import { Button } from "../ui/button"
import { ButtonGroup } from "../ui/button-group"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu"

export default function ButtonGroupDropdown() {
  return (
    <ButtonGroup>
      <Button variant="outline">关注</Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="pl-2!">
            <ChevronDownIcon />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-44">
          <DropdownMenuGroup>
            <DropdownMenuItem>
              <VolumeOffIcon />
              静音会话
            </DropdownMenuItem>
            <DropdownMenuItem>
              <CheckIcon />
              标为已读
            </DropdownMenuItem>
            <DropdownMenuItem>
              <AlertTriangleIcon />
              举报会话
            </DropdownMenuItem>
            <DropdownMenuItem>
              <UserRoundXIcon />
              屏蔽用户
            </DropdownMenuItem>
            <DropdownMenuItem>
              <ShareIcon />
              分享会话
            </DropdownMenuItem>
            <DropdownMenuItem>
              <CopyIcon />
              复制会话
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem variant="destructive">
              <TrashIcon />
              删除会话
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </ButtonGroup>
  )
}
