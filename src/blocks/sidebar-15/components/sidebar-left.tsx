// Adapted from shadcn/ui (MIT), snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
// Original composition retained; HDesign tokens, Chinese copy and Tabler icons.
"use client"

import * as React from "react"
import { IconWaveSine as AudioWaveform, IconLayoutGrid as Blocks, IconCalendar as Calendar, IconCommand as Command, IconHome as Home, IconInbox as Inbox, IconHelpCircle as MessageCircleQuestion, IconSearch as Search, IconAdjustments as Settings2, IconSparkles as Sparkles, IconTrash as Trash2 } from "@tabler/icons-react"

import { NavFavorites } from "./nav-favorites"
import { NavMain } from "./nav-main"
import { NavSecondary } from "./nav-secondary"
import { NavWorkspaces } from "./nav-workspaces"
import { TeamSwitcher } from "./team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarRail,
} from "../../ui/sidebar"

// This is sample data.
const data = {
  teams: [
    {
      name: "HDesign",
      logo: Command,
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
      title: "搜索",
      url: "#",
      icon: Search,
    },
    {
      title: "询问 AI",
      url: "#",
      icon: Sparkles,
    },
    {
      title: "首页",
      url: "#",
      icon: Home,
      isActive: true,
    },
    {
      title: "收件箱",
      url: "#",
      icon: Inbox,
      badge: "10",
    },
  ],
  navSecondary: [
    {
      title: "日历",
      url: "#",
      icon: Calendar,
    },
    {
      title: "设置",
      url: "#",
      icon: Settings2,
    },
    {
      title: "模板",
      url: "#",
      icon: Blocks,
    },
    {
      title: "回收站",
      url: "#",
      icon: Trash2,
    },
    {
      title: "帮助",
      url: "#",
      icon: MessageCircleQuestion,
    },
  ],
  favorites: [
    {
      name: "项目管理与任务跟踪",
      url: "#",
      emoji: "📊",
    },
    {
      name: "家庭食谱与膳食计划",
      url: "#",
      emoji: "🍳",
    },
    {
      name: "健身与锻炼计划",
      url: "#",
      emoji: "💪",
    },
    {
      name: "读书笔记与书单",
      url: "#",
      emoji: "📚",
    },
    {
      name: "园艺与植物养护",
      url: "#",
      emoji: "🌱",
    },
    {
      name: "语言学习进度与资源",
      url: "#",
      emoji: "🗣️",
    },
    {
      name: "家装构想与预算",
      url: "#",
      emoji: "🏠",
    },
    {
      name: "个人财务与投资",
      url: "#",
      emoji: "💰",
    },
    {
      name: "影视清单与评论",
      url: "#",
      emoji: "🎬",
    },
    {
      name: "日常习惯与目标",
      url: "#",
      emoji: "✅",
    },
  ],
  workspaces: [
    {
      name: "个人事务管理",
      emoji: "🏠",
      pages: [
        {
          name: "日记与反思",
          url: "#",
          emoji: "📔",
        },
        {
          name: "健康记录",
          url: "#",
          emoji: "🍏",
        },
        {
          name: "成长与学习目标",
          url: "#",
          emoji: "🌟",
        },
      ],
    },
    {
      name: "职业发展",
      emoji: "💼",
      pages: [
        {
          name: "职业目标与里程碑",
          url: "#",
          emoji: "🎯",
        },
        {
          name: "技能与培训记录",
          url: "#",
          emoji: "🧠",
        },
        {
          name: "人脉与活动",
          url: "#",
          emoji: "🤝",
        },
      ],
    },
    {
      name: "创意项目",
      emoji: "🎨",
      pages: [
        {
          name: "写作构思与故事大纲",
          url: "#",
          emoji: "✍️",
        },
        {
          name: "艺术与设计作品集",
          url: "#",
          emoji: "🖼️",
        },
        {
          name: "音乐创作与练习记录",
          url: "#",
          emoji: "🎵",
        },
      ],
    },
    {
      name: "家庭管理",
      emoji: "🏡",
      pages: [
        {
          name: "家庭预算与开支",
          url: "#",
          emoji: "💰",
        },
        {
          name: "家庭维护任务",
          url: "#",
          emoji: "🔧",
        },
        {
          name: "家庭日历与活动",
          url: "#",
          emoji: "📅",
        },
      ],
    },
    {
      name: "旅行与探索",
      emoji: "🧳",
      pages: [
        {
          name: "旅行计划与行程",
          url: "#",
          emoji: "🗺️",
        },
        {
          name: "旅行愿望清单",
          url: "#",
          emoji: "🌎",
        },
        {
          name: "旅行日记与相册",
          url: "#",
          emoji: "📸",
        },
      ],
    },
  ],
}

export function SidebarLeft({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar className="border-r-0" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
        <NavMain items={data.navMain} />
      </SidebarHeader>
      <SidebarContent>
        <NavFavorites favorites={data.favorites} />
        <NavWorkspaces workspaces={data.workspaces} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}
