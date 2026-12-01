// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
"use client"

import * as React from "react"
import { IconBell as BellIcon, IconCalculator as CalculatorIcon, IconCalendar as CalendarIcon, IconClipboard as ClipboardPasteIcon, IconCode as CodeIcon, IconCopy as CopyIcon, IconCreditCard as CreditCardIcon, IconFileText as FileTextIcon, IconFolder as FolderIcon, IconFolderPlus as FolderPlusIcon, IconHelpCircle as HelpCircleIcon, IconHome as HomeIcon, IconPhoto as ImageIcon, IconInbox as InboxIcon, IconLayoutGrid as LayoutGridIcon, IconList as ListIcon, IconPlus as PlusIcon, IconScissors as ScissorsIcon, IconSettings as SettingsIcon, IconTrash as TrashIcon, IconUser as UserIcon, IconZoomIn as ZoomInIcon, IconZoomOut as ZoomOutIcon } from "@tabler/icons-react"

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

export function CommandManyItems() {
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
            <CommandGroup heading="Navigation">
              <CommandItem textValue="首页">
                <HomeIcon />
                <span>首页</span>
                <CommandShortcut>⌘H</CommandShortcut>
              </CommandItem>
              <CommandItem textValue="Inbox">
                <InboxIcon />
                <span>Inbox</span>
                <CommandShortcut>⌘I</CommandShortcut>
              </CommandItem>
              <CommandItem textValue="文档">
                <FileTextIcon />
                <span>文档</span>
                <CommandShortcut>⌘D</CommandShortcut>
              </CommandItem>
              <CommandItem textValue="Folders">
                <FolderIcon />
                <span>Folders</span>
                <CommandShortcut>⌘F</CommandShortcut>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="操作栏">
              <CommandItem textValue="新建文件">
                <PlusIcon />
                <span>新建文件</span>
                <CommandShortcut>⌘N</CommandShortcut>
              </CommandItem>
              <CommandItem textValue="New Folder">
                <FolderPlusIcon />
                <span>New Folder</span>
                <CommandShortcut>⇧⌘N</CommandShortcut>
              </CommandItem>
              <CommandItem textValue="复制">
                <CopyIcon />
                <span>复制</span>
                <CommandShortcut>⌘C</CommandShortcut>
              </CommandItem>
              <CommandItem textValue="剪切">
                <ScissorsIcon />
                <span>剪切</span>
                <CommandShortcut>⌘X</CommandShortcut>
              </CommandItem>
              <CommandItem textValue="粘贴">
                <ClipboardPasteIcon />
                <span>粘贴</span>
                <CommandShortcut>⌘V</CommandShortcut>
              </CommandItem>
              <CommandItem textValue="删除">
                <TrashIcon />
                <span>删除</span>
                <CommandShortcut>⌫</CommandShortcut>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="视图">
              <CommandItem textValue="Grid View">
                <LayoutGridIcon />
                <span>Grid View</span>
              </CommandItem>
              <CommandItem textValue="List View">
                <ListIcon />
                <span>List View</span>
              </CommandItem>
              <CommandItem textValue="Zoom In">
                <ZoomInIcon />
                <span>Zoom In</span>
                <CommandShortcut>⌘+</CommandShortcut>
              </CommandItem>
              <CommandItem textValue="Zoom Out">
                <ZoomOutIcon />
                <span>Zoom Out</span>
                <CommandShortcut>⌘-</CommandShortcut>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="账户">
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
              <CommandItem textValue="通知">
                <BellIcon />
                <span>通知</span>
              </CommandItem>
              <CommandItem textValue="Help & Support">
                <HelpCircleIcon />
                <span>Help & Support</span>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Tools">
              <CommandItem textValue="计算器">
                <CalculatorIcon />
                <span>计算器</span>
              </CommandItem>
              <CommandItem textValue="日历">
                <CalendarIcon />
                <span>日历</span>
              </CommandItem>
              <CommandItem textValue="Image Editor">
                <ImageIcon />
                <span>Image Editor</span>
              </CommandItem>
              <CommandItem textValue="Code Editor">
                <CodeIcon />
                <span>Code Editor</span>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </div>
  )
}
