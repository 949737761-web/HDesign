// Adapted from shadcn/ui (MIT), snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
// Original composition retained; HDesign tokens, Chinese copy and Tabler icons.
"use client"

import * as React from "react"
import { IconArchiveOff as ArchiveX, IconCommand as Command, IconFile as File, IconInbox as Inbox, IconSend as Send, IconTrash as Trash2 } from "@tabler/icons-react"

import { NavUser } from "./nav-user"
import { Label } from "../../ui/label"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarInput,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "../../ui/sidebar"
import { Switch } from "../../ui/switch"

// This is sample data
const data = {
  user: {
    name: "设计师",
    email: "m@example.com",
    avatar: "/assets/hdesign-avatar.svg",
  },
  navMain: [
    {
      title: "收件箱",
      url: "#",
      icon: Inbox,
      isActive: true,
    },
    {
      title: "草稿",
      url: "#",
      icon: File,
      isActive: false,
    },
    {
      title: "已发送",
      url: "#",
      icon: Send,
      isActive: false,
    },
    {
      title: "垃圾邮件",
      url: "#",
      icon: ArchiveX,
      isActive: false,
    },
    {
      title: "回收站",
      url: "#",
      icon: Trash2,
      isActive: false,
    },
  ],
  mails: [
    {
      name: "William Smith",
      email: "williamsmith@example.com",
      subject: "明日会议",
      date: "09:34 AM",
      teaser:
        "大家好，提醒大家明天上午 10 点开会。\n请提前准备各自的项目进展。",
    },
    {
      name: "Alice Smith",
      email: "alicesmith@example.com",
      subject: "回复：项目进展",
      date: "昨天",
      teaser:
        "感谢更新，目前的进展很好。\n我们约个时间讨论下一步安排。",
    },
    {
      name: "Bob Johnson",
      email: "bobjohnson@example.com",
      subject: "周末计划",
      date: "2 天前",
      teaser:
        "大家好，这个周末想组织一次团队出游。\n你们更想去徒步还是海边？",
    },
    {
      name: "Emily Davis",
      email: "emilydavis@example.com",
      subject: "回复：预算问题",
      date: "2 天前",
      teaser:
        "我已查看你发来的预算数据。\n可以约个简短会议讨论可能的调整吗？",
    },
    {
      name: "Michael Wilson",
      email: "michaelwilson@example.com",
      subject: "重要通知",
      date: "1 周前",
      teaser:
        "请参加本周五下午 3 点的全体会议。\n我们将分享有关团队未来发展的新消息。",
    },
    {
      name: "Sarah Brown",
      email: "sarahbrown@example.com",
      subject: "回复：提案反馈",
      date: "1 周前",
      teaser:
        "感谢发来提案，我已阅读并有一些想法。\n可以安排会议详细讨论这些反馈吗？",
    },
    {
      name: "David Lee",
      email: "davidlee@example.com",
      subject: "新项目构想",
      date: "1 周前",
      teaser:
        "最近想到一个有趣的项目构想。\n本周有时间讨论它的价值和可行性吗？",
    },
    {
      name: "Olivia Wilson",
      email: "oliviawilson@example.com",
      subject: "休假安排",
      date: "1 周前",
      teaser:
        "提前告知，我下个月计划休假两周。\n离开前会更新并交接好所有项目。",
    },
    {
      name: "James Martin",
      email: "jamesmartin@example.com",
      subject: "回复：会议报名",
      date: "1 周前",
      teaser:
        "我已完成即将举行的技术会议报名。\n如需补充任何信息，请告知。",
    },
    {
      name: "Sophia White",
      email: "sophiawhite@example.com",
      subject: "团队聚餐",
      date: "1 周前",
      teaser:
        "为庆祝近期项目顺利完成，计划组织团队聚餐。\n下周五晚上方便吗？请告知时间和用餐偏好。",
    },
  ].map((mail, index) => ({ ...mail, unread: index % 3 === 0 })),
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  // Note: I'm using state to show active item.
  // IRL you should use the url/router.
  const [activeItem, setActiveItem] = React.useState(data.navMain[0])
  const [mails, setMails] = React.useState(data.mails)
  const [query, setQuery] = React.useState("")
  const [unreadOnly, setUnreadOnly] = React.useState(false)
  const visibleMails = mails.filter(mail => (!unreadOnly || mail.unread) && [mail.name, mail.email, mail.subject, mail.teaser].some(text => text.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())))
  const { setOpen } = useSidebar()

  return (
    <Sidebar
      collapsible="icon"
      className="overflow-hidden *:data-[sidebar=sidebar]:flex-row"
      {...props}
    >
      {/* This is the first sidebar */}
      {/* We disable collapsible and adjust width to icon. */}
      {/* This will make the sidebar appear as icons. */}
      <Sidebar
        collapsible="none"
        className="w-[calc(var(--sidebar-width-icon)+1px)]! border-r"
      >
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg" asChild className="md:h-8 md:p-0">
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
          <SidebarGroup>
            <SidebarGroupContent className="px-1.5 md:px-0">
              <SidebarMenu>
                {data.navMain.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      tooltip={{
                        children: item.title,
                        hidden: false,
                      }}
                      onClick={() => {
                        setActiveItem(item)
                        const mail = [...data.mails].sort(() => Math.random() - 0.5)
                        setMails(
                          mail.slice(
                            0,
                            Math.max(5, Math.floor(Math.random() * 10) + 1)
                          )
                        )
                        setOpen(true)
                      }}
                      isActive={activeItem?.title === item.title}
                      className="px-2.5 md:px-2"
                    >
                      <item.icon />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <NavUser user={data.user} />
        </SidebarFooter>
      </Sidebar>

      {/* This is the second sidebar */}
      {/* We disable collapsible and let it fill remaining space */}
      <Sidebar collapsible="none" className="hidden flex-1 md:flex">
        <SidebarHeader className="gap-3.5 border-b p-4">
          <div className="flex w-full items-center justify-between">
            <div className="text-base font-medium text-foreground">
              {activeItem?.title}
            </div>
            <Label className="flex items-center gap-2 text-sm">
              <span>未读</span>
              <Switch className="shadow-none" checked={unreadOnly} onCheckedChange={setUnreadOnly} />
            </Label>
          </div>
          <SidebarInput placeholder="搜索邮件…" aria-label="搜索邮件" value={query} onChange={event => setQuery(event.target.value)} />
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup className="px-0">
            <SidebarGroupContent>
              {visibleMails.length === 0 && <p role="status" className="p-4 text-sm text-muted-foreground">没有匹配的邮件。</p>}
              {visibleMails.map((mail) => (
                <a
                  href="#"
                  key={mail.email}
                  className="flex flex-col items-start gap-2 border-b p-4 text-sm leading-tight whitespace-nowrap last:border-b-0 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                >
                  <div className="flex w-full items-center gap-2">
                    <span>{mail.name}</span>{" "}
                    <span className="ml-auto text-xs">{mail.date}</span>
                  </div>
                  <span className="font-medium">{mail.subject}</span>
                  <span className="line-clamp-2 w-[260px] text-xs whitespace-break-spaces">
                    {mail.teaser}
                  </span>
                </a>
              ))}
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </Sidebar>
  )
}
