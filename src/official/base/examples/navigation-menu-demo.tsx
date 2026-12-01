// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
"use client"

import * as React from "react"
import Link from "../../shared/link"
import { IconAlertCircle as CircleAlertIcon, IconCircleCheck as CircleCheckIcon, IconCircleDashed as CircleDashedIcon } from "@tabler/icons-react"

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "../ui/navigation-menu"

const components: { title: string; href: string; description: string }[] = [
  {
    title: "警告对话框",
    href: "/docs/components/base/alert-dialog",
    description:
      "显示重要信息并等待用户响应的模态对话框。",
  },
  {
    title: "悬停卡片",
    href: "/docs/components/base/hover-card",
    description:
      "悬停链接时预览其相关内容。",
  },
  {
    title: "进度",
    href: "/docs/components/base/progress",
    description:
      "使用进度指示器显示任务的完成情况。",
  },
  {
    title: "滚动区域",
    href: "/docs/components/base/scroll-area",
    description: "在视觉或语义上分隔不同内容。",
  },
  {
    title: "选项卡",
    href: "/docs/components/base/tabs",
    description:
      "一组分层内容面板，同一时间显示一个面板。",
  },
  {
    title: "文字提示",
    href: "/docs/components/base/tooltip",
    description:
      "鼠标悬停或键盘聚焦时，显示相关说明的浮层。",
  },
]

export default function NavigationMenuDemo() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>开始使用</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="w-96">
              <ListItem href="/docs" title="介绍">
                使用 Tailwind CSS 构建的可复用组件。
              </ListItem>
              <ListItem href="/docs/installation" title="安装">
                安装依赖并组织应用结构。
              </ListItem>
              <ListItem href="/docs/components/base/typography" title="排版">
                标题、段落、列表等文本内容的排版。
              </ListItem>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem className="hidden md:flex">
          <NavigationMenuTrigger>组件</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[400px] gap-2 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
              {components.map((component) => (
                <ListItem
                  key={component.title}
                  title={component.title}
                  href={component.href}
                >
                  {component.description}
                </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>带图标</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[200px]">
              <li>
                <NavigationMenuLink
                  render={
                    <Link href="#" className="flex-row items-center gap-2" />
                  }
                >
                  <CircleAlertIcon />
                  Backlog
                </NavigationMenuLink>
                <NavigationMenuLink
                  render={
                    <Link href="#" className="flex-row items-center gap-2" />
                  }
                >
                  <CircleDashedIcon />
                  To Do
                </NavigationMenuLink>
                <NavigationMenuLink
                  render={
                    <Link href="#" className="flex-row items-center gap-2" />
                  }
                >
                  <CircleCheckIcon />
                  Done
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink
            render={<Link href="/docs" />}
            className={navigationMenuTriggerStyle()}
          >
            Docs
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}

function ListItem({
  title,
  children,
  href,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & { href: string }) {
  return (
    <li {...props}>
      <NavigationMenuLink render={<Link href={href} />}>
        <div className="flex flex-col gap-1 text-sm">
          <div className="leading-none font-medium">{title}</div>
          <div className="line-clamp-2 text-muted-foreground">{children}</div>
        </div>
      </NavigationMenuLink>
    </li>
  )
}
