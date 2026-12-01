// Adapted from shadcn/ui (MIT), snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
// Original composition retained; HDesign tokens, Chinese copy and Tabler icons.
"use client"

import * as React from "react"
import { IconBook as BookOpen, IconRobot as Bot, IconCommand as Command, IconFrame as Frame, IconLifebuoy as LifeBuoy, IconMap as Map, IconChartPie as PieChart, IconSend as Send, IconAdjustments as Settings2, IconTerminal2 as SquareTerminal } from "@tabler/icons-react"

import { NavMain } from "./nav-main"
import { NavProjects } from "./nav-projects"
import { NavSecondary } from "./nav-secondary"
import { NavUser } from "./nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "../../ui/sidebar"

const data = {
  user: {
    name: "设计师",
    email: "m@example.com",
    avatar: "/assets/hdesign-avatar.svg",
  },
  navMain: [
    {
      title: "工作区",
      url: "#",
      icon: SquareTerminal,
      isActive: true,
      items: [
        {
          title: "历史记录",
          url: "#",
        },
        {
          title: "已收藏",
          url: "#",
        },
        {
          title: "设置",
          url: "#",
        },
      ],
    },
    {
      title: "模型",
      url: "#",
      icon: Bot,
      items: [
        {
          title: "Genesis",
          url: "#",
        },
        {
          title: "Explorer",
          url: "#",
        },
        {
          title: "Quantum",
          url: "#",
        },
      ],
    },
    {
      title: "文档",
      url: "#",
      icon: BookOpen,
      items: [
        {
          title: "介绍",
          url: "#",
        },
        {
          title: "开始使用",
          url: "#",
        },
        {
          title: "教程",
          url: "#",
        },
        {
          title: "更新日志",
          url: "#",
        },
      ],
    },
    {
      title: "设置",
      url: "#",
      icon: Settings2,
      items: [
        {
          title: "通用",
          url: "#",
        },
        {
          title: "团队",
          url: "#",
        },
        {
          title: "账单",
          url: "#",
        },
        {
          title: "用量限制",
          url: "#",
        },
      ],
    },
  ],
  navSecondary: [
    {
      title: "支持",
      url: "#",
      icon: LifeBuoy,
    },
    {
      title: "反馈",
      url: "#",
      icon: Send,
    },
  ],
  projects: [
    {
      name: "设计工程",
      url: "#",
      icon: Frame,
    },
    {
      name: "销售与营销",
      url: "#",
      icon: PieChart,
    },
    {
      name: "旅行",
      url: "#",
      icon: Map,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar
      className="top-(--header-height) h-[calc(100svh-var(--header-height))]!"
      {...props}
    >
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="#">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                  <Command className="size-4" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">HDesign</span>
                  <span className="truncate text-xs">企业版</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavProjects projects={data.projects} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}
