import fs from "node:fs"
import path from "node:path"
import ts from "typescript"
import { enhanceWorkspace } from "./workspace-block-enhancements.mjs"

const root = process.cwd()
const upstream = path.join(root, "vendor/shadcn-ui/apps/v4/registry/new-york-v4")
const snapshot = "b4a618b97e35f5dadf3a00d51f410c84a2567d4d"
const header = `// Adapted from shadcn/ui (MIT), snapshot ${snapshot}.\n// Original composition retained; HDesign tokens, Chinese copy and Tabler icons.\n`
const iconMap = {
  ArchiveX: "IconArchiveOff", ArrowDown: "IconArrowDown", ArrowLeft: "IconArrowLeft", ArrowRight: "IconArrowRight", ArrowUp: "IconArrowUp", ArrowUpRight: "IconArrowUpRight", AudioWaveform: "IconWaveSine", BadgeCheck: "IconRosetteDiscountCheck", Bell: "IconBell", Blocks: "IconLayoutGrid", BookOpen: "IconBook", Bot: "IconRobot", Calendar: "IconCalendar", Check: "IconCheck", ChevronDown: "IconChevronDown", ChevronLeft: "IconChevronLeft", ChevronRight: "IconChevronRight", ChevronUp: "IconChevronUp", ChevronsUpDown: "IconSelector", CircleCheck: "IconCircleCheck", Circle: "IconCircle", Command: "IconCommand", Copy: "IconCopy", CornerUpLeft: "IconCornerUpLeft", CornerUpRight: "IconCornerUpRight", CreditCard: "IconCreditCard", File: "IconFile", FileText: "IconFileText", Folder: "IconFolder", Forward: "IconArrowForward", Frame: "IconFrame", GalleryVerticalEnd: "IconLayoutGrid", Globe: "IconWorld", GripVertical: "IconGripVertical", Home: "IconHome", Inbox: "IconInbox", Info: "IconInfoCircle", Keyboard: "IconKeyboard", LifeBuoy: "IconLifebuoy", LineChart: "IconChartLine", Link: "IconLink", Loader2: "IconLoader2", Lock: "IconLock", LogOut: "IconLogout", Map: "IconMap", Menu: "IconMenu2", MessageCircle: "IconMessageCircle", MessageCircleQuestion: "IconHelpCircle", Minus: "IconMinus", MoreHorizontal: "IconDots", OctagonX: "IconOctagonX", Paintbrush: "IconBrush", PanelLeft: "IconLayoutSidebar", PieChart: "IconChartPie", Plus: "IconPlus", Search: "IconSearch", Send: "IconSend", Settings: "IconSettings", Settings2: "IconAdjustments", Share: "IconShare", Sidebar: "IconLayoutSidebar", Sparkles: "IconSparkles", SquareTerminal: "IconTerminal2", Star: "IconStar", StarOff: "IconStarOff", Trash: "IconTrash", Trash2: "IconTrash", TriangleAlert: "IconAlertTriangle", Video: "IconVideo", X: "IconX",
}
// Tabler's installed set provides CircleX for the corresponding error glyph.
iconMap.OctagonX = "IconCircleX"
const translations = {
  "Executive Summary": "执行摘要", "Technical Approach": "技术方案", "Open": "打开", "Select a value": "选择时间范围", "Edit Oct 08": "10 月 8 日编辑", "Today": "今天", "Type to search...": "输入以搜索…",
  "Meeting Tomorrow": "明日会议", "Re: Project Update": "回复：项目进展", "Weekend Plans": "周末计划", "Re: Question about Budget": "回复：预算问题", "Important Announcement": "重要通知", "Re: Feedback on Proposal": "回复：提案反馈", "New Project Idea": "新项目构想", "Vacation Plans": "休假安排", "Re: Conference Registration": "回复：会议报名", "Team Dinner": "团队聚餐", "Yesterday": "昨天", "2 days ago": "2 天前", "1 week ago": "1 周前",
  "Hi team, just a reminder about our meeting tomorrow at 10 AM.\nPlease come prepared with your project updates.": "大家好，提醒大家明天上午 10 点开会。\n请提前准备各自的项目进展。",
  "Thanks for the update. The progress looks great so far.\nLet's schedule a call to discuss the next steps.": "感谢更新，目前的进展很好。\n我们约个时间讨论下一步安排。",
  "Hey everyone! I'm thinking of organizing a team outing this weekend.\nWould you be interested in a hiking trip or a beach day?": "大家好，这个周末想组织一次团队出游。\n你们更想去徒步还是海边？",
  "I've reviewed the budget numbers you sent over.\nCan we set up a quick call to discuss some potential adjustments?": "我已查看你发来的预算数据。\n可以约个简短会议讨论可能的调整吗？",
  "Please join us for an all-hands meeting this Friday at 3 PM.\nWe have some exciting news to share about the company's future.": "请参加本周五下午 3 点的全体会议。\n我们将分享有关团队未来发展的新消息。",
  "Thank you for sending over the proposal. I've reviewed it and have some thoughts.\nCould we schedule a meeting to discuss my feedback in detail?": "感谢发来提案，我已阅读并有一些想法。\n可以安排会议详细讨论这些反馈吗？",
  "I've been brainstorming and came up with an interesting project concept.\nDo you have time this week to discuss its potential impact and feasibility?": "最近想到一个有趣的项目构想。\n本周有时间讨论它的价值和可行性吗？",
  "Just a heads up that I'll be taking a two-week vacation next month.\nI'll make sure all my projects are up to date before I leave.": "提前告知，我下个月计划休假两周。\n离开前会更新并交接好所有项目。",
  "I've completed the registration for the upcoming tech conference.\nLet me know if you need any additional information from my end.": "我已完成即将举行的技术会议报名。\n如需补充任何信息，请告知。",
  "To celebrate our recent project success, I'd like to organize a team dinner.\nAre you available next Friday evening? Please let me know your preferences.": "为庆祝近期项目顺利完成，计划组织团队聚餐。\n下周五晚上方便吗？请告知时间和用餐偏好。",
  "Acme Inc": "HDesign", "Acme Inc.": "HDesign", "Acme Corp.": "设计团队", "Evil Corp.": "个人空间", shadcn: "设计师", "Enterprise": "企业版", "Startup": "团队版", "Free": "免费版", "Advanced": "高级", "Templates": "模板", "Prompts": "提示词", "Capabilities": "能力", "Lifecycle": "生命周期", "Architecture": "架构", "Active Proposals": "活跃提案", "Capture": "收集", "Files": "文件", "Share feedback": "分享反馈",
  "Dashboard": "仪表盘", "Quick Create": "快速创建", "Inbox": "收件箱", "Analytics": "分析", "Projects": "项目", "Team": "团队", "Data Library": "数据资料库", "Reports": "报告", "Word Assistant": "文档助手", "More": "更多", "Settings": "设置", "Get Help": "获取帮助", "Search": "搜索", "Documents": "文档", "Documentation": "文档", "Playground": "工作区", "History": "历史记录", "Starred": "已收藏", "Models": "模型", "Introduction": "介绍", "Get Started": "开始使用", "Getting Started": "快速开始", "Tutorials": "教程", "Changelog": "更新日志", "General": "通用", "Billing": "账单", "Limits": "用量限制", "Design Engineering": "设计工程", "Sales & Marketing": "销售与营销", "Travel": "旅行", "View Project": "查看项目", "Share Project": "分享项目", "Delete Project": "删除项目", "Platform": "平台", "Add team": "添加团队", "Teams": "团队", "Upgrade to Pro": "升级专业版", "Account": "账号", "Notifications": "通知", "Log out": "退出登录", "Toggle Sidebar": "切换侧边栏", "Sidebar": "侧边栏", "Displays the mobile sidebar.": "移动端侧边栏导航。",
  "Build Your Application": "构建你的应用", "Data Fetching": "数据获取", "Search the docs...": "搜索文档…", "Search documentation...": "搜索文档…", "Search for a file...": "搜索文件…", "Version": "版本", "Installation": "安装", "Project Structure": "项目结构", "Routing": "路由", "Rendering": "渲染", "Caching": "缓存", "Styling": "样式", "Optimizing": "优化", "Configuring": "配置", "Testing": "测试", "Authentication": "身份认证", "Deploying": "部署", "Upgrading": "升级", "API Reference": "API 参考", "Components": "组件", "File Conventions": "文件约定", "Functions": "函数", "Accessibility": "无障碍", "Community": "社区", "Contribution Guide": "贡献指南", "Supported Browsers": "支持的浏览器", "Navigation": "导航", "Examples": "示例", "Open in New Tab": "在新标签页打开", "View analytics": "查看分析", "Version History": "版本历史", "Archive": "归档", "Archived": "已归档", "Trash": "回收站", "Drafts": "草稿", "Sent": "已发送", "Junk": "垃圾邮件", "Unreads": "未读", "All Inboxes": "所有收件箱", "Show delete pages": "显示删除的页面", "My Calendars": "我的日历", "New Calendar": "新建日历", "Calendar": "日历", "Home": "首页", "Favorites": "收藏", "Workspaces": "工作空间", "Appearance": "外观", "Language & region": "语言与地区", "Connected accounts": "已连接的账号", "Privacy & visibility": "隐私与可见性", "Messages & media": "消息与媒体", "Audio & video": "音视频", "Personal Life Management": "个人事务管理", "Personal Growth & Learning Goals": "成长与学习目标", "Home Management": "家庭管理", "Professional Development": "职业发展", "Travel & Adventure": "旅行与探索", "Creative Projects": "创意项目", "Personal Finance & Investment Portfolio": "个人财务与投资", "Career Objectives & Milestones": "职业目标与里程碑", "Daily Habit Tracker & Goal Setting": "日常习惯与目标", "Fitness Tracker & Workout Routines": "健身与锻炼计划", "Book Notes & Reading List": "读书笔记与书单", "Language Learning Progress & Resources": "语言学习进度与资源", "Household Budget & Expense Tracking": "家庭预算与开支", "Home Maintenance Schedule & Tasks": "家庭维护任务", "Family Calendar & Event Planning": "家庭日历与活动", "Health & Wellness Tracker": "健康记录", "Family Recipe Collection & Meal Planning": "家庭食谱与膳食计划", "Project Management & Task Tracking": "项目管理与任务跟踪", "Skill Acquisition & Training Log": "技能与培训记录", "Networking Contacts & Events": "人脉与活动", "Travel Bucket List & Inspiration": "旅行愿望清单", "Trip Planning & Itineraries": "旅行计划与行程", "Travel Journal & Photo Gallery": "旅行日记与相册", "Art & Design Portfolio": "艺术与设计作品集", "Writing Ideas & Story Outlines": "写作构思与故事大纲", "Music Composition & Practice Log": "音乐创作与练习记录", "Movie & TV Show Watchlist with Reviews": "影视清单与评论", "Home Renovation Ideas & Budget Tracker": "家装构想与预算", "Sustainable Gardening Tips & Plant Care": "园艺与植物养护", "Daily Journal & Reflection": "日记与反思",
  "Total Revenue": "总收入", "New Customers": "新增客户", "Active Accounts": "活跃账号", "Growth Rate": "增长率", "Total Visitors": "访问总量", "Visitors": "访客", "Desktop": "桌面", "Mobile": "移动端", "Last 3 months": "最近 3 个月", "Last 30 days": "最近 30 天", "Last 7 days": "最近 7 天", "Trending up this month": "本月呈增长趋势", "Down 20% this period": "本周期下降 20%", "Acquisition needs attention": "需要关注获客情况", "Strong user retention": "用户留存稳定", "Engagement exceed targets": "参与度超过目标", "Steady performance increase": "表现持续提升", "Meets growth projections": "达到增长预期", "Visitors for the last 6 months": "最近 6 个月的访客", "Total for the last 3 months": "最近 3 个月合计", "Total for the last 30 days": "最近 3 个月合计", "Total for the last 7 days": "最近 7 天合计", "Select a time range": "选择时间范围", "Select a view": "选择视图", "View": "视图", "Outline": "大纲", "Past Performance": "历史表现", "Key Personnel": "关键成员", "Focus Documents": "重点文档", "Customize Columns": "自定义列", "Columns": "列", "Add Section": "添加章节", "Header": "标题", "Type": "类型", "Section Type": "类型", "Status": "状态", "Target": "目标", "Limit": "上限", "Reviewer": "审核人", "Rows per page": "每页行数", "Go to first page": "转到第一页", "Go to last page": "转到最后一页", "Go to next page": "转到下一页", "Go to previous page": "转到上一页", "Select all": "全选", "Select row": "选择行", "Drag to reorder": "拖动排序", "Open menu": "打开菜单", "Edit": "编辑", "Make a copy": "创建副本", "Favorite": "收藏", "Delete": "删除", "Duplicate": "复制", "No results.": "没有结果。", "Assign reviewer": "指定审核人", "Select a reviewer": "选择审核人", "Select a type": "选择类型", "Select a status": "选择状态", "Done": "已完成", "In Progress": "进行中", "In Process": "进行中", "Not Started": "未开始", "Submit": "提交", "Cancel": "取消", "Close": "关闭", "Cover Page": "封面", "Cover page": "封面", "Table of Contents": "目录", "Table of contents": "目录", "Executive summary": "执行摘要", "Technical approach": "技术方案", "Narrative": "正文", "Technical Content": "技术内容", "Technical content": "技术内容", "Plain language": "通俗说明", "Proposal": "提案", "Design": "设计", "Other": "其他", "About": "关于", "Support": "支持", "Feedback": "反馈", "Remove from Favorites": "取消收藏", "Copy Link": "复制链接", "Share": "分享", "Move to": "移动到", "Move to Trash": "移至回收站", "Export": "导出", "Import": "导入", "Customize Page": "自定义页面", "Turn into wiki": "转为知识库", "Undo": "撤销", "Mark as read": "标为已读", "Help": "帮助", "Search...": "搜索…", "Search mail...": "搜索邮件…", "Search emails...": "搜索邮件…", "Toggle": "切换", "Subscribe to our newsletter": "订阅更新", "Opt-in to receive updates and news about the sidebar.": "订阅侧边栏的更新和通知。", "Subscribe": "订阅", "Email": "邮箱", "Ask AI": "询问 AI", "Open Dialog": "打开对话框", "Customize your settings here.": "在这里自定义设置。", "Showing total visitors for the last 6 months": "展示最近 6 个月的访问总量", "Trending up by 5.2% this month": "本月增长 5.2%", "Showing total visitors for the last 6 months. This is just some random text to test the layout. It spans multiple lines and should wrap around.": "展示最近 6 个月的访问总量。这是一段用于验证布局的说明文字，会在较窄宽度下自动换行。", "row(s) selected.": "行已选中。", "January": "一月", "February": "二月", "March": "三月", "April": "四月", "May": "五月", "June": "六月",
}

