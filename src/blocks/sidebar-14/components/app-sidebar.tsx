// Adapted from shadcn/ui (MIT), snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
// Original composition retained; HDesign tokens, Chinese copy and Tabler icons.
import * as React from "react"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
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
    <Sidebar {...props}>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>目录</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {data.navMain.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url} className="font-medium">
                      {item.title}
                    </a>
                  </SidebarMenuButton>
                  {item.items?.length ? (
                    <SidebarMenuSub>
                      {item.items.map((item) => (
                        <SidebarMenuSubItem key={item.title}>
                          <SidebarMenuSubButton
                            asChild
                            isActive={item.isActive}
                          >
                            <a href={item.url}>{item.title}</a>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  ) : null}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}
