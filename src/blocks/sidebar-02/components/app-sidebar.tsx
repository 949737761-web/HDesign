// Adapted from shadcn/ui (MIT), snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
// Original composition retained; HDesign tokens, Chinese copy and Tabler icons.
import * as React from "react"
import { IconChevronRight as ChevronRight } from "@tabler/icons-react"

import { SearchForm } from "./search-form"
import { VersionSwitcher } from "./version-switcher"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../../ui/collapsible"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "../../ui/sidebar"

// This is sample data.
const data = {
  versions: ["1.0.1", "1.1.0-alpha", "2.0.0-beta1"],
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
      <SidebarHeader>
        <VersionSwitcher
          versions={data.versions}
          defaultVersion={data.versions[0]}
        />
        <SearchForm />
      </SidebarHeader>
      <SidebarContent className="gap-0">
        {/* We create a collapsible SidebarGroup for each parent. */}
        {data.navMain.map((item) => (
          <Collapsible
            key={item.title}
            title={item.title}
            defaultOpen
            className="group/collapsible"
          >
            <SidebarGroup>
              <SidebarGroupLabel
                asChild
                className="group/label text-sm text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              >
                <CollapsibleTrigger>
                  {item.title}{" "}
                  <ChevronRight className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90" />
                </CollapsibleTrigger>
              </SidebarGroupLabel>
              <CollapsibleContent>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {item.items.map((item) => (
                      <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton asChild isActive={item.isActive}>
                          <a href={item.url}>{item.title}</a>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </CollapsibleContent>
            </SidebarGroup>
          </Collapsible>
        ))}
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}