function write(relative, content) {
  const target = path.join(root, relative)
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(target, content)
}
function localize(source) {
  const ast = ts.createSourceFile("component.tsx", source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
  const edits = []
  function visit(node) {
    if (ts.isStringLiteral(node) && translations[node.text]) edits.push({ start: node.getStart(ast), end: node.end, value: JSON.stringify(translations[node.text]) })
    else if (ts.isJsxText(node)) {
      const value = source.slice(node.pos, node.end)
      const translated = translations[value.trim()]
      if (translated) edits.push({ start: node.pos, end: node.end, value: value.replace(value.trim(), translated) })
    }
    ts.forEachChild(node, visit)
  }
  visit(ast)
  for (const edit of edits.sort((a, b) => b.start - a.start)) source = source.slice(0, edit.start) + edit.value + source.slice(edit.end)
  return source
}
function adapt(source, relative, translate = true) {
  source = source.replace(/from "@\/(?:registry\/new-york-v4\/)?(ui|blocks|hooks|lib)\/([^"]+)"/g, (_, kind, file) => {
    const target = kind === "lib" ? `src/lib/${file}` : kind === "hooks" ? `src/blocks/hooks/${file}` : `src/blocks/${kind === "ui" ? "ui/" : ""}${file}`
    let result = path.relative(path.dirname(relative), target).replaceAll("\\", "/")
    if (!result.startsWith(".")) result = `./${result}`
    return `from "${result}"`
  })
  source = source.replace(/import\s+\{([^}]+)\}\s+from "lucide-react"/g, (_, list) => {
    const items = list.split(",").map(part => part.trim()).filter(Boolean).map(part => {
      if (part === "type LucideIcon") return "type Icon as LucideIcon"
      const [name, local = name] = part.split(/\s+as\s+/)
      const target = iconMap[name.replace(/Icon$/, "")]
      if (!target) throw new Error(`Missing Tabler mapping: ${name} in ${relative}`)
      return `${target} as ${local}`
    })
    return `import { ${items.join(", ")} } from "@tabler/icons-react"`
  })
  source = source.replaceAll("/avatars/shadcn.jpg", "/assets/hdesign-avatar.svg")
  if (relative === "src/blocks/ui/calendar.tsx") {
    source = source.replace(
      'import { Button, buttonVariants } from "./button"',
      'import { Button, buttonVariants } from "./button"\nimport { zhCN } from "date-fns/locale/zh-CN"'
    )
    source = source.replace('      showOutsideDays={showOutsideDays}\n', '      showOutsideDays={showOutsideDays}\n      locale={zhCN}\n')
    source = source.replace(
      '      formatters={{\n        formatMonthDropdown:',
      '      formatters={{\n        formatCaption: (date) => date.toLocaleString("zh-CN", { year: "numeric", month: "long" }),\n        formatMonthDropdown:'
    )
  }
  if (relative.endsWith("sidebar-12/page.tsx")) source = source.replaceAll("October 2024", "2024 年 10 月")
  if (translate) source = localize(source)
  return header + source
}
const registry = JSON.parse(fs.readFileSync(path.join(root, "registry/registry.json"), "utf8"))
const catalog = JSON.parse(fs.readFileSync(path.join(root, "src/blocks/catalog.json"), "utf8"))
const authItem = { name: "auth-http", title: "HTTP 认证接入", type: "registry:lib", files: ["http-auth.ts", "auth-form-boundary.tsx", "auth.css"].map(file => ({ path: `src/auth/${file}`, type: "registry:lib" })), meta: { configuredBackendRequired: true } }
const authIndex = registry.items.findIndex(item => item.name === "auth-http")
if (authIndex >= 0) registry.items[authIndex] = authItem
else registry.items.push(authItem)
const uiFiles = fs.readdirSync(path.join(upstream, "ui")).filter(file => file.endsWith(".tsx") && !file.startsWith("_"))
const dependencies = new Set(["tailwindcss", "@tailwindcss/postcss", "tw-animate-css"])
function collect(source) {
  for (const match of source.matchAll(/from "([^".][^"]+)"/g)) {
    const spec = match[1]
    if (spec.startsWith("@/") || spec === "react" || spec === "lucide-react") continue
    dependencies.add(spec.startsWith("@") ? spec.split("/").slice(0, 2).join("/") : spec.split("/")[0])
  }
  dependencies.add("@tabler/icons-react")
}
for (const file of uiFiles) {
  const source = fs.readFileSync(path.join(upstream, "ui", file), "utf8")
  collect(source)
  const relative = `src/blocks/ui/${file}`
  write(relative, adapt(enhanceWorkspace(source, relative), relative))
}
write("src/blocks/hooks/use-mobile.ts", header + fs.readFileSync(path.join(upstream, "hooks/use-mobile.ts"), "utf8"))
const primitive = registry.items.find(item => item.name === "block-primitives")
primitive.files = [...uiFiles.map(file => ({ path: `src/blocks/ui/${file}`, type: "registry:ui" })), { path: "src/blocks/hooks/use-mobile.ts", type: "registry:hook" }, { path: "src/blocks/LICENSE.md", type: "registry:file" }]
primitive.dependencies = [...dependencies].sort()

