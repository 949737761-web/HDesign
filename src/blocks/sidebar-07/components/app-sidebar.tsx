// Adapted from shadcn/ui (MIT), snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
// Original composition retained; HDesign tokens, Chinese copy and Tabler icons.
"use client"

import * as React from "react"
import { IconWaveSine as AudioWaveform, IconBook as BookOpen, IconRobot as Bot, IconCommand as Command, IconFrame as Frame, IconLayoutGrid as GalleryVerticalEnd, IconMap as Map, IconChartPie as PieChart, IconAdjustments as Settings2, IconTerminal2 as SquareTerminal } from "@tabler/icons-react"

import { NavMain } from "./nav-main"
import { NavProjects } from "./nav-projects"
import { NavUser } from "./nav-user"
import { TeamSwitcher } from "./team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "../../ui/sidebar"

// This is sample data.
const data = {
  user: {
    name: "设计师",
    email: "m@example.com",
    avatar: "/assets/hdesign-avatar.svg",
  },
  teams: [
    {
      name: "HDesign",
      logo: GalleryVerticalEnd,
      plan: "企业版",
    },
    {
      name: "设计团队",
      logo: AudioWaveform,
      plan: "团队版",
    },
    {
      name: "个人空间",
      logo: Command,
      plan: "免费版",
    },
  ],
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
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavProjects projects={data.projects} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
