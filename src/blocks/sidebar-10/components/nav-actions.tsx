// Adapted from shadcn/ui (MIT), snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
// Original composition retained; HDesign tokens, Chinese copy and Tabler icons.
"use client"

import * as React from "react"
import { IconArrowDown as ArrowDown, IconArrowUp as ArrowUp, IconBell as Bell, IconCopy as Copy, IconCornerUpLeft as CornerUpLeft, IconCornerUpRight as CornerUpRight, IconFileText as FileText, IconLayoutGrid as GalleryVerticalEnd, IconChartLine as LineChart, IconLink as Link, IconDots as MoreHorizontal, IconAdjustments as Settings2, IconStar as Star, IconTrash as Trash, IconTrash as Trash2 } from "@tabler/icons-react"

import { Button } from "../../ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../../ui/popover"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "../../ui/sidebar"

const data = [
  [
    {
      label: "自定义页面",
      icon: Settings2,
    },
    {
      label: "转为知识库",
      icon: FileText,
    },
  ],
  [
    {
      label: "复制链接",
      icon: Link,
    },
    {
      label: "复制",
      icon: Copy,
    },
    {
      label: "移动到",
      icon: CornerUpRight,
    },
    {
      label: "移至回收站",
      icon: Trash2,
    },
  ],
  [
    {
      label: "撤销",
      icon: CornerUpLeft,
    },
    {
      label: "查看分析",
      icon: LineChart,
    },
    {
      label: "版本历史",
      icon: GalleryVerticalEnd,
    },
    {
      label: "显示删除的页面",
      icon: Trash,
    },
    {
      label: "通知",
      icon: Bell,
    },
  ],
  [
    {
      label: "导入",
      icon: ArrowUp,
    },
    {
      label: "导出",
      icon: ArrowDown,
    },
  ],
]

export function NavActions() {
  const [isOpen, setIsOpen] = React.useState(false)

  React.useEffect(() => {
    setIsOpen(true)
  }, [])

  return (
    <div className="flex items-center gap-2 text-sm">
      <div className="hidden font-medium text-muted-foreground md:inline-block">
        Edit Oct 08
      </div>
      <Button variant="ghost" size="icon" className="h-7 w-7">
        <Star />
      </Button>
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 data-[state=open]:bg-accent"
          >
            <MoreHorizontal />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className="w-56 overflow-hidden rounded-lg p-0"
          align="end"
        >
          <Sidebar collapsible="none" className="bg-transparent">
            <SidebarContent>
              {data.map((group, index) => (
                <SidebarGroup key={index} className="border-b last:border-none">
                  <SidebarGroupContent className="gap-0">
                    <SidebarMenu>
                      {group.map((item, index) => (
                        <SidebarMenuItem key={index}>
                          <SidebarMenuButton>
                            <item.icon /> <span>{item.label}</span>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      ))}
                    </SidebarMenu>
                  </SidebarGroupContent>
                </SidebarGroup>
              ))}
            </SidebarContent>
          </Sidebar>
        </PopoverContent>
      </Popover>
    </div>
  )
}