const sidebarTitles = ["基础侧边栏", "可折叠导航", "嵌套侧边栏", "浮动侧边栏", "分组嵌套导航", "文件树导航", "图标折叠模式", "内嵌式侧边栏", "邮件列表", "弹出式侧边栏", "可折叠表格", "日历侧边栏", "对话框导航", "右侧导航", "双侧导航", "固定页头导航"]
const names = ["dashboard-01", ...Array.from({ length: 16 }, (_, index) => `sidebar-${String(index + 1).padStart(2, "0")}`)]
function walk(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => entry.isDirectory() ? walk(path.join(directory, entry.name)) : [path.join(directory, entry.name)])
}
for (const name of names) {
  const files = []
  const external = new Set()
  for (const sourcePath of walk(path.join(upstream, "blocks", name))) {
    const suffix = path.relative(path.join(upstream, "blocks", name), sourcePath).replaceAll("\\", "/")
    const relative = `src/blocks/${name}/${suffix}`
    let source = fs.readFileSync(sourcePath, "utf8")
    if (sourcePath.endsWith(".tsx")) {
      for (const match of source.matchAll(/from "([^".][^"]+)"/g)) {
        const spec = match[1]
        if (spec.startsWith("@/") || ["react", "lucide-react"].includes(spec)) continue
        external.add(spec.startsWith("@") ? spec.split("/").slice(0, 2).join("/") : spec.split("/")[0])
      }
      source = adapt(enhanceWorkspace(source, relative), relative)
    } else if (sourcePath.endsWith(".json")) {
      const data = JSON.parse(source)
      for (const row of data) for (const [key, value] of Object.entries(row)) if (typeof value === "string") row[key] = key === "header" && /[A-Za-z]/.test(value) ? translations[value] ?? `章节 ${row.id}` : translations[value] ?? value
      source = JSON.stringify(data, null, 2) + "\n"
    }
    write(relative, source)
    files.push(relative)
  }
  const title = name === "dashboard-01" ? "仪表盘 · 分析与数据表格" : `侧边栏 · ${sidebarTitles[Number(name.slice(-2)) - 1]}`
  const metadata = { name, title, category: name.split("-")[0], files, featured: ["dashboard-01", "sidebar-07", "sidebar-03"].includes(name) }
  const existing = catalog.findIndex(item => item.name === name)
  if (existing >= 0) catalog[existing] = metadata
  else catalog.push(metadata)
  const item = { name, title, type: "registry:block", categories: ["blocks", metadata.category], dependencies: [...external].sort(), registryDependencies: ["block-primitives"], files: [...files.map(file => ({ path: file, type: file.endsWith("page.tsx") ? "registry:page" : "registry:component" })), { path: "public/assets/hdesign-avatar.svg", type: "registry:file" }], meta: { source: "shadcn/ui adapted", upstreamBlock: name, requiresTailwind: true, snapshot } }
  const index = registry.items.findIndex(entry => entry.name === name)
  if (index >= 0) registry.items[index] = item
  else registry.items.push(item)
}
catalog.sort((a, b) => names.indexOf(a.name) >= 0 && names.indexOf(b.name) >= 0 ? names.indexOf(a.name) - names.indexOf(b.name) : names.indexOf(a.name) >= 0 ? -1 : names.indexOf(b.name) >= 0 ? 1 : a.name.localeCompare(b.name))
write("registry/registry.json", JSON.stringify(registry, null, 2) + "\n")
write("src/blocks/catalog.json", JSON.stringify(catalog, null, 2) + "\n")
write("public/assets/hdesign-avatar.svg", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#1c8da0"/><circle cx="32" cy="24" r="10" fill="white"/><path d="M13 57c0-13 8-20 19-20s19 7 19 20" fill="white"/></svg>')
console.log(`Adapted ${names.length} dashboard/sidebar blocks and ${uiFiles.length} shared UI sources, all with Tabler icons.`)
