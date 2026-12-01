// Adapted from shadcn/ui (MIT), snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
// Original composition retained; HDesign tokens, Chinese copy and Tabler icons.
import * as React from "react"
import { IconLayoutGrid as GalleryVerticalEnd } from "@tabler/icons-react"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "../../ui/sidebar"

// This is sample data.
const data = {
  navMain: [
    {
      title: "快速开始",
      url: "#",
      items: [
        {
          title: "安装",
          url: "#",
        },
        {
          title: "项目结构",
          url: "#",
        },
      ],
    },
    {
      title: "构建你的应用",
      url: "#",
      items: [
        {
          title: "路由",
          url: "#",
        },
        {
          title: "数据获取",
          url: "#",
          isActive: true,
        },
        {
          title: "渲染",
          url: "#",
        },
        {
          title: "缓存",
          url: "#",
        },
        {
          title: "样式",
          url: "#",
        },
        {
          title: "优化",
          url: "#",
        },
        {
          title: "配置",
          url: "#",
        },
        {
          title: "测试",
          url: "#",
        },
        {
          title: "身份认证",
          url: "#",
        },
        {
          title: "部署",
          url: "#",
        },
        {
          title: "升级",
          url: "#",
        },
        {
          title: "示例",
          url: "#",
        },
      ],
    },
    {
      title: "API 参考",
      url: "#",
      items: [
        {
          title: "组件",
          url: "#",
        },
        {
          title: "文件约定",
          url: "#",
        },
        {
          title: "函数",
          url: "#",
        },
        {
          title: "next.config.js Options",
          url: "#",
        },
        {
          title: "CLI",
          url: "#",
        },
        {
          title: "Edge Runtime",
          url: "#",
        },
      ],
    },
    {
      title: "架构",
      url: "#",
      items: [
        {
          title: "无障碍",
          url: "#",
        },
        {
          title: "Fast Refresh",
          url: "#",
        },
        {
          title: "Next.js Compiler",
          url: "#",
        },
        {
          title: "支持的浏览器",
          url: "#",
        },
        {
          title: "Turbopack",
          url: "#",
        },
      ],
    },
    {
      title: "社区",
      url: "#",
      items: [
        {
          title: "贡献指南",
          url: "#",
        },
      ],
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar variant="floating" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="#">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                  <GalleryVerticalEnd className="size-4" />
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-medium">文档</span>
                  <span className="">v1.0.0</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu className="gap-2">
            {data.navMain.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton asChild>
                  <a href={item.url} className="font-medium">
                    {item.title}
                  </a>
                </SidebarMenuButton>
                {item.items?.length ? (
                  <SidebarMenuSub className="ml-0 border-l-0 px-1.5">
                    {item.items.map((item) => (
                      <SidebarMenuSubItem key={item.title}>
                        <SidebarMenuSubButton asChild isActive={item.isActive}>
                          <a href={item.url}>{item.title}</a>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                ) : null}
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}
