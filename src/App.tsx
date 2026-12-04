import * as React from "react"
import { sitePath, siteUrl } from "./site-url"
import type { DateRange } from "react-day-picker"
import hdesignRegistry from "../registry/registry.json"
import upstreamRegistry from "../registry/shadcn-upstream.json"
import { buildCreateCommand, createConfig, createOptionValues } from "./create-command"
import { createVariables } from "../registry/create-theme.mjs"
import { componentSourceFromPath } from "./component-source"
import { normalizeProjectOptions } from "../registry/project-options.mjs"
import { parseCreateQuery, serializeCreateState, randomizeCreateOptions, readPresetInput, normalizeCreateOptions, type CreateState } from "./create-state"
import { HomeLanding } from "./HomeLanding"
import { registryGuides, type GuideTopic } from "./registry-guides"
import { additionalGuides } from "./additional-guides"
import { foundationGuides } from "./foundation-guides"
import { guideMarkdown } from "./guide-markdown"
import { CreateOfficialPreview } from "./CreateOfficialPreview"
import { InstallationPage, FrameworkGuide, InstallCommand, installationFrameworks } from "./InstallationPage"
import { BlocksGallery } from "./BlocksGallery"
import officialComponentNames from "./official/components.json"
import aiCatalog from "./official/ai-catalog.json"
import blockCatalog from "./blocks/catalog.json"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./components/accordion"
import { Badge } from "./components/badge"
import { Button } from "./components/button"
import { Card, CardContent, CardHeader, CardTitle } from "./components/card"
import { CheckboxField } from "./components/checkbox"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "./components/dialog"
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle, DrawerTrigger } from "./components/drawer"
import { Empty } from "./components/empty"
import { Field } from "./components/field"
import { Form, FormControl, FormDescription, FormItem, FormLabel, FormMessage } from "./components/form"
import { Input, Textarea } from "./components/input"
import { Pagination } from "./components/pagination"
import { Radio, RadioGroup } from "./components/radio"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./components/select"
import { SearchField } from "./components/search-field"
import { Switch } from "./components/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/tabs"
import { Popover, PopoverContent, PopoverTrigger } from "./components/popover"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./components/tooltip"
import { Calendar } from "./components/calendar"
import { Carousel, CarouselContent, CarouselIndicators, CarouselItem, CarouselNext, CarouselPrevious } from "./components/carousel"
import { Combobox } from "./components/combobox"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "./components/command"
import { DatePicker } from "./components/date-picker"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "./components/input-otp"
import { Progress } from "./components/progress"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "./components/resizable"
import { ScrollArea } from "./components/scroll-area"
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger } from "./components/sidebar"
import { Slider } from "./components/slider"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./components/table"
import { toast, Toaster } from "./components/toast"
import { Heading, InlineCode, Text } from "./components/typography"
import { Alert, AlertDescription, AlertTitle } from "./components/alert"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "./components/alert-dialog"
import { AspectRatio } from "./components/aspect-ratio"
import { Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount } from "./components/avatar"
import { Breadcrumb, BreadcrumbEllipsis, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "./components/breadcrumb"
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "./components/button-group"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./components/collapsible"
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuTrigger } from "./components/context-menu"
import { DataTable, type DataTableColumn } from "./components/data-table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "./components/dropdown-menu"
import { CopyPageMenu } from "./components/copy-page-menu"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "./components/hover-card"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemSeparator, ItemTitle } from "./components/item"
import { Kbd, KbdGroup } from "./components/kbd"
import { Label } from "./components/label"
import { Marker, MarkerContent, MarkerIcon } from "./components/marker"
import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarTrigger } from "./components/menubar"
import { Message, MessageAvatar, MessageContent, MessageFooter, MessageGroup, MessageHeader } from "./components/message"
import { NativeSelect } from "./components/native-select"
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "./components/navigation-menu"
import { Separator } from "./components/separator"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "./components/sheet"
import { Skeleton } from "./components/skeleton"
import { Spinner } from "./components/spinner"
import { Toggle } from "./components/toggle"
import { ToggleGroup, ToggleGroupItem } from "./components/toggle-group"
import { HDesignIcon, type HDesignIconName } from "./icons"
import { ChargeItemRow } from "./medical/charge-item-row"
import { ChargeItemsCard } from "./medical/charge-items-card"
import { ChargeProjectList, type ChargeProjectGroup } from "./medical/charge-project-list"
import { ChargeDetailPanel } from "./medical/charge-detail-panel"
import { CashierPatientEditor } from "./medical/cashier-patient-editor"
import { CashierBenefitsPanel, type BenefitOption } from "./medical/cashier-benefits-panel"
import { PatientSummary } from "./medical/patient-summary"
import { RecommendationDrawer, type RecommendationGroup } from "./medical/recommendation-drawer"
import { CashierWorkspace } from "./templates/cashier-workspace"

type Page = "home" | "docs" | "components" | "blocks" | "charts" | "directory" | "typeset" | "create" | "medical"
type Theme = "light" | "dark"
const OfficialComponentDoc = React.lazy(() => import("./OfficialComponentDoc").then((module) => ({ default: module.OfficialComponentDoc })))
const GuideExample = React.lazy(() => import("./OfficialComponentDoc").then((module) => ({ default: module.GuideExample })))
const ChartGallery = React.lazy(() => import("./ChartGallery"))
const TypesetWorkbench = React.lazy(() => import("./typeset/Workbench"))
const TypesetGuide = React.lazy(() => import("./typeset/Guide"))
const AiElements = React.lazy(() => import("./AiElements"))

const pageLinks: Array<{ id: Page; label: string }> = [
  { id: "home", label: "首页" }, { id: "docs", label: "文档" }, { id: "components", label: "组件" }, { id: "blocks", label: "区块" },
  { id: "charts", label: "图表" }, { id: "directory", label: "目录" }, { id: "typeset", label: "字样" }, { id: "create", label: "创建" },
]

const componentAliases: Record<string, { title: string; description: string; group: string; states: string[] }> = {
  "code-block": { title: "代码块", description: "代码、终端输出和差异展示，支持行号、高亮、换行与复制。", group: "数据展示", states: ["默认", "小号", "错误", "高亮", "流式", "差异"] },
  trace: { title: "追踪面板", description: "以可组合的行、状态和展开内容呈现任务步骤。", group: "数据展示", states: ["完成", "运行中", "待执行", "错误", "展开", "收起"] },
  accordion: { title: "手风琴", description: "一组可展开和收起的交互式标题与内容面板。", group: "布局", states: ["展开", "收起", "键盘聚焦"] },
  alert: { title: "提示", description: "用于反馈重要上下文信息的紧凑消息。", group: "反馈", states: ["默认", "危险"] },
  "alert-dialog": { title: "警告对话框", description: "用于确认重要操作的模态表面。", group: "浮层", states: ["关闭", "打开", "危险"] },
  avatar: { title: "头像", description: "带有兜底内容的身份图像元素。", group: "数据展示", states: ["图片", "兜底", "加载中"] },
  badge: { title: "徽标", description: "用于状态、分类或元数据的小型标签。", group: "数据展示", states: ["默认", "次要", "描边", "危险"] },
  button: { title: "按钮", description: "可组合变体的语义化操作控件。", group: "操作", states: ["默认", "悬停", "聚焦", "禁用", "加载中"] },
  calendar: { title: "日历", description: "支持键盘导航的日期选择表面。", group: "表单", states: ["默认", "选中", "禁用", "范围"] },
  card: { title: "卡片", description: "用于组织相关内容的灵活容器。", group: "布局", states: ["默认", "交互", "选中"] },
  checkbox: { title: "复选框", description: "二元或不确定状态的选择控件。", group: "表单", states: ["未选中", "选中", "不确定", "禁用"] },
  combobox: { title: "组合框", description: "带可搜索选项列表的输入控件。", group: "表单", states: ["空闲", "聚焦", "打开", "空结果"] },
  dialog: { title: "对话框", description: "用于聚焦内容与操作的模态表面。", group: "浮层", states: ["关闭", "打开", "键盘聚焦"] },
  drawer: { title: "抽屉", description: "用于承载上下文内容与操作的侧边面板。", group: "浮层", states: ["关闭", "打开", "左侧", "右侧"] },
  "dropdown-menu": { title: "下拉菜单", description: "附着在触发器上的操作或选项菜单。", group: "导航", states: ["关闭", "打开", "高亮"] },
  empty: { title: "空状态", description: "在集合为空时提供清晰的下一步操作。", group: "反馈", states: ["空状态", "带操作"] },
  field: { title: "字段", description: "组合标签、控件、辅助说明和校验信息。", group: "表单", states: ["默认", "必填", "错误", "禁用"] },
  form: { title: "表单", description: "用于组合校验表单控件的结构。", group: "表单", states: ["空闲", "有效", "无效", "提交中"] },
  input: { title: "输入框", description: "用于单行文本录入的控件。", group: "表单", states: ["默认", "聚焦", "错误", "禁用"] },
  "input-group": { title: "输入框组", description: "带辅助控件和附加内容的输入框。", group: "表单", states: ["默认", "聚焦", "禁用"] },
  label: { title: "标签", description: "与表单控件关联的文本标签。", group: "表单", states: ["默认", "必填", "禁用"] },
  menubar: { title: "菜单栏", description: "用于应用级操作的水平菜单。", group: "导航", states: ["空闲", "打开", "高亮"] },
  "navigation-menu": { title: "导航菜单", description: "带嵌套内容的响应式站点导航。", group: "导航", states: ["空闲", "打开", "激活"] },
  pagination: { title: "分页", description: "用于在多页内容之间导航的控件。", group: "导航", states: ["第一页", "中间页", "末页", "禁用"] },
  popover: { title: "气泡卡片", description: "锚定在触发器上的浮动面板。", group: "浮层", states: ["关闭", "打开", "聚焦"] },
  progress: { title: "进度条", description: "用于表示任务完成程度的视觉指示器。", group: "反馈", states: ["0%", "50%", "100%", "不确定"] },
  "radio-group": { title: "单选组", description: "一组互斥选择项。", group: "表单", states: ["未选中", "选中", "禁用"] },
  "search-field": { title: "搜索字段", description: "支持基础、清空、联想、历史和批量搜索的输入控件。", group: "表单", states: ["默认", "搜索中", "搜索结果", "空结果", "错误", "禁用"] },
  select: { title: "选择器", description: "用于从选项列表中选择一项。", group: "表单", states: ["关闭", "打开", "已选择", "禁用"] },
  separator: { title: "分割线", description: "内容之间的视觉或语义分隔。", group: "布局", states: ["水平", "垂直"] },
  skeleton: { title: "骨架屏", description: "内容加载时使用的占位元素。", group: "反馈", states: ["加载中", "动态"] },
  slider: { title: "滑块", description: "用于在范围内选择数值的控件。", group: "表单", states: ["空闲", "聚焦", "禁用"] },
  spinner: { title: "加载指示器", description: "紧凑的异步加载指示器。", group: "反馈", states: ["进行中", "暂停"] },
  switch: { title: "开关", description: "用于切换设置开或关的控件。", group: "表单", states: ["关闭", "打开", "禁用"] },
  table: { title: "表格", description: "用于展示可比较数据的结构化网格。", group: "数据展示", states: ["默认", "悬停", "选中", "空状态"] },
  tabs: { title: "选项卡", description: "一次展示一个分层内容区域的选项卡组。", group: "导航", states: ["默认", "激活", "禁用"] },
  textarea: { title: "多行输入框", description: "用于多行文本录入的控件。", group: "表单", states: ["默认", "聚焦", "错误", "禁用"] },
  toggle: { title: "切换按钮", description: "可按下或释放的二态按钮。", group: "操作", states: ["关闭", "打开", "禁用"] },
  "toggle-group": { title: "切换按钮组", description: "支持单选或多选的切换按钮集合。", group: "操作", states: ["无选择", "单选", "多选"] },
  tooltip: { title: "文字提示", description: "在悬停或聚焦时展示的简短说明。", group: "浮层", states: ["隐藏", "可见", "延迟"] },
  icon: { title: "图标", description: "统一使用 Tabler Icons 的可替换图标适配层。", group: "基础", states: ["默认", "自定义尺寸", "自定义线宽"] },
  sonner: { title: "通知容器", description: "承载 Toast 通知队列与全局反馈的容器。", group: "反馈", states: ["隐藏", "成功", "错误", "带操作"] },
  "charge-item-row": { title: "收费项目行", description: "展示收费项目、单价、数量和小计，并提供数量与删除操作。", group: "医疗", states: ["默认", "选中", "禁用", "数量调整"] },
  "charge-items-card": { title: "收费项目卡片", description: "汇总收费项目行，支持加载、空状态、数量更新和删除。", group: "医疗", states: ["默认", "加载中", "空状态", "有项目"] },
  "charge-project-list": { title: "收费项目列表", description: "按治疗项目分组展示可选收费项，支持搜索、折叠和批量勾选。", group: "医疗", states: ["默认", "搜索中", "空状态", "已选择", "分组折叠"] },
  "charge-detail-panel": { title: "收费详情面板", description: "展示收费项目的价格、数量、说明与执行提示。", group: "医疗", states: ["未选择", "已选择", "只读", "可编辑"] },
  "cashier-patient-editor": { title: "患者信息编辑", description: "编辑当前就诊上下文中的患者基础信息并提交保存。", group: "医疗", states: ["编辑中", "保存中", "只读字段"] },
  "cashier-benefits-panel": { title: "医保优惠面板", description: "在结算前选择适用的医保或优惠方案。", group: "医疗", states: ["加载中", "空状态", "可用", "不可用"] },
  "patient-summary": { title: "患者摘要", description: "在工作台中展示患者身份、性别、年龄与科室上下文。", group: "医疗", states: ["默认", "性别选择", "只读"] },
  "recommendation-drawer": { title: "收费推荐抽屉", description: "从分组推荐项目中快速选择并加入收费单。", group: "医疗", states: ["关闭", "打开", "分组展开", "空状态"] },
  "cashier-workspace": { title: "收银工作台", description: "组合患者摘要、收费项目和推荐抽屉的业务区块。", group: "医疗", states: ["默认", "打开推荐", "更新数量", "移除项目"] },
}

const localTitles: Record<string, string> = { "alert-dialog": "警告对话框", "aspect-ratio": "纵横比", attachment: "附件", avatar: "头像", badge: "徽标", breadcrumb: "面包屑", bubble: "气泡", "button-group": "按钮组", carousel: "轮播", chart: "图表", collapsible: "可折叠区域", command: "命令面板", "context-menu": "上下文菜单", "data-table": "数据表格", "date-picker": "日期选择器", direction: "方向", "hover-card": "悬停卡片", "input-otp": "一次性密码输入", item: "列表项", kbd: "快捷键", marker: "标记", menubar: "菜单栏", message: "消息", "message-scroller": "消息滚动器", "native-select": "原生选择器", "navigation-menu": "导航菜单", questionnaire: "问卷", resizable: "可调整大小", "scroll-area": "滚动区域", sheet: "侧边页", sidebar: "侧栏", skeleton: "骨架屏", spinner: "加载指示器", tabs: "选项卡", textarea: "多行输入框", toast: "通知", "toggle-group": "切换按钮组", typography: "字样" }
const componentOrder = ["accordion", "alert", "alert-dialog", "aspect-ratio", "attachment", "avatar", "badge", "breadcrumb", "bubble", "button", "button-group", "calendar", "card", "carousel", "chart", "checkbox", "collapsible", "combobox", "command", "context-menu", "data-table", "date-picker", "dialog", "direction", "drawer", "dropdown-menu", "empty", "field", "form", "hover-card", "icon", "input", "input-group", "input-otp", "item", "kbd", "label", "marker", "menubar", "message", "message-scroller", "native-select", "navigation-menu", "pagination", "popover", "progress", "questionnaire", "radio-group", "resizable", "scroll-area", "search-field", "select", "separator", "sheet", "sidebar", "skeleton", "slider", "sonner", "spinner", "switch", "table", "tabs", "textarea", "toast", "toggle", "toggle-group", "tooltip", "typography", "charge-item-row", "charge-items-card", "charge-project-list", "charge-detail-panel", "cashier-patient-editor", "cashier-benefits-panel", "patient-summary", "recommendation-drawer", "cashier-workspace"]
// Match the live upstream navigation order; keep existing product extensions separate.
const hdesignExtensionOrder = ["form", "icon", "search-field", "sonner", "charge-item-row", "charge-items-card", "charge-project-list", "charge-detail-panel", "cashier-patient-editor", "cashier-benefits-panel", "patient-summary", "recommendation-drawer", "cashier-workspace"]
const upstreamComponentOrder = componentOrder.filter((name) => !hdesignExtensionOrder.includes(name))
const newUpstreamComponents = [{ name: "code-block", title: "代码块" }, { name: "trace", title: "追踪面板" }]
const pendingUpstreamComponents = newUpstreamComponents.filter(item => !officialComponentNames.includes(item.name))
upstreamComponentOrder.splice(upstreamComponentOrder.indexOf("checkbox") + 1, 0, "code-block")
upstreamComponentOrder.splice(upstreamComponentOrder.indexOf("typography"), 0, "trace")
type ComponentEntry = { name: string; title: string; description: string; group: string; states: string[]; source: "hdesign" | "upstream" }
const hdesignItemNames = new Set(hdesignRegistry.items.map((item) => item.name))
const componentEntries: ComponentEntry[] = [...upstreamRegistry.items.map((item) => {
  const alias = componentAliases[item.name]
  return { name: item.name, title: alias?.title ?? localTitles[item.name] ?? item.name.split("-").map((part) => part[0].toUpperCase() + part.slice(1)).join(" "), description: alias?.description ?? "来自 HDesign 源码注册表的可访问、可组合组件。", group: alias?.group ?? "其他组件", states: alias?.states ?? ["默认", "交互", "禁用"], source: hdesignItemNames.has(item.name) ? "hdesign" as const : "upstream" as const }
}), { name: "search-field", title: "搜索字段", description: "支持基础、清空、联想、历史和批量搜索的输入控件。", group: "表单", states: ["默认", "搜索中", "搜索结果", "空结果", "错误", "禁用"], source: "hdesign" as const }]

for (const name of [...componentOrder, ...newUpstreamComponents.map(item => item.name)]) {
  if (componentEntries.some((entry) => entry.name === name)) continue
  const alias = componentAliases[name]
  componentEntries.push({ name, title: alias?.title ?? localTitles[name] ?? name.split("-").map((part) => part[0].toUpperCase() + part.slice(1)).join(" "), description: alias?.description ?? "可组合、可访问并由源码驱动的 HDesign 组件。", group: alias?.group ?? "其他组件", states: alias?.states ?? ["默认", "交互", "禁用"], source: hdesignItemNames.has(name) ? "hdesign" : "upstream" })
}

type ApiRow = { name: string; type: string; defaultValue: string; description: string }
type DocExample = {
  title: string
  description: string
  variant?: string
  state?: string
  code?: string
}
type ComponentDocConfig = {
  usage: string
  interaction: string
  variants: string[]
  api: ApiRow[]
  examples?: DocExample[]
  anatomy?: string[]
  events?: string[]
  controlled?: boolean
}

const componentDocConfigs: Record<string, ComponentDocConfig> = {
  button: {
    usage: 'import { Button } from "@/components/ui/button"\n\n<Button variant="primary" size="md" onClick={handleSubmit}>保存</Button>',
    interaction: "按钮支持键盘聚焦、Enter/Space 触发、加载态锁定重复提交，并通过 disabled 保留原生语义。",
    variants: ["primary / 主要操作", "secondary / 次要操作", "outline / 描边操作", "ghost / 低强调操作", "danger / 危险操作", "link / 文本链接"],
    api: [{ name: "variant", type: "primary | secondary | outline | ghost | danger | link", defaultValue: "primary", description: "控制按钮操作层级与语义色。" }, { name: "size", type: "sm | md | lg | icon", defaultValue: "md", description: "控制按钮高度、内边距和图标按钮尺寸。" }, { name: "loading", type: "boolean", defaultValue: "false", description: "显示加载指示并暂时禁止触发。" }, { name: "asChild", type: "boolean", defaultValue: "false", description: "使用 Slot 将按钮语义合并到子元素。" }, { name: "disabled", type: "boolean", defaultValue: "false", description: "禁止交互并保留可访问状态。" }],
  },
  input: {
    usage: 'import { Input } from "@/components/ui/input"\n\n<Input size="md" placeholder="请输入姓名" leadingIcon="search" />',
    interaction: "输入框支持受控/非受控值、Tab 聚焦、错误语义和前后缀图标；trailingIcon 可绑定清空、密码显隐等操作。",
    variants: ["基础输入", "带前置图标", "可清空内容", "密码输入", "错误状态", "禁用状态"],
    api: [{ name: "size", type: "sm | md | lg", defaultValue: "md", description: "控制控件高度与文字层级。" }, { name: "leadingIcon", type: "HDesignIconName", defaultValue: "undefined", description: "输入框左侧 Tabler 图标。" }, { name: "trailingIcon", type: "HDesignIconName", defaultValue: "undefined", description: "输入框右侧操作图标。" }, { name: "trailingIconAriaLabel", type: "string", defaultValue: "输入框操作", description: "为右侧操作图标提供可访问名称。" }, { name: "onTrailingIconClick", type: "() => void", defaultValue: "undefined", description: "点击右侧图标时触发。" }, { name: "inputClassName", type: "string", defaultValue: "undefined", description: "仅附加到原生 input，便于接入输入法或业务样式。" }, { name: "error", type: "boolean", defaultValue: "false", description: "切换错误边框与 aria-invalid。" }],
  },
  textarea: {
    usage: 'import { Textarea } from "@/components/ui/input"\n\n<Textarea rows={4} maxLength={200} placeholder="请输入内容" />',
    interaction: "多行输入框支持换行、字数限制、受控值和错误语义；在移动端保持可滚动的文本编辑区域。",
    variants: ["默认", "输入后", "字数统计", "错误", "禁用"],
    api: [{ name: "rows", type: "number", defaultValue: "3", description: "初始可视行数。" }, { name: "maxLength", type: "number", defaultValue: "undefined", description: "限制最大字符数。" }, { name: "error", type: "boolean", defaultValue: "false", description: "切换错误边框与 aria-invalid。" }, { name: "disabled", type: "boolean", defaultValue: "false", description: "禁止编辑。" }],
  },
  select: {
    usage: 'import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"\n\n<Select defaultValue="one">\n  <SelectTrigger><SelectValue placeholder="请选择" /></SelectTrigger>\n  <SelectContent><SelectItem value="one">选项一</SelectItem></SelectContent>\n</Select>',
    interaction: "选择器支持 Enter/Space 打开、方向键移动、Enter 选择、Esc 关闭，并自动同步 aria-expanded 与选中标记。",
    variants: ["关闭", "打开", "已选择", "禁用"],
    api: [{ name: "value", type: "string", defaultValue: "undefined", description: "受控选中值。" }, { name: "defaultValue", type: "string", defaultValue: "undefined", description: "非受控初始值。" }, { name: "onValueChange", type: "(value: string) => void", defaultValue: "undefined", description: "选项变化回调。" }, { name: "disabled", type: "boolean", defaultValue: "false", description: "禁止打开和选择。" }],
  },
  tabs: {
    usage: 'import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"\n\n<Tabs defaultValue="overview">\n  <TabsList>\n    <TabsTrigger value="overview">概览</TabsTrigger>\n    <TabsTrigger value="details">详情</TabsTrigger>\n    <TabsTrigger value="activity">动态</TabsTrigger>\n  </TabsList>\n  <TabsContent value="overview">概览内容</TabsContent>\n  <TabsContent value="details">详情内容</TabsContent>\n  <TabsContent value="activity">动态内容</TabsContent>\n</Tabs>',
    interaction: "选项卡支持方向键切换、Home/End 跳转和 Tab 进入面板；禁用项不可聚焦且不会改变当前面板。",
    variants: ["默认", "激活", "禁用", "带图标", "可滚动"],
    api: [{ name: "value", type: "string", defaultValue: "undefined", description: "受控当前面板。" }, { name: "defaultValue", type: "string", defaultValue: "undefined", description: "非受控初始面板。" }, { name: "onValueChange", type: "(value: string) => void", defaultValue: "undefined", description: "面板切换回调。" }, { name: "orientation", type: "horizontal | vertical", defaultValue: "horizontal", description: "选项卡列表方向。" }],
  },
  checkbox: {
    usage: 'import { CheckboxField } from "@/components/ui/checkbox"\n\n<CheckboxField label="启用提醒" checked={checked} onCheckedChange={setChecked} />',
    interaction: "复选框支持点击标签、Space 切换、三态 indeterminate 和禁用态；状态通过 aria-checked 暴露。",
    variants: ["未选中", "选中", "不确定", "禁用"],
    api: [{ name: "checked", type: "boolean | indeterminate", defaultValue: "false", description: "当前选中状态。" }, { name: "onCheckedChange", type: "(checked) => void", defaultValue: "undefined", description: "状态变化回调。" }, { name: "disabled", type: "boolean", defaultValue: "false", description: "禁止切换。" }],
  },
  "radio-group": {
    usage: 'import { RadioGroup, Radio } from "@/components/ui/radio"\n\n<RadioGroup defaultValue="overview"><Radio value="overview">概览</Radio><Radio value="details">详情</Radio></RadioGroup>',
    interaction: "单选组使用方向键在选项间移动，Space 选中当前项；同一组内始终只有一个值。",
    variants: ["未选中", "选中", "禁用"],
    api: [{ name: "value", type: "string", defaultValue: "undefined", description: "受控选中值。" }, { name: "onValueChange", type: "(value: string) => void", defaultValue: "undefined", description: "选中变化回调。" }, { name: "disabled", type: "boolean", defaultValue: "false", description: "禁用整组。" }],
  },
  switch: {
    usage: 'import { Switch } from "@/components/ui/switch"\n\n<Switch checked={enabled} onCheckedChange={setEnabled} />',
    interaction: "开关支持点击、Space 切换和 aria-checked；禁用后保留当前值但不再响应输入。",
    variants: ["关闭", "打开", "禁用"],
    api: [{ name: "checked", type: "boolean", defaultValue: "false", description: "当前开关状态。" }, { name: "onCheckedChange", type: "(checked: boolean) => void", defaultValue: "undefined", description: "状态变化回调。" }, { name: "disabled", type: "boolean", defaultValue: "false", description: "禁止切换。" }],
  },
  slider: {
    usage: 'import { Slider } from "@/components/ui/slider"\n\n<Slider defaultValue={[60]} min={0} max={100} step={1} />',
    interaction: "滑块支持拖拽、方向键微调、Home/End 跳转，并可通过受控 value 与实时数值展示同步。",
    variants: ["空闲", "聚焦", "禁用", "双滑块范围"],
    api: [{ name: "value", type: "number[]", defaultValue: "undefined", description: "受控滑块值。" }, { name: "min / max", type: "number", defaultValue: "0 / 100", description: "允许的数值范围。" }, { name: "step", type: "number", defaultValue: "1", description: "键盘和拖拽步进。" }, { name: "disabled", type: "boolean", defaultValue: "false", description: "禁止调整。" }],
  },
  pagination: {
    usage: 'import { Pagination } from "@/components/ui/pagination"\n\n<Pagination page={page} pageCount={12} onPageChange={setPage} />',
    interaction: "分页按钮支持上一页/下一页、页码跳转、边界禁用和 aria-current 当前页标记。",
    variants: ["第一页", "中间页", "末页", "禁用"],
    api: [{ name: "page", type: "number", defaultValue: "1", description: "当前页码，从 1 开始。" }, { name: "pageCount", type: "number", defaultValue: "1", description: "总页数。" }, { name: "onPageChange", type: "(page: number) => void", defaultValue: "required", description: "页码变化回调。" }, { name: "siblingCount", type: "number", defaultValue: "1", description: "当前页两侧显示的页码数。" }, { name: "disabled", type: "boolean", defaultValue: "false", description: "禁用所有页码按钮。" }],
  },
  dialog: {
    usage: 'import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog"\n\n<Dialog><DialogTrigger asChild><Button>打开</Button></DialogTrigger><DialogContent>内容</DialogContent></Dialog>',
    interaction: "对话框打开后锁定背景滚动，焦点进入内容区域；Esc、遮罩点击或关闭按钮可退出并恢复焦点。",
    variants: ["关闭", "打开", "键盘聚焦"],
    api: [{ name: "open", type: "boolean", defaultValue: "undefined", description: "受控打开状态。" }, { name: "onOpenChange", type: "(open: boolean) => void", defaultValue: "undefined", description: "打开状态变化回调。" }, { name: "modal", type: "boolean", defaultValue: "true", description: "是否阻塞背景交互。" }],
  },
  drawer: {
    usage: 'import { Drawer, DrawerTrigger, DrawerContent } from "@/components/ui/drawer"\n\n<Drawer><DrawerTrigger asChild><Button>打开抽屉</Button></DrawerTrigger><DrawerContent side="right">内容</DrawerContent></Drawer>',
    interaction: "抽屉支持左右上下方向、Esc/遮罩关闭和焦点回收；内容区域独立滚动，不影响页面布局。",
    variants: ["关闭", "打开", "左侧", "右侧", "顶部", "底部"],
    api: [{ name: "side", type: "left | right | top | bottom", defaultValue: "right", description: "抽屉出现方向。" }, { name: "open", type: "boolean", defaultValue: "undefined", description: "受控打开状态。" }, { name: "onOpenChange", type: "(open: boolean) => void", defaultValue: "undefined", description: "打开状态变化回调。" }],
  },
  popover: {
    usage: 'import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover"\n\n<Popover><PopoverTrigger asChild><Button variant="outline">更多</Button></PopoverTrigger><PopoverContent>操作</PopoverContent></Popover>',
    interaction: "气泡卡片锚定触发器定位，支持点击外部关闭、Esc 关闭与键盘焦点管理。",
    variants: ["关闭", "打开", "对齐开始", "对齐结束"],
    api: [{ name: "open", type: "boolean", defaultValue: "undefined", description: "受控打开状态。" }, { name: "align", type: "start | center | end", defaultValue: "center", description: "相对锚点的水平对齐。" }, { name: "sideOffset", type: "number", defaultValue: "6", description: "浮层与触发器的距离。" }],
  },
  tooltip: {
    usage: 'import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip"\n\n<TooltipProvider><Tooltip><TooltipTrigger asChild><Button variant="ghost">?</Button></TooltipTrigger><TooltipContent>帮助说明</TooltipContent></Tooltip></TooltipProvider>',
    interaction: "文字提示在 hover 或 focus 后延迟出现，支持 Esc 关闭并通过 aria-describedby 关联触发器。",
    variants: ["隐藏", "可见", "延迟", "不同方向"],
    api: [{ name: "side", type: "top | right | bottom | left", defaultValue: "top", description: "提示出现方向。" }, { name: "sideOffset", type: "number", defaultValue: "6", description: "提示与触发器的距离。" }, { name: "delayDuration", type: "number", defaultValue: "700", description: "显示延迟毫秒数。" }],
  },
  "search-field": {
    usage: 'import { SearchField } from "@/components/ui/search-field"\n\n<SearchField type="suggestions" suggestions={["按钮", "输入框"]} onSearch={runSearch} />',
    interaction: "搜索字段支持 Enter 提交、上下键选择联想项、清空按钮和搜索中/结果/空结果/错误状态。",
    variants: ["基础搜索框", "一键清空", "联想搜索", "历史记录", "批量搜索"],
    controlled: true,
    events: ["onValueChange", "onSearch", "onClear"],
    anatomy: ["SearchField root", "Search icon", "Native input", "Clear / loading action", "Submit action", "Suggestion list", "Status feedback"],
    api: [
      { name: "value", type: "string", defaultValue: "undefined", description: "受控搜索文本。" },
      { name: "defaultValue", type: "string", defaultValue: "\"\"", description: "非受控初始搜索文本。" },
      { name: "onValueChange", type: "(value: string) => void", defaultValue: "undefined", description: "输入内容变化回调。" },
      { name: "onSearch", type: "(value: string) => void", defaultValue: "undefined", description: "点击搜索或按 Enter 后触发。" },
      { name: "onClear", type: "() => void", defaultValue: "undefined", description: "清空操作完成后触发。" },
      { name: "type", type: "basic | clearable | suggestions | history | batch", defaultValue: "basic", description: "搜索字段类型。" },
      { name: "status", type: "default | searching | result | empty | error | disabled", defaultValue: "default", description: "视觉和反馈状态。" },
      { name: "suggestions", type: "string[]", defaultValue: "[]", description: "联想候选项，支持上下键选择。" },
      { name: "history", type: "string[]", defaultValue: "[]", description: "历史搜索项。" },
      { name: "size", type: "sm | md | lg", defaultValue: "md", description: "控件尺寸。" },
      { name: "loading", type: "boolean", defaultValue: "false", description: "显示加载图标并禁用提交。" },
      { name: "batchPlaceholder", type: "string", defaultValue: "支持多个关键词，用空格或换行分隔", description: "批量搜索类型的占位文本。" },
      { name: "disabled", type: "boolean", defaultValue: "false", description: "禁止输入与提交。" },
    ],
  },
  accordion: {
    usage: 'import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"\n\n<Accordion type="single" collapsible><AccordionItem value="item-1">...</AccordionItem></Accordion>',
    interaction: "手风琴支持 Enter/Space 展开、方向键切换和可折叠配置；展开内容会保留语义关联。",
    variants: ["展开", "收起", "键盘聚焦", "多项展开"],
    api: [{ name: "type", type: "single | multiple", defaultValue: "single", description: "允许同时展开的面板数量。" }, { name: "collapsible", type: "boolean", defaultValue: "false", description: "单项模式下是否允许全部收起。" }, { name: "value", type: "string | string[]", defaultValue: "undefined", description: "受控展开项。" }],
  },
}

componentDocConfigs.combobox = {
  usage: 'import { Combobox } from "@/components/ui/combobox"\n\n<Combobox options={options} value={value} onValueChange={setValue} clearable />',
  interaction: "组合框点击或按 Enter/Space 打开选项，输入内容会过滤列表；上下键移动、Enter 选择、Esc 关闭，清空操作会返回空字符串。",
  variants: ["空闲", "打开", "已选择", "可清空", "空结果"],
  controlled: true,
  events: ["onValueChange"],
  anatomy: ["Combobox root", "Trigger", "Command input", "Option list", "Clear action"],
  api: [
    { name: "options", type: "ComboboxOption[]", defaultValue: "required", description: "选项数组，可标记 disabled 和 keywords。" },
    { name: "value", type: "string", defaultValue: "undefined", description: "受控当前值。" },
    { name: "defaultValue", type: "string", defaultValue: "\"\"", description: "非受控初始值。" },
    { name: "onValueChange", type: "(value: string) => void", defaultValue: "undefined", description: "选中或清空后的回调。" },
    { name: "placeholder", type: "string", defaultValue: "请选择", description: "未选择时的触发器占位文本。" },
    { name: "searchPlaceholder", type: "string", defaultValue: "搜索选项", description: "弹层搜索输入框占位文本。" },
    { name: "emptyText", type: "string", defaultValue: "没有匹配选项", description: "过滤无结果时的提示。" },
    { name: "disabled", type: "boolean", defaultValue: "false", description: "禁止打开和选择。" },
    { name: "clearable", type: "boolean", defaultValue: "false", description: "显示清空选择项。" },
    { name: "className", type: "string", defaultValue: "undefined", description: "追加触发器样式类。" },
  ],
}

const genericDocConfig = (name: string): ComponentDocConfig => ({
  usage: `import { ${name.split("-").map((part) => part[0].toUpperCase() + part.slice(1)).join("")} } from "@/components/ui/${name}"\n\n<${name.split("-").map((part) => part[0].toUpperCase() + part.slice(1)).join("")} />`,
  interaction: "组件遵循 shadcn/ui 的可组合源码模式，保留键盘、焦点和禁用语义，并通过 HDesign Token 统一视觉表现。",
  variants: componentAliases[name]?.states?.map((item) => item) ?? ["默认", "交互", "禁用"],
  api: [{ name: "className", type: "string", defaultValue: "undefined", description: "追加自定义样式类。" }, { name: "children", type: "ReactNode", defaultValue: "undefined", description: "组件内容或子节点。" }, { name: "disabled", type: "boolean", defaultValue: "false", description: "适用时禁用交互。" }],
})

const defineDoc = (name: string, interaction: string, variants: string[], api: ApiRow[]) => {
  const Component = name.split("-").map((part) => part[0].toUpperCase() + part.slice(1)).join("")
  componentDocConfigs[name] = { usage: componentDocConfigs[name]?.usage ?? `import { ${Component} } from "@/components/ui/${name}"\n\n<${Component} />`, interaction, variants, api }
}
defineDoc("card", "卡片只负责内容分组，不承载隐式业务状态；可通过组合 Header、Content 和 Footer 形成稳定层级。", ["默认", "带标题", "可交互", "选中"], [{ name: "className", type: "string", defaultValue: "undefined", description: "追加容器样式。" }, { name: "children", type: "ReactNode", defaultValue: "undefined", description: "卡片内容。" }])
defineDoc("badge", "徽标是只读状态提示，颜色仅表达语义，不参与交互和导航。", ["默认", "信息", "成功", "警告", "危险"], [{ name: "tone", type: "neutral | info | success | warning | danger", defaultValue: "neutral", description: "语义色调。" }, { name: "children", type: "ReactNode", defaultValue: "required", description: "徽标文本。" }])
  defineDoc("avatar", "头像由 Avatar、AvatarImage 和 AvatarFallback 组合；图片加载失败时应自动回退到可读文本。", ["图片", "兜底", "徽标", "头像组"], [{ name: "size", type: "sm | default | lg", defaultValue: "default", description: "头像尺寸变体。" }, { name: "src", type: "string", defaultValue: "undefined", description: "AvatarImage 的图片地址。" }, { name: "alt", type: "string", defaultValue: "undefined", description: "AvatarImage 的替代文本。" }, { name: "children", type: "ReactNode", defaultValue: "required", description: "AvatarImage、AvatarFallback 或 AvatarBadge。" }])
defineDoc("progress", "进度条只表达当前进度，无法确定进度时使用不确定状态并保留 aria-valuenow 语义。", ["0%", "50%", "100%", "不确定"], [{ name: "value", type: "number | null", defaultValue: "0", description: "0 到 100 的进度值。" }, { name: "max", type: "number", defaultValue: "100", description: "进度上限。" }])
  defineDoc("skeleton", "骨架屏仅在内容加载期间出现，数据就绪后应移除以避免重复阅读。", ["加载中", "静态", "文本", "自定义尺寸"], [{ name: "animated", type: "boolean", defaultValue: "true", description: "是否显示 shimmer 动画。" }, { name: "className", type: "string", defaultValue: "undefined", description: "追加占位尺寸和形状。" }, { name: "style", type: "CSSProperties", defaultValue: "undefined", description: "设置宽高等占位尺寸。" }])
  defineDoc("spinner", "加载指示器用于无法预估时长的异步任务，完成后由调用方卸载。", ["进行中", "小号", "默认", "大号"], [{ name: "size", type: "sm | md | lg", defaultValue: "md", description: "指示器尺寸变体。" }, { name: "label", type: "string", defaultValue: "加载中", description: "屏幕阅读器状态文本。" }, { name: "className", type: "string", defaultValue: "undefined", description: "追加样式类。" }])
  defineDoc("table", "表格是可组合的语义 HTML 结构；Table 负责密度，Header、Body、Row、Head 和 Cell 负责内容层级。", ["默认密度", "紧凑密度", "舒适密度", "选中行"], [{ name: "density", type: "compact | default | comfortable", defaultValue: "default", description: "控制行高和内容密度。" }, { name: "children", type: "ReactNode", defaultValue: "required", description: "表头、表体、行和单元格组合。" }, { name: "className", type: "string", defaultValue: "undefined", description: "追加表格样式类。" }])
defineDoc("separator", "分割线仅用于视觉分组；垂直方向时应配合 aria-orientation。", ["水平", "垂直", "语义分隔", "装饰分隔"], [{ name: "orientation", type: "horizontal | vertical", defaultValue: "horizontal", description: "分割线方向。" }, { name: "decorative", type: "boolean", defaultValue: "true", description: "是否隐藏 separator 语义。" }, { name: "className", type: "string", defaultValue: "undefined", description: "追加样式类。" }])
defineDoc("empty", "空状态应说明当前没有数据，并提供一个可执行的下一步操作。", ["空状态", "带操作", "带插图"], [{ name: "title", type: "ReactNode", defaultValue: "暂无数据", description: "主提示文案。" }, { name: "description", type: "ReactNode", defaultValue: "undefined", description: "补充说明。" }, { name: "action", type: "ReactNode", defaultValue: "undefined", description: "下一步操作。" }])
  defineDoc("breadcrumb", "面包屑展示当前层级路径，当前页面不应再设置链接。", ["默认", "带省略", "自定义分隔符", "当前页面"], [{ name: "children", type: "ReactNode", defaultValue: "required", description: "BreadcrumbList 与 BreadcrumbItem 组合。" }, { name: "href", type: "string", defaultValue: "undefined", description: "BreadcrumbLink 的导航地址。" }, { name: "pageChildren", type: "ReactNode", defaultValue: "required", description: "BreadcrumbPage 的当前页文本。" }])
defineDoc("command", "命令面板支持键盘优先搜索，Enter 执行当前项，Esc 关闭面板。", ["空闲", "搜索中", "有结果", "无结果"], [{ name: "open", type: "boolean", defaultValue: "false", description: "面板打开状态。" }, { name: "onSelect", type: "(value: string) => void", defaultValue: "undefined", description: "命令选择回调。" }, { name: "filter", type: "(value, search) => number", defaultValue: "undefined", description: "自定义过滤。" }])
  defineDoc("dropdown-menu", "下拉菜单支持方向键导航、Home/End 跳转、Enter 选择和 Esc 关闭，菜单项可设置 disabled。", ["关闭", "打开", "高亮", "复选项", "单选项", "禁用项"], [{ name: "open", type: "boolean", defaultValue: "undefined", description: "受控打开状态。" }, { name: "defaultOpen", type: "boolean", defaultValue: "false", description: "非受控初始打开状态。" }, { name: "onOpenChange", type: "(open: boolean) => void", defaultValue: "undefined", description: "打开状态变化回调。" }, { name: "modal", type: "boolean", defaultValue: "true", description: "是否阻塞背景交互。" }])
  defineDoc("combobox", "组合框将文本输入与选项列表关联，支持输入过滤、上下键导航、清空和空结果提示。", ["空闲", "打开", "已选择", "可清空", "空结果"], [{ name: "options", type: "ComboboxOption[]", defaultValue: "required", description: "可选项，可标记 disabled 和 keywords。" }, { name: "value", type: "string", defaultValue: "undefined", description: "受控当前值。" }, { name: "defaultValue", type: "string", defaultValue: "\"\"", description: "非受控初始值。" }, { name: "onValueChange", type: "(value: string) => void", defaultValue: "undefined", description: "值变化回调。" }, { name: "clearable", type: "boolean", defaultValue: "false", description: "是否显示清空选项。" }, { name: "disabled", type: "boolean", defaultValue: "false", description: "禁止打开和选择。" }])
defineDoc("field", "字段统一承载标签、必填标记、控件和校验反馈，错误信息应与控件关联。", ["默认", "必填", "错误", "禁用"], [{ name: "label", type: "string", defaultValue: "undefined", description: "字段标签。" }, { name: "required", type: "boolean", defaultValue: "false", description: "显示必填标记。" }, { name: "error", type: "string", defaultValue: "undefined", description: "错误提示。" }, { name: "orientation", type: "vertical | horizontal", defaultValue: "vertical", description: "字段布局方向。" }])
  defineDoc("input-group", "输入框组将前后缀、按钮或单位组合到同一控件边界中，保持单一焦点路径。", ["默认", "带按钮", "带单位", "禁用"], [{ name: "children", type: "ReactNode", defaultValue: "required", description: "Input、InputGroupAddon 和 InputGroupButton 等组合内容。" }, { name: "className", type: "string", defaultValue: "undefined", description: "追加组合容器样式。" }])
  defineDoc("calendar", "日历支持月份切换、日期选择和键盘导航，选中日期应由 aria-selected 表达。", ["默认", "单日", "多日", "范围", "禁用日期"], [{ name: "mode", type: "single | multiple | range", defaultValue: "undefined", description: "选择模式，由 react-day-picker 提供。" }, { name: "selected", type: "Date | Date[] | DateRange", defaultValue: "undefined", description: "当前选中日期，类型随 mode 变化。" }, { name: "onSelect", type: "(value: Date | Date[] | DateRange | undefined) => void", defaultValue: "undefined", description: "日期选择回调，类型随 mode 变化。" }, { name: "disabled", type: "Matcher | Matcher[]", defaultValue: "undefined", description: "禁用日期规则。" }, { name: "locale", type: "Locale", defaultValue: "zhCN", description: "日历语言环境。" }, { name: "className", type: "string", defaultValue: "undefined", description: "追加日历根节点样式类。" }])
  defineDoc("date-picker", "日期选择器点击或按 Enter/Space 打开日历，选择日期后自动关闭；Esc 返回触发器，可清空模式会保留独立可访问按钮。", ["空值", "已选择", "打开日历", "可清空", "禁用"], [{ name: "value", type: "Date | undefined", defaultValue: "undefined", description: "受控日期值。" }, { name: "defaultValue", type: "Date | undefined", defaultValue: "undefined", description: "非受控初始日期。" }, { name: "onValueChange", type: "(value: Date | undefined) => void", defaultValue: "undefined", description: "选择或清空日期后的回调。" }, { name: "placeholder", type: "string", defaultValue: "选择日期", description: "空值时的提示文字。" }, { name: "dateFormat", type: "string", defaultValue: "yyyy年M月d日", description: "date-fns 日期格式字符串。" }, { name: "clearable", type: "boolean", defaultValue: "false", description: "已选择时显示清空按钮。" }, { name: "disabled", type: "boolean", defaultValue: "false", description: "禁用触发器并关闭已打开弹层。" }, { name: "aria-label", type: "string", defaultValue: "日期选择器", description: "触发器可访问名称。" }])
  defineDoc("toggle", "切换按钮以 aria-pressed 表达按下状态，重复点击在按下和释放之间切换。", ["关闭", "打开", "禁用", "实色", "描边"], [{ name: "pressed", type: "boolean", defaultValue: "undefined", description: "受控按下状态。" }, { name: "defaultPressed", type: "boolean", defaultValue: "false", description: "非受控初始状态。" }, { name: "onPressedChange", type: "(pressed: boolean) => void", defaultValue: "undefined", description: "状态变化回调。" }, { name: "variant", type: "default | outline | solid", defaultValue: "default", description: "视觉变体。" }, { name: "size", type: "sm | md | lg", defaultValue: "md", description: "尺寸变体。" }])
  defineDoc("toggle-group", "切换按钮组支持单选或多选模式，组内项目共享键盘导航和状态语义。", ["无选择", "单选", "多选", "实色", "描边"], [{ name: "type", type: "single | multiple", defaultValue: "single", description: "选择模式。" }, { name: "value", type: "string | string[]", defaultValue: "undefined", description: "受控值。" }, { name: "defaultValue", type: "string | string[]", defaultValue: "\"\" / []", description: "非受控初始值。" }, { name: "onValueChange", type: "(value) => void", defaultValue: "undefined", description: "选择变化回调。" }, { name: "variant", type: "default | outline | solid", defaultValue: "default", description: "组内项目视觉变体。" }, { name: "size", type: "sm | md | lg", defaultValue: "md", description: "组内项目尺寸。" }])
defineDoc("toast", "通知默认自动消失，也支持操作按钮和手动关闭；重要错误不应只依赖通知。", ["默认", "成功", "错误", "带操作"], [{ name: "title", type: "ReactNode", defaultValue: "undefined", description: "通知标题。" }, { name: "description", type: "ReactNode", defaultValue: "undefined", description: "通知详情。" }, { name: "duration", type: "number", defaultValue: "5000", description: "自动消失毫秒数。" }])
defineDoc("attachment", "附件支持拖拽和选择文件，上传前应校验类型、大小并提供进度和失败反馈。", ["空闲", "拖拽中", "上传中", "上传完成", "失败"], [{ name: "accept", type: "string", defaultValue: "undefined", description: "允许的文件类型。" }, { name: "multiple", type: "boolean", defaultValue: "false", description: "是否允许多选。" }, { name: "onUpload", type: "(files: File[]) => void", defaultValue: "required", description: "开始上传回调。" }])
defineDoc("input-otp", "一次性密码输入按位接收字符，支持粘贴填充、退格回退和完成回调。", ["空闲", "输入中", "完成", "错误"], [{ name: "maxLength", type: "number", defaultValue: "6", description: "验证码位数。" }, { name: "value", type: "string", defaultValue: "undefined", description: "受控验证码。" }, { name: "onComplete", type: "(value: string) => void", defaultValue: "undefined", description: "输入完成回调。" }])
defineDoc("questionnaire", "问卷按步骤组织问题，支持必答校验、草稿保存和完成提交。", ["未开始", "填写中", "校验错误", "已完成"], [{ name: "items", type: "Question[]", defaultValue: "required", description: "问题定义。" }, { name: "values", type: "Record<string, unknown>", defaultValue: "{}", description: "当前答案。" }, { name: "onSubmit", type: "(values) => void", defaultValue: "required", description: "提交回调。" }])
defineDoc("alert", "提示用于展示持续可见的上下文反馈；错误提示应使用 role=alert，普通信息不抢占焦点。", ["默认", "信息", "成功", "警告", "危险"], [{ name: "variant", type: "default | success | warning | destructive", defaultValue: "default", description: "提示语义。" }, { name: "title", type: "ReactNode", defaultValue: "undefined", description: "提示标题。" }, { name: "children", type: "ReactNode", defaultValue: "required", description: "提示内容。" }])
defineDoc("alert-dialog", "警告对话框用于不可逆或高风险操作，必须要求用户明确确认，并在关闭后恢复触发器焦点。", ["关闭", "打开", "危险", "提交中"], [{ name: "open", type: "boolean", defaultValue: "undefined", description: "受控打开状态。" }, { name: "onOpenChange", type: "(open: boolean) => void", defaultValue: "undefined", description: "状态变化回调。" }, { name: "action", type: "ReactNode", defaultValue: "required", description: "明确的确认操作。" }, { name: "cancel", type: "ReactNode", defaultValue: "required", description: "取消操作。" }])
defineDoc("aspect-ratio", "纵横比容器在响应式布局中保持媒体比例，内容由调用方负责裁切方式。", ["1:1", "4:3", "16:9", "自定义"], [{ name: "ratio", type: "number", defaultValue: "1", description: "宽高比数值。" }, { name: "children", type: "ReactNode", defaultValue: "required", description: "媒体或内容。" }])
defineDoc("bubble", "气泡用于短消息或上下文内容，方向、头像和状态应通过组合属性表达。", ["左侧", "右侧", "系统消息", "加载中"], [{ name: "side", type: "left | right", defaultValue: "left", description: "气泡对齐方向。" }, { name: "status", type: "sent | pending | failed", defaultValue: "sent", description: "消息状态。" }, { name: "children", type: "ReactNode", defaultValue: "required", description: "消息内容。" }])
defineDoc("button-group", "按钮组将相关操作放入一个边界，方向键在按钮间移动，主次操作仍由各按钮 variant 决定。", ["水平", "垂直", "分段", "带下拉"], [{ name: "orientation", type: "horizontal | vertical", defaultValue: "horizontal", description: "按钮排列方向。" }, { name: "children", type: "ReactNode", defaultValue: "required", description: "组内按钮。" }, { name: "disabled", type: "boolean", defaultValue: "false", description: "禁用整组。" }])
defineDoc("carousel", "轮播支持上一项、下一项、键盘导航和当前页指示；自动播放必须允许暂停。", ["单项", "多项", "循环", "带指示器"], [{ name: "opts", type: "CarouselOptions", defaultValue: "{}", description: "滚动与循环配置。" }, { name: "orientation", type: "horizontal | vertical", defaultValue: "horizontal", description: "滚动方向。" }, { name: "onSelect", type: "(index: number) => void", defaultValue: "undefined", description: "当前项变化回调。" }])
defineDoc("chart", "图表从 HDesign 图表色变量取色，必须同时提供图例、数值标签或可访问摘要。", ["折线", "柱状", "面积", "饼图", "空数据"], [{ name: "data", type: "ChartData[]", defaultValue: "[]", description: "可视化数据。" }, { name: "config", type: "ChartConfig", defaultValue: "required", description: "序列、标签与颜色映射。" }, { name: "ariaLabel", type: "string", defaultValue: "required", description: "图表内容摘要。" }])
defineDoc("collapsible", "可折叠区域支持 Enter/Space 切换，并通过 aria-expanded 和 aria-controls 关联内容。", ["收起", "展开", "禁用"], [{ name: "open", type: "boolean", defaultValue: "undefined", description: "受控展开状态。" }, { name: "onOpenChange", type: "(open: boolean) => void", defaultValue: "undefined", description: "展开状态变化回调。" }, { name: "disabled", type: "boolean", defaultValue: "false", description: "禁止切换。" }])
  defineDoc("context-menu", "上下文菜单通过右键、Shift+F10 或 ContextMenu 键打开，支持方向键导航、Esc 关闭和禁用项。", ["关闭", "打开", "子菜单", "复选项", "单选项", "禁用项"], [{ name: "children", type: "ReactNode", defaultValue: "required", description: "ContextMenuTrigger 与 ContextMenuContent 组合。" }, { name: "onSelect", type: "() => void", defaultValue: "undefined", description: "菜单项执行回调。" }, { name: "disabled", type: "boolean", defaultValue: "false", description: "禁用菜单项。" }])
  defineDoc("data-table", "数据表格组合排序、行选择与空状态；列定义和数据由调用方控制。", ["默认", "排序", "行选择", "空数据", "紧凑密度"], [{ name: "columns", type: "DataTableColumn<T>[]", defaultValue: "required", description: "列定义，可配置 accessor、cell 和 sortable。" }, { name: "data", type: "T[]", defaultValue: "[]", description: "行数据。" }, { name: "selectedRowId", type: "string", defaultValue: "undefined", description: "受控选中行 id。" }, { name: "onRowSelect", type: "(row: T) => void", defaultValue: "undefined", description: "点击或 Enter/Space 选择行。" }, { name: "onSortChange", type: "(columnId, direction) => void", defaultValue: "undefined", description: "可排序列变化回调。" }, { name: "density", type: "compact | default | comfortable", defaultValue: "default", description: "表格密度。" }])
componentDocConfigs["date-picker"] = {
  usage: 'import { DatePicker } from "@/components/ui/date-picker"\n\n<DatePicker value={date} onValueChange={setDate} clearable />',
  interaction: "日期选择器组合触发器、气泡日历和清空操作；点击日期后关闭弹层并回收焦点，Esc 或点击外部可取消选择。",
  variants: ["单日", "可清空", "自定义格式", "禁用"],
  controlled: true,
  events: ["onValueChange"],
  anatomy: ["DatePicker root", "Calendar trigger", "Calendar popover", "Clear action"],
  api: [
    { name: "value", type: "Date", defaultValue: "undefined", description: "受控当前日期。" },
    { name: "defaultValue", type: "Date", defaultValue: "undefined", description: "非受控初始日期。" },
    { name: "onValueChange", type: "(value: Date | undefined) => void", defaultValue: "undefined", description: "日期选择或清空后的回调。" },
    { name: "placeholder", type: "string", defaultValue: "选择日期", description: "未选择日期时的占位文本。" },
    { name: "disabled", type: "boolean", defaultValue: "false", description: "禁用触发器和日历交互。" },
    { name: "clearable", type: "boolean", defaultValue: "false", description: "有值时显示清空按钮。" },
    { name: "dateFormat", type: "string", defaultValue: "yyyy年M月d日", description: "date-fns 日期格式字符串。" },
    { name: "className", type: "string", defaultValue: "undefined", description: "追加根节点样式类。" },
    { name: "aria-label", type: "string", defaultValue: "日期选择器", description: "触发按钮的可访问名称。" },
  ],
}
defineDoc("direction", "方向提供器统一子树的 LTR/RTL 布局方向，并传递给支持方向感知的原语。", ["LTR", "RTL", "继承"], [{ name: "dir", type: "ltr | rtl", defaultValue: "ltr", description: "文本与布局方向。" }, { name: "children", type: "ReactNode", defaultValue: "required", description: "应用方向的子树。" }])
  defineDoc("form", "表单只负责提交语义和字段组合，校验规则由调用方或表单库拥有；loading 时阻止重复提交并保留 aria-busy。", ["空闲", "填写中", "校验错误", "提交中"], [{ name: "loading", type: "boolean", defaultValue: "false", description: "提交中的锁定状态，阻止重复提交。" }, { name: "onSubmit", type: "FormEventHandler<HTMLFormElement>", defaultValue: "undefined", description: "原生表单提交回调。" }, { name: "className", type: "string", defaultValue: "undefined", description: "追加表单布局样式。" }, { name: "children", type: "ReactNode", defaultValue: "required", description: "FormItem、FormControl 和操作按钮。" }])
  defineDoc("hover-card", "悬停卡片在 hover 或 focus 后展示补充信息，移开或 Esc 后关闭，不应承载关键操作。", ["隐藏", "可见", "延迟", "不同方向"], [{ name: "open", type: "boolean", defaultValue: "undefined", description: "受控打开状态。" }, { name: "defaultOpen", type: "boolean", defaultValue: "false", description: "非受控初始状态。" }, { name: "onOpenChange", type: "(open: boolean) => void", defaultValue: "undefined", description: "打开状态变化回调。" }, { name: "openDelay", type: "number", defaultValue: "700", description: "打开延迟毫秒数。" }, { name: "closeDelay", type: "number", defaultValue: "300", description: "关闭延迟毫秒数。" }, { name: "sideOffset", type: "number", defaultValue: "6", description: "浮层与触发器距离。" }])
defineDoc("item", "列表项统一图标、标题、说明和尾部操作，选中与禁用状态保留语义。", ["默认", "带图标", "选中", "禁用"], [{ name: "title", type: "ReactNode", defaultValue: "required", description: "列表项标题。" }, { name: "description", type: "ReactNode", defaultValue: "undefined", description: "补充说明。" }, { name: "selected", type: "boolean", defaultValue: "false", description: "选中状态。" }, { name: "onSelect", type: "() => void", defaultValue: "undefined", description: "选择回调。" }])
defineDoc("kbd", "快捷键标记仅展示键位，不捕获键盘事件；应与对应操作说明一起使用。", ["单键", "组合键", "序列"], [{ name: "children", type: "ReactNode", defaultValue: "required", description: "键位文本。" }, { name: "className", type: "string", defaultValue: "undefined", description: "附加样式。" }])
defineDoc("label", "标签通过 htmlFor 与控件 id 关联，点击标签可聚焦或切换对应控件。", ["默认", "必填", "禁用"], [{ name: "htmlFor", type: "string", defaultValue: "undefined", description: "关联控件 id。" }, { name: "required", type: "boolean", defaultValue: "false", description: "显示必填标记。" }, { name: "children", type: "ReactNode", defaultValue: "required", description: "标签内容。" }])
  defineDoc("marker", "标记用于定位或强调数据点，颜色之外还应提供形状或文本语义。", ["默认", "分隔线", "边框", "带图标"], [{ name: "variant", type: "default | separator | border", defaultValue: "default", description: "标记容器变体。" }, { name: "children", type: "ReactNode", defaultValue: "required", description: "MarkerIcon 与 MarkerContent 组合内容。" }, { name: "className", type: "string", defaultValue: "undefined", description: "追加样式类。" }])
  defineDoc("menubar", "菜单栏用于应用级命令；点击触发器打开菜单，菜单项执行后关闭当前菜单。", ["空闲", "打开", "高亮", "分隔线"], [{ name: "children", type: "ReactNode", defaultValue: "required", description: "MenubarMenu、MenubarTrigger 和 MenubarContent 组合。" }, { name: "value", type: "string", defaultValue: "required", description: "MenubarMenu 的唯一值。" }, { name: "onClick", type: "MouseEventHandler<HTMLButtonElement>", defaultValue: "undefined", description: "菜单项执行回调。" }])
  defineDoc("message", "消息展示正文、头像、来源和尾部状态；Message 只负责布局，业务状态由组合内容表达。", ["左侧消息", "右侧消息", "幽灵样式", "带头像"], [{ name: "align", type: "start | end", defaultValue: "start", description: "消息在容器中的对齐方向。" }, { name: "variant", type: "default | ghost", defaultValue: "default", description: "消息气泡视觉变体。" }, { name: "children", type: "ReactNode", defaultValue: "required", description: "MessageAvatar、MessageContent 等组合内容。" }])
defineDoc("message-scroller", "消息滚动器在用户位于底部时自动跟随新消息，用户上滚后暂停并提供返回底部按钮。", ["跟随底部", "用户上滚", "新消息", "加载历史"], [{ name: "follow", type: "boolean", defaultValue: "true", description: "是否自动跟随底部。" }, { name: "onAtBottomChange", type: "(atBottom: boolean) => void", defaultValue: "undefined", description: "底部状态回调。" }, { name: "children", type: "ReactNode", defaultValue: "required", description: "消息列表。" }])
  defineDoc("native-select", "原生选择器保留浏览器平台交互和移动端原生选择体验。", ["默认", "已选择", "错误", "禁用"], [{ name: "value", type: "string", defaultValue: "undefined", description: "受控选中值。" }, { name: "onChange", type: "ChangeEventHandler<HTMLSelectElement>", defaultValue: "undefined", description: "原生变更事件。" }, { name: "disabled", type: "boolean", defaultValue: "false", description: "禁止选择。" }, { name: "children", type: "ReactNode", defaultValue: "required", description: "option 选项内容。" }])
  defineDoc("navigation-menu", "导航菜单支持顶部导航、嵌套面板、当前项高亮和键盘访问。", ["空闲", "打开", "激活", "链接列表"], [{ name: "children", type: "ReactNode", defaultValue: "required", description: "NavigationMenuList 与 NavigationMenuItem 组合。" }, { name: "value", type: "string", defaultValue: "menu", description: "NavigationMenuItem 的唯一值。" }, { name: "href", type: "string", defaultValue: "undefined", description: "NavigationMenuLink 的导航地址。" }])
defineDoc("resizable", "可调整大小面板通过拖拽手柄改变比例，支持键盘步进和最小/最大尺寸约束。", ["水平", "垂直", "带手柄", "折叠"], [{ name: "direction", type: "horizontal | vertical", defaultValue: "horizontal", description: "面板排列方向。" }, { name: "defaultSize", type: "number", defaultValue: "50", description: "初始百分比。" }, { name: "minSize / maxSize", type: "number", defaultValue: "10 / 90", description: "尺寸边界。" }, { name: "onResize", type: "(size: number) => void", defaultValue: "undefined", description: "尺寸变化回调。" }])
defineDoc("scroll-area", "滚动区域提供一致滚动条与可访问滚动行为，内容尺寸仍由布局决定。", ["垂直", "水平", "双向", "自动隐藏"], [{ name: "type", type: "auto | always | scroll | hover", defaultValue: "hover", description: "滚动条显示策略。" }, { name: "scrollHideDelay", type: "number", defaultValue: "600", description: "隐藏延迟毫秒数。" }, { name: "children", type: "ReactNode", defaultValue: "required", description: "可滚动内容。" }])
  defineDoc("sheet", "侧边页用于补充任务，继承对话框的焦点管理，并可从四个方向出现。", ["左侧", "右侧", "顶部", "底部"], [{ name: "side", type: "top | right | bottom | left", defaultValue: "right", description: "出现方向。" }, { name: "open", type: "boolean", defaultValue: "undefined", description: "受控打开状态。" }, { name: "onOpenChange", type: "(open: boolean) => void", defaultValue: "undefined", description: "状态变化回调。" }, { name: "showClose", type: "boolean", defaultValue: "true", description: "是否显示关闭按钮。" }])
defineDoc("sidebar", "侧栏管理桌面展开、折叠和移动端抽屉状态，导航项必须保留当前页语义。", ["展开", "图标折叠", "移动端", "悬浮"], [{ name: "open", type: "boolean", defaultValue: "true", description: "桌面展开状态。" }, { name: "onOpenChange", type: "(open: boolean) => void", defaultValue: "undefined", description: "展开状态回调。" }, { name: "collapsible", type: "offcanvas | icon | none", defaultValue: "offcanvas", description: "折叠模式。" }, { name: "side", type: "left | right", defaultValue: "left", description: "侧栏位置。" }])
defineDoc("typography", "字样组件映射 HDesign 字体变量，保持标题、正文、引用和代码的语义层级。", ["展示标题", "章节标题", "正文", "引用", "列表", "代码"], [{ name: "as", type: "ElementType", defaultValue: "p", description: "渲染的语义元素。" }, { name: "variant", type: "display | h1 | h2 | body | small | code", defaultValue: "body", description: "字体层级。" }, { name: "children", type: "ReactNode", defaultValue: "required", description: "文本内容。" }])
defineDoc("icon", "图标适配层将 Tabler Icons 映射为稳定的 HDesignIconName，调用方可替换尺寸、线宽和 SVG 属性。", ["默认", "操作图标", "状态图标", "自定义尺寸", "自定义线宽"], [{ name: "name", type: "HDesignIconName", defaultValue: "required", description: "Tabler 图标名称映射。" }, { name: "size", type: "number | string", defaultValue: "16", description: "SVG 宽高。" }, { name: "strokeWidth", type: "number", defaultValue: "1.8", description: "图标线宽。" }, { name: "aria-label", type: "string", defaultValue: "undefined", description: "需要被读出的图标标签；无标签时默认隐藏。" }])
defineDoc("sonner", "通知容器通过 toast API 管理全局反馈队列，支持成功、错误、操作和自动消失。", ["隐藏", "成功", "错误", "带操作", "加载中"], [{ name: "position", type: "ToasterProps['position']", defaultValue: "bottom-right", description: "通知队列位置。" }, { name: "duration", type: "number", defaultValue: "4000", description: "默认自动消失时长。" }, { name: "richColors", type: "boolean", defaultValue: "false", description: "是否启用语义色。" }, { name: "closeButton", type: "boolean", defaultValue: "false", description: "是否显示关闭按钮。" }])
defineDoc("accordion", "手风琴由根节点统一管理展开值；触发器支持 Enter/Space 和方向键，内容高度动画来自 Radix 测量变量。", ["单项", "多项", "可折叠", "禁用"], [{ name: "type", type: "single | multiple", defaultValue: "required", description: "单项或多项展开模式。" }, { name: "value", type: "string | string[]", defaultValue: "undefined", description: "受控展开项。" }, { name: "defaultValue", type: "string | string[]", defaultValue: "undefined", description: "非受控初始展开项。" }, { name: "onValueChange", type: "(value) => void", defaultValue: "undefined", description: "展开项变化回调。" }, { name: "collapsible", type: "boolean", defaultValue: "false", description: "单项模式下是否允许全部收起。" }, { name: "disabled", type: "boolean", defaultValue: "false", description: "禁用单个 AccordionItem。" }])
defineDoc("dialog", "对话框打开后锁定背景滚动并将焦点移入内容；Esc、遮罩或关闭按钮退出后恢复触发器焦点。", ["非受控", "受控", "隐藏关闭按钮", "表单内容"], [{ name: "open", type: "boolean", defaultValue: "undefined", description: "受控打开状态。" }, { name: "defaultOpen", type: "boolean", defaultValue: "false", description: "非受控初始打开状态。" }, { name: "onOpenChange", type: "(open: boolean) => void", defaultValue: "undefined", description: "打开状态变化回调。" }, { name: "modal", type: "boolean", defaultValue: "true", description: "是否阻塞背景交互。" }, { name: "showClose", type: "boolean", defaultValue: "true", description: "DialogContent 是否显示关闭按钮。" }])
defineDoc("drawer", "抽屉沿用对话框的焦点和遮罩语义，可从四个方向进入；内容过长时仅抽屉主体滚动。", ["右侧", "左侧", "顶部", "底部", "隐藏关闭按钮"], [{ name: "open", type: "boolean", defaultValue: "undefined", description: "受控打开状态。" }, { name: "defaultOpen", type: "boolean", defaultValue: "false", description: "非受控初始打开状态。" }, { name: "onOpenChange", type: "(open: boolean) => void", defaultValue: "undefined", description: "打开状态变化回调。" }, { name: "side", type: "left | right | top | bottom", defaultValue: "right", description: "DrawerContent 出现方向。" }, { name: "showClose", type: "boolean", defaultValue: "true", description: "是否显示关闭按钮。" }])
defineDoc("input", "输入框保留原生输入事件和 ref，并将前置图标、尾部动作、尺寸与错误状态组合在同一焦点边界。", ["小号", "默认", "大号", "带前置图标", "带尾部动作", "错误"], [{ name: "size", type: "sm | md | lg", defaultValue: "md", description: "输入框高度。" }, { name: "leadingIcon", type: "HDesignIconName", defaultValue: "undefined", description: "前置 Tabler 图标。" }, { name: "trailingIcon", type: "HDesignIconName", defaultValue: "undefined", description: "尾部 Tabler 图标。" }, { name: "onTrailingIconClick", type: "() => void", defaultValue: "undefined", description: "尾部图标操作回调。" }, { name: "trailingIconAriaLabel", type: "string", defaultValue: "输入框操作", description: "尾部按钮可访问名称。" }, { name: "error", type: "boolean", defaultValue: "false", description: "设置错误边框和 aria-invalid。" }, { name: "disabled", type: "boolean", defaultValue: "false", description: "禁用原生输入。" }])
defineDoc("textarea", "多行输入框使用原生 textarea，默认允许垂直调整尺寸；错误态同时设置视觉边界与 aria-invalid。", ["默认", "已有内容", "错误", "禁用", "只读"], [{ name: "value", type: "string", defaultValue: "undefined", description: "受控文本值。" }, { name: "defaultValue", type: "string", defaultValue: "undefined", description: "非受控初始值。" }, { name: "rows", type: "number", defaultValue: "undefined", description: "可见文本行数。" }, { name: "error", type: "boolean", defaultValue: "false", description: "设置错误边框和 aria-invalid。" }, { name: "disabled", type: "boolean", defaultValue: "false", description: "禁用输入。" }, { name: "readOnly", type: "boolean", defaultValue: "false", description: "只读但仍可选择文本。" }])
defineDoc("pagination", "分页限制页码在有效范围内，当前页使用 aria-current；上一页和下一页在边界自动禁用。", ["第一页", "中间页", "末页", "大量页码", "禁用"], [{ name: "page", type: "number", defaultValue: "required", description: "当前页，从 1 开始。" }, { name: "pageCount", type: "number", defaultValue: "required", description: "总页数；小于等于 1 时不渲染。" }, { name: "onPageChange", type: "(page: number) => void", defaultValue: "required", description: "页码变化回调。" }, { name: "siblingCount", type: "number", defaultValue: "1", description: "当前页两侧展示页码数量。" }, { name: "disabled", type: "boolean", defaultValue: "false", description: "禁用全部分页操作。" }])
defineDoc("popover", "气泡卡片锚定触发器定位，支持受控和非受控状态；Esc 或点击外部关闭并恢复焦点。", ["居中", "起始对齐", "末端对齐", "受控"], [{ name: "open", type: "boolean", defaultValue: "undefined", description: "受控打开状态。" }, { name: "defaultOpen", type: "boolean", defaultValue: "false", description: "非受控初始打开状态。" }, { name: "onOpenChange", type: "(open: boolean) => void", defaultValue: "undefined", description: "状态变化回调。" }, { name: "align", type: "start | center | end", defaultValue: "center", description: "PopoverContent 对齐方式。" }, { name: "side", type: "top | right | bottom | left", defaultValue: "bottom", description: "优先出现方向。" }, { name: "sideOffset", type: "number", defaultValue: "6", description: "与触发器的间距。" }])
defineDoc("radio-group", "单选组通过 value/onValueChange 管理互斥选择，方向键在项目间移动且禁用项不会被选中。", ["水平", "垂直", "已选择", "禁用"], [{ name: "value", type: "string", defaultValue: "undefined", description: "受控选中值。" }, { name: "defaultValue", type: "string", defaultValue: "undefined", description: "非受控初始值。" }, { name: "onValueChange", type: "(value: string) => void", defaultValue: "undefined", description: "选中值变化回调。" }, { name: "orientation", type: "horizontal | vertical", defaultValue: "undefined", description: "键盘导航方向。" }, { name: "disabled", type: "boolean", defaultValue: "false", description: "禁用整组或单项。" }])
defineDoc("select", "选择器打开后支持方向键、高亮、Enter 选择和 Esc 关闭；值变化由 Radix Select 的受控契约提供。", ["空值", "已选择", "禁用", "长列表"], [{ name: "value", type: "string", defaultValue: "undefined", description: "受控选中值。" }, { name: "defaultValue", type: "string", defaultValue: "undefined", description: "非受控初始值。" }, { name: "onValueChange", type: "(value: string) => void", defaultValue: "undefined", description: "选择变化回调。" }, { name: "open", type: "boolean", defaultValue: "undefined", description: "受控弹层状态。" }, { name: "onOpenChange", type: "(open: boolean) => void", defaultValue: "undefined", description: "弹层状态变化回调。" }, { name: "position", type: "item-aligned | popper", defaultValue: "popper", description: "SelectContent 定位策略。" }, { name: "disabled", type: "boolean", defaultValue: "false", description: "禁用触发器或选项。" }])
defineDoc("switch", "开关点击或按 Space 切换 checked，受控和非受控模式均保留原生 switch 角色与禁用语义。", ["关闭", "打开", "禁用", "必填"], [{ name: "checked", type: "boolean", defaultValue: "undefined", description: "受控开关状态。" }, { name: "defaultChecked", type: "boolean", defaultValue: "false", description: "非受控初始状态。" }, { name: "onCheckedChange", type: "(checked: boolean) => void", defaultValue: "undefined", description: "状态变化回调。" }, { name: "disabled", type: "boolean", defaultValue: "false", description: "禁用开关。" }, { name: "required", type: "boolean", defaultValue: "false", description: "参与表单必填校验。" }, { name: "name", type: "string", defaultValue: "undefined", description: "表单字段名。" }])
defineDoc("tabs", "选项卡使用 roving tabindex，方向键移动焦点；automatic 模式随焦点切换，manual 模式需 Enter/Space 激活。", ["下划线", "实色", "禁用项", "垂直"], [{ name: "value", type: "string", defaultValue: "undefined", description: "受控激活值。" }, { name: "defaultValue", type: "string", defaultValue: "undefined", description: "非受控初始值。" }, { name: "onValueChange", type: "(value: string) => void", defaultValue: "undefined", description: "激活项变化回调。" }, { name: "orientation", type: "horizontal | vertical", defaultValue: "horizontal", description: "布局与方向键导航方向。" }, { name: "activationMode", type: "automatic | manual", defaultValue: "automatic", description: "聚焦后是否自动激活。" }, { name: "disabled", type: "boolean", defaultValue: "false", description: "禁用单个 TabsTrigger。" }])
defineDoc("tooltip", "文字提示在悬停或键盘聚焦后出现，离开、失焦或按 Esc 隐藏；不可承载必须点击的交互内容。", ["顶部", "右侧", "底部", "左侧", "即时显示"], [{ name: "delayDuration", type: "number", defaultValue: "700", description: "TooltipProvider 或 Tooltip 的打开延迟。" }, { name: "open", type: "boolean", defaultValue: "undefined", description: "受控打开状态。" }, { name: "defaultOpen", type: "boolean", defaultValue: "false", description: "非受控初始状态。" }, { name: "onOpenChange", type: "(open: boolean) => void", defaultValue: "undefined", description: "状态变化回调。" }, { name: "side", type: "top | right | bottom | left", defaultValue: "top", description: "TooltipContent 优先方向。" }, { name: "sideOffset", type: "number", defaultValue: "6", description: "与触发器的间距。" }])
defineDoc("charge-item-row", "收费项目行将项目、分类、单价、数量和小计放在同一行，数量按钮与删除操作都保留禁用边界。", ["默认", "选中", "禁用", "数量调整"], [{ name: "name", type: "string", defaultValue: "required", description: "收费项目名称。" }, { name: "category", type: "string", defaultValue: "required", description: "项目分类。" }, { name: "quantity", type: "number", defaultValue: "required", description: "当前数量，最小值由调用方控制。" }, { name: "unitPrice", type: "number", defaultValue: "required", description: "单价，按两位小数展示。" }, { name: "selected", type: "boolean", defaultValue: "false", description: "行选中状态。" }, { name: "disabled", type: "boolean", defaultValue: "false", description: "禁用数量和删除操作。" }, { name: "onQuantityChange", type: "(quantity: number) => void", defaultValue: "undefined", description: "数量变化回调。" }, { name: "onRemove", type: "() => void", defaultValue: "undefined", description: "删除行回调。" }])
defineDoc("charge-items-card", "收费项目卡片负责列表级加载和空状态，并将每一行的数量与删除事件向上透传。", ["有项目", "加载中", "空状态", "数量更新"], [{ name: "items", type: "ChargeItemRowProps[]", defaultValue: "required", description: "收费项目行数据。" }, { name: "loading", type: "boolean", defaultValue: "false", description: "显示加载状态。" }, { name: "emptyMessage", type: "string", defaultValue: "暂无收费项目", description: "空列表提示。" }, { name: "onItemChange", type: "(index: number, quantity: number) => void", defaultValue: "undefined", description: "行数量变化回调。" }, { name: "onRemove", type: "(index: number) => void", defaultValue: "undefined", description: "行删除回调。" }])
defineDoc("charge-project-list", "收费项目列表将项目按组折叠展示，搜索会同步过滤组和项目，勾选状态由 selectedIds 受控。", ["默认", "已选择", "搜索过滤", "分组折叠", "空状态", "加载中"], [{ name: "groups", type: "ChargeProjectGroup[]", defaultValue: "required", description: "分组及其收费项目。" }, { name: "selectedIds", type: "string[]", defaultValue: "[]", description: "受控选中项目 id。" }, { name: "onSelectionChange", type: "(ids: string[]) => void", defaultValue: "undefined", description: "勾选集合变化回调。" }, { name: "onSearch", type: "(value: string) => void", defaultValue: "undefined", description: "搜索提交回调。" }, { name: "loading", type: "boolean", defaultValue: "false", description: "显示加载状态。" }, { name: "emptyMessage", type: "string", defaultValue: "暂无收费项目", description: "没有匹配项时的提示。" }])
defineDoc("charge-detail-panel", "收费详情面板在未选择时显示空状态，选择后展示价格、数量、说明和执行提示，并按 readonly 控制编辑。", ["未选择", "已选择", "可编辑", "只读"], [{ name: "item", type: "ChargeDetail | undefined", defaultValue: "undefined", description: "当前收费项目详情。" }, { name: "onEdit", type: "() => void", defaultValue: "undefined", description: "编辑操作回调。" }, { name: "onAdd", type: "() => void", defaultValue: "undefined", description: "加入收费单回调。" }, { name: "readonly", type: "boolean", defaultValue: "false", description: "禁用编辑按钮。" }])
defineDoc("cashier-patient-editor", "患者信息编辑器以受控 value 管理患者上下文，保存期间通过 saving 和 loading 防止重复提交。", ["编辑中", "保存中", "必填", "只读编号"], [{ name: "value", type: "CashierPatient", defaultValue: "required", description: "患者信息对象。" }, { name: "onChange", type: "(value: CashierPatient) => void", defaultValue: "required", description: "字段变化回调。" }, { name: "onSave", type: "() => void", defaultValue: "undefined", description: "保存回调。" }, { name: "saving", type: "boolean", defaultValue: "false", description: "保存中状态。" }])
defineDoc("cashier-benefits-panel", "医保优惠面板用单选组表达互斥方案，选项可标记不可用，加载与空状态由面板统一呈现。", ["可用", "已选择", "不可用", "加载中", "空状态"], [{ name: "options", type: "BenefitOption[]", defaultValue: "required", description: "优惠方案数组。" }, { name: "value", type: "string", defaultValue: "undefined", description: "受控当前方案 id。" }, { name: "onValueChange", type: "(id: string) => void", defaultValue: "undefined", description: "方案切换回调。" }, { name: "loading", type: "boolean", defaultValue: "false", description: "显示加载状态。" }])
defineDoc("patient-summary", "患者摘要在紧凑卡片中展示身份与就诊上下文，性别通过受控选择器修改，readonly 时保留只读展示。", ["默认", "性别选择", "只读", "缺省年龄"], [{ name: "name", type: "string", defaultValue: "required", description: "患者姓名。" }, { name: "patientNo", type: "string", defaultValue: "required", description: "患者编号。" }, { name: "gender", type: "male | female | unknown", defaultValue: "required", description: "当前性别值。" }, { name: "age", type: "number", defaultValue: "undefined", description: "年龄。" }, { name: "department", type: "string", defaultValue: "undefined", description: "就诊科室。" }, { name: "readonly", type: "boolean", defaultValue: "false", description: "禁用性别选择。" }, { name: "onGenderChange", type: "(gender) => void", defaultValue: "undefined", description: "性别变化回调。" }])
defineDoc("recommendation-drawer", "收费推荐抽屉继承对话框的焦点管理，分组支持折叠，点击推荐项后通过 onSelect 返回项目并由调用方关闭。", ["关闭", "打开", "分组展开", "空状态"], [{ name: "open", type: "boolean", defaultValue: "required", description: "抽屉是否打开。" }, { name: "groups", type: "RecommendationGroup[]", defaultValue: "required", description: "推荐项目分组。" }, { name: "onOpenChange", type: "(open: boolean) => void", defaultValue: "required", description: "打开状态变化回调。" }, { name: "onSelect", type: "(item) => void", defaultValue: "required", description: "推荐项目选择回调。" }])
defineDoc("cashier-workspace", "收银工作台组合患者摘要、收费项目卡片和推荐抽屉，数量变化与删除操作通过 onItemsChange 向外同步。", ["默认", "打开推荐", "更新数量", "移除项目"], [{ name: "patient", type: "PatientSummaryProps", defaultValue: "required", description: "患者上下文。" }, { name: "items", type: "ChargeItemRowProps[]", defaultValue: "required", description: "当前收费项目。" }, { name: "recommendations", type: "RecommendationGroup[]", defaultValue: "[]", description: "推荐项目分组。" }, { name: "onItemsChange", type: "(items) => void", defaultValue: "undefined", description: "收费项目变化回调。" }, { name: "onRecommendationSelect", type: "(item) => void", defaultValue: "undefined", description: "推荐项目选择回调。" }])
componentDocConfigs.icon.usage = 'import { HDesignIcon } from "@/icons"\n\n<HDesignIcon name="search" size={16} />'
componentDocConfigs.sonner.usage = 'import { toast, Toaster } from "@/components/ui/toast"\n\n<Toaster />\n<Button onClick={() => toast.success("已保存")}>显示通知</Button>'
componentDocConfigs["charge-item-row"].usage = 'import { ChargeItemRow } from "@/medical/charge-item-row"\n\n<ChargeItemRow name="基础检查" category="检查" quantity={1} unitPrice={120} onQuantityChange={setQuantity} />'
componentDocConfigs["charge-items-card"].usage = 'import { ChargeItemsCard } from "@/medical/charge-items-card"\n\n<ChargeItemsCard items={items} onItemChange={updateQuantity} onRemove={removeItem} />'
componentDocConfigs["charge-project-list"].usage = 'import { ChargeProjectList } from "@/medical/charge-project-list"\n\n<ChargeProjectList groups={groups} selectedIds={selectedIds} onSelectionChange={setSelectedIds} />'
componentDocConfigs["charge-detail-panel"].usage = 'import { ChargeDetailPanel } from "@/medical/charge-detail-panel"\n\n<ChargeDetailPanel item={selectedItem} onAdd={addItem} />'
componentDocConfigs["cashier-patient-editor"].usage = 'import { CashierPatientEditor } from "@/medical/cashier-patient-editor"\n\n<CashierPatientEditor value={patient} onChange={setPatient} onSave={savePatient} />'
componentDocConfigs["cashier-benefits-panel"].usage = 'import { CashierBenefitsPanel } from "@/medical/cashier-benefits-panel"\n\n<CashierBenefitsPanel options={benefits} value={benefitId} onValueChange={setBenefitId} />'
componentDocConfigs["patient-summary"].usage = 'import { PatientSummary } from "@/medical/patient-summary"\n\n<PatientSummary name="患者姓名" patientNo="P-2024-0001" gender="unknown" age={32} />'
componentDocConfigs["recommendation-drawer"].usage = 'import { RecommendationDrawer } from "@/medical/recommendation-drawer"\n\n<RecommendationDrawer open={open} groups={groups} onOpenChange={setOpen} onSelect={addRecommendation} />'
componentDocConfigs["cashier-workspace"].usage = 'import { CashierWorkspace } from "@/templates/cashier-workspace"\n\n<CashierWorkspace patient={patient} items={items} recommendations={recommendations} />'
componentDocConfigs.form.usage = 'import { Form, FormControl, FormDescription, FormItem, FormLabel, FormMessage } from "@/components/form"\n\n<Form onSubmit={handleSubmit}>\n  <FormItem>\n    <FormLabel htmlFor="patient-name">患者姓名</FormLabel>\n    <FormControl><Input id="patient-name" /></FormControl>\n    <FormDescription>保存后可继续编辑。</FormDescription>\n    <FormMessage />\n  </FormItem>\n  <Button type="submit">保存</Button>\n</Form>'

/*
 * The upstream site treats examples as first-class documentation, rather than
 * a single preview followed by a prop dump. Keep the catalog data-driven so a
 * new component can add named examples without changing the page layout.
 */
const docExampleCatalog: Record<string, DocExample[]> = {
  button: [
    { title: "主要按钮", description: "用于页面中最重要的提交或继续操作。", variant: "主要", code: '<Button variant="primary">保存更改</Button>' },
    { title: "次要与描边", description: "降低操作层级，避免多个主要按钮竞争注意力。", variant: "描边", code: '<Button variant="outline">取消</Button>' },
    { title: "危险操作", description: "仅用于删除、撤销等不可逆操作。", variant: "危险", code: '<Button variant="danger">删除记录</Button>' },
    { title: "加载与禁用", description: "异步提交期间锁定重复操作并保留 busy 语义。", state: "加载中", code: '<Button loading>正在保存</Button>' },
    { title: "组件尺寸", description: "小、默认和大尺寸共享相同的视觉层级。", variant: "尺寸", code: '<Button size="sm">小号</Button>\n<Button size="md">默认</Button>\n<Button size="lg">大号</Button>' },
  ],
  alert: [
    { title: "信息提示", description: "展示持续可见的上下文信息，不打断当前任务。", state: "信息", code: '<Alert variant="info"><AlertTitle>提示</AlertTitle><AlertDescription>请检查当前配置。</AlertDescription></Alert>' },
    { title: "成功提示", description: "明确反馈操作已经完成。", state: "成功", code: '<Alert variant="success"><AlertTitle>保存成功</AlertTitle></Alert>' },
    { title: "警告提示", description: "提示需要关注但仍可继续的风险。", state: "警告", code: '<Alert variant="warning"><AlertTitle>即将到期</AlertTitle></Alert>' },
    { title: "危险提示", description: "错误和高风险信息使用明确语义与高对比视觉。", state: "危险", code: '<Alert variant="destructive"><AlertTitle>提交失败</AlertTitle></Alert>' },
  ],
  "alert-dialog": [
    { title: "确认操作", description: "普通确认提供清晰的取消和继续路径。", code: '<AlertDialog><AlertDialogTrigger asChild><Button>需要确认</Button></AlertDialogTrigger><AlertDialogContent>...</AlertDialogContent></AlertDialog>' },
    { title: "危险确认", description: "不可逆操作使用危险按钮，并清楚说明后果。", state: "危险", code: '<AlertDialogAction variant="danger">确认删除</AlertDialogAction>' },
    { title: "紧凑确认", description: "短文案场景使用紧凑尺寸，操作仍保持完整可点击区域。", variant: "紧凑", code: '<AlertDialogContent size="sm">...</AlertDialogContent>' },
  ],
  card: [
    { title: "基础卡片", description: "用标题和内容分组相关信息。", variant: "带标题", code: '<Card><CardHeader><CardTitle>配置概览</CardTitle></CardHeader><CardContent>...</CardContent></Card>' },
    { title: "可交互卡片", description: "需要整体点击时补齐按钮角色、键盘入口和按下状态。", variant: "可交互", code: '<Card role="button" tabIndex={0}>...</Card>' },
    { title: "选中卡片", description: "通过边框、背景和 aria-pressed 同时表达选择结果。", state: "选中", code: '<Card role="button" aria-pressed className="is-selected">...</Card>' },
  ],
  badge: [
    { title: "中性徽标", description: "展示分类、版本等不带判断的信息。", variant: "默认", code: '<Badge>默认</Badge>' },
    { title: "语义徽标", description: "信息、成功、警告和危险色仅用于对应语义。", variant: "语义色", code: '<Badge tone="success">已完成</Badge>' },
  ],
  checkbox: [
    { title: "未选中", description: "默认状态允许点击或按 Space 切换。", state: "未选中", code: '<CheckboxField label="启用提醒" checked={false} />' },
    { title: "选中", description: "受控 checked 与 onCheckedChange 同步外部状态。", state: "选中", code: '<CheckboxField label="启用提醒" checked onCheckedChange={setChecked} />' },
    { title: "不确定", description: "仅用于表达子项部分选中，不作为第三种业务值。", state: "不确定", code: '<Checkbox checked="indeterminate" />' },
    { title: "禁用", description: "禁用状态保留当前值但不可聚焦和切换。", state: "禁用", code: '<CheckboxField label="不可修改" disabled />' },
  ],
  "radio-group": [
    { title: "垂直单选", description: "默认纵向排列适合带说明的互斥选项。", variant: "垂直", code: '<RadioGroup value={value} onValueChange={setValue}>...</RadioGroup>' },
    { title: "已选择", description: "当前值由 value 控制，方向键在选项间移动。", state: "已选择", code: '<RadioGroup value="overview">...</RadioGroup>' },
    { title: "禁用", description: "可禁用整组或单独选项。", state: "禁用", code: '<RadioGroup disabled>...</RadioGroup>' },
  ],
  switch: [
    { title: "关闭状态", description: "关闭时 checked 为 false，标签描述设置本身。", state: "关闭", code: '<Switch checked={false} onCheckedChange={setEnabled} />' },
    { title: "打开状态", description: "点击或按 Space 切换，并通过 switch 角色读出状态。", state: "打开", code: '<Switch checked onCheckedChange={setEnabled} />' },
    { title: "禁用状态", description: "禁用时保留当前值但阻止交互。", state: "禁用", code: '<Switch disabled checked />' },
  ],
  progress: [
    { title: "确定进度", description: "已知总量时通过 value 持续更新完成比例。", state: "50%", code: '<Progress value={50} />' },
    { title: "完成状态", description: "完成时使用成功语义，并在相邻文本中说明结果。", state: "100%", code: '<Progress value={100} tone="success" />' },
    { title: "不确定进度", description: "无法估算时长时使用连续动画，不伪造百分比。", state: "不确定", code: '<Progress indeterminate />' },
  ],
  slider: [
    { title: "受控数值", description: "value 数组与 onValueChange 同步当前数值。", code: '<Slider value={[value]} onValueChange={([next]) => setValue(next)} />' },
    { title: "显示数值", description: "showValue 在滑块外提供持续可见的数值反馈。", variant: "显示数值", code: '<Slider value={[48]} showValue />' },
    { title: "禁用", description: "禁用时不可拖动或通过键盘调整。", state: "禁用", code: '<Slider value={[48]} disabled />' },
  ],
  toggle: [
    { title: "默认切换", description: "aria-pressed 表达按钮当前是否按下。", state: "关闭", code: '<Toggle pressed={pressed} onPressedChange={setPressed}>加粗</Toggle>' },
    { title: "实色选中", description: "高强调工具栏操作使用实色选中样式。", variant: "实色", state: "打开", code: '<Toggle variant="solid" pressed>加粗</Toggle>' },
    { title: "描边样式", description: "独立操作可使用描边边界。", variant: "描边", code: '<Toggle variant="outline">对齐</Toggle>' },
  ],
  "toggle-group": [
    { title: "单选模式", description: "一次仅允许一个项目被选中。", variant: "单选", code: '<ToggleGroup type="single" value={value} onValueChange={setValue}>...</ToggleGroup>' },
    { title: "多选模式", description: "多个格式可以同时启用，value 使用字符串数组。", variant: "多选", code: '<ToggleGroup type="multiple" value={values} onValueChange={setValues}>...</ToggleGroup>' },
    { title: "实色样式", description: "选中项用实色背景强化当前模式。", variant: "实色", code: '<ToggleGroup variant="solid">...</ToggleGroup>' },
  ],
  "dropdown-menu": [
    { title: "基础菜单", description: "触发器打开一组上下文操作，Esc 关闭并恢复焦点。", code: '<DropdownMenu><DropdownMenuTrigger asChild><Button>操作</Button></DropdownMenuTrigger><DropdownMenuContent>...</DropdownMenuContent></DropdownMenu>' },
    { title: "打开状态", description: "受控 open 可用于同步外部状态或测试。", state: "打开", code: '<DropdownMenu open={open} onOpenChange={setOpen}>...</DropdownMenu>' },
    { title: "危险操作", description: "危险项置于分割线之后并使用 destructive 语义。", variant: "危险操作", code: '<DropdownMenuItem destructive>删除</DropdownMenuItem>' },
  ],
  combobox: [
    { title: "基础组合框", description: "在较长选项中搜索并选择一项。", code: '<Combobox options={options} value={value} onValueChange={setValue} />' },
    { title: "可清空选择", description: "选中后提供明确的清空入口。", variant: "可清空", code: '<Combobox options={options} value={value} clearable />' },
    { title: "禁用状态", description: "禁用时阻止打开和选择。", state: "禁用", code: '<Combobox options={options} disabled />' },
  ],
  pagination: [
    { title: "第一页", description: "位于起点时自动禁用上一页。", state: "第一页", code: '<Pagination page={1} pageCount={12} onPageChange={setPage} />' },
    { title: "中间页", description: "当前页两侧展示相邻页码，远端页码折叠为省略号。", state: "中间页", code: '<Pagination page={6} pageCount={12} onPageChange={setPage} />' },
    { title: "末页", description: "位于终点时自动禁用下一页。", state: "末页", code: '<Pagination page={12} pageCount={12} onPageChange={setPage} />' },
  ],
  table: [
    { title: "默认密度", description: "语义化表头、表体、行和单元格可自由组合。", code: '<Table><TableHeader>...</TableHeader><TableBody>...</TableBody></Table>' },
    { title: "紧凑密度", description: "在高密度后台页面中减少行高，但保持可读性。", variant: "紧凑", code: '<Table density="compact">...</Table>' },
    { title: "可选择行", description: "点击或按 Enter/Space 选择，并使用 aria-selected 表达结果。", state: "选中行", code: '<TableRow aria-selected={selected} tabIndex={0}>...</TableRow>' },
  ],
  "data-table": [
    { title: "排序", description: "可排序列在标题按钮中显示当前方向。", variant: "排序", code: '<DataTable data={rows} columns={columns} onSortChange={setSort} />' },
    { title: "行选择", description: "受控 selectedRowId 与 onRowSelect 同步选择结果。", state: "行选择", code: '<DataTable selectedRowId={selectedId} onRowSelect={setSelectedRow} />' },
    { title: "空数据", description: "没有行时跨列展示明确的空状态。", state: "空数据", code: '<DataTable data={[]} columns={columns} emptyMessage="暂无数据" />' },
  ],
  empty: [
    { title: "基础空状态", description: "说明当前没有内容，并给出恢复路径。", state: "空状态", code: '<Empty title="暂无结果" description="请尝试其他关键词" />' },
    { title: "带操作", description: "提供一个最可能帮助用户继续的主操作。", state: "带操作", code: '<Empty action={<Button>创建记录</Button>} />' },
  ],
  toast: [
    { title: "成功通知", description: "用于非阻塞地确认操作完成。", state: "成功", code: 'toast.success("已保存更改")' },
    { title: "错误通知", description: "说明失败原因；关键错误还需在原位置持续展示。", state: "错误", code: 'toast.error("保存失败", { description: "请稍后重试" })' },
    { title: "带操作通知", description: "短时可逆操作可以提供撤销入口。", state: "带操作", code: 'toast("已保存草稿", { action: { label: "撤销", onClick: undo } })' },
  ],
  sonner: [
    { title: "成功队列", description: "Toaster 统一管理通知层级、位置与消失时间。", state: "成功", code: '<Toaster closeButton richColors />\n\ntoast.success("已保存更改")' },
    { title: "错误队列", description: "错误通知使用语义色和可关闭操作。", state: "错误", code: 'toast.error("保存失败")' },
    { title: "带撤销操作", description: "操作按钮必须可通过键盘聚焦并提供明确标签。", state: "带操作", code: 'toast("已保存草稿", { action: { label: "撤销", onClick: undo } })' },
  ],
  avatar: [
    { title: "尺寸", description: "小、默认和大尺寸使用同一结构与清晰的文字兜底。", variant: "尺寸", code: '<Avatar size="sm"><AvatarFallback>HD</AvatarFallback></Avatar>\n<Avatar size="default"><AvatarFallback>HD</AvatarFallback></Avatar>\n<Avatar size="lg"><AvatarFallback>HD</AvatarFallback></Avatar>' },
    { title: "文字兜底", description: "图片不可用时展示可识别的简称。", variant: "兜底", code: '<Avatar><AvatarImage src="..." alt="成员头像" /><AvatarFallback>HD</AvatarFallback></Avatar>' },
    { title: "状态徽标", description: "状态点作为头像组合的一部分，不替代文本状态。", variant: "徽标", code: '<Avatar><AvatarFallback>HD</AvatarFallback><AvatarBadge /></Avatar>' },
    { title: "头像组", description: "重叠展示参与者，并通过数量项汇总其余成员。", variant: "头像组", code: '<AvatarGroup><Avatar>...</Avatar><AvatarGroupCount>+3</AvatarGroupCount></AvatarGroup>' },
  ],
  breadcrumb: [
    { title: "基础路径", description: "最后一级使用 BreadcrumbPage，不重复提供链接。", variant: "基础", code: '<Breadcrumb><BreadcrumbList><BreadcrumbItem><BreadcrumbLink href="/docs">文档</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator /><BreadcrumbPage>组件</BreadcrumbPage></BreadcrumbList></Breadcrumb>' },
    { title: "折叠路径", description: "层级过深时用省略项压缩中间路径。", variant: "带省略", code: '<BreadcrumbEllipsis />' },
    { title: "自定义分隔符", description: "分隔符仅作视觉表达，并从辅助技术中隐藏。", variant: "自定义分隔符", code: '<BreadcrumbSeparator>/</BreadcrumbSeparator>' },
  ],
  "button-group": [
    { title: "水平按钮组", description: "把同层级的关联操作放入共享边界。", variant: "水平", code: '<ButtonGroup><Button variant="outline">列表</Button><Button variant="outline">网格</Button></ButtonGroup>' },
    { title: "垂直按钮组", description: "窄区域可使用垂直方向并同步分隔线方向。", variant: "垂直", code: '<ButtonGroup orientation="vertical">...</ButtonGroup>' },
    { title: "分段控制", description: "当前选择由按钮状态表达，避免混用多个主要按钮。", variant: "分段", code: '<ButtonGroup><Button aria-pressed>紧凑</Button><Button>舒适</Button></ButtonGroup>' },
  ],
  carousel: [
    { title: "基础轮播", description: "使用上一项和下一项按钮浏览内容。", variant: "单项", code: '<Carousel><CarouselContent><CarouselItem>...</CarouselItem></CarouselContent><CarouselPrevious /><CarouselNext /></Carousel>' },
    { title: "循环与指示器", description: "循环浏览时仍通过指示器说明当前位置。", variant: "循环", code: '<Carousel opts={{ loop: true }}>...<CarouselIndicators /></Carousel>' },
  ],
  collapsible: [
    { title: "收起状态", description: "触发器通过 aria-expanded 表达当前状态。", state: "收起", code: '<Collapsible open={false}><CollapsibleTrigger>高级设置</CollapsibleTrigger><CollapsibleContent>...</CollapsibleContent></Collapsible>' },
    { title: "展开状态", description: "展开后内容进入正常阅读与键盘顺序。", state: "展开", code: '<Collapsible open onOpenChange={setOpen}>...</Collapsible>' },
    { title: "禁用状态", description: "禁用触发器不可展开，但仍保留标题上下文。", state: "禁用", code: '<CollapsibleTrigger disabled>高级设置</CollapsibleTrigger>' },
  ],
  command: [
    { title: "命令搜索", description: "输入后实时过滤命令，方向键移动高亮项。", variant: "有结果", code: '<Command><CommandInput placeholder="搜索组件" /><CommandList><CommandGroup><CommandItem>按钮</CommandItem></CommandGroup></CommandList></Command>' },
    { title: "空结果", description: "没有匹配项时显示稳定的空状态。", state: "无结果", code: '<CommandEmpty>没有匹配的组件</CommandEmpty>' },
  ],
  "context-menu": [
    { title: "鼠标右键", description: "在目标区域右键打开上下文操作。", variant: "右键", code: '<ContextMenu><ContextMenuTrigger>在这里右键</ContextMenuTrigger><ContextMenuContent>...</ContextMenuContent></ContextMenu>' },
    { title: "键盘打开", description: "聚焦触发区后使用 Shift+F10 或菜单键打开。", variant: "键盘", code: '<ContextMenuTrigger tabIndex={0}>目标区域</ContextMenuTrigger>' },
    { title: "危险操作", description: "不可逆项置于分隔线之后并使用 destructive 语义。", variant: "危险操作", code: '<ContextMenuSeparator /><ContextMenuItem destructive>归档</ContextMenuItem>' },
  ],
  field: [
    { title: "基础字段", description: "标签、控件和帮助信息形成稳定阅读顺序。", variant: "默认", code: '<Field label="患者编号" hint="来源系统唯一编号"><Input /></Field>' },
    { title: "必填字段", description: "必填标记仅作视觉提示，校验规则仍由表单负责。", state: "必填", code: '<Field label="患者编号" required><Input required /></Field>' },
    { title: "错误字段", description: "错误文本使用 alert 语义并与视觉边界同时出现。", state: "错误", code: '<Field label="患者编号" error="请输入有效编号"><Input error /></Field>' },
    { title: "水平布局", description: "宽表单可将标签与控件水平排列，窄屏自动回落。", variant: "水平", code: '<Field orientation="horizontal" label="患者编号"><Input /></Field>' },
  ],
  form: [
    { title: "表单组合", description: "FormItem 组合标签、控件、说明和消息。", variant: "组合", code: '<Form onSubmit={handleSubmit}><FormItem><FormLabel>名称</FormLabel><FormControl><Input /></FormControl><FormDescription>帮助信息</FormDescription></FormItem></Form>' },
    { title: "校验错误", description: "无效字段同时设置错误边界和可读消息。", state: "校验错误", code: '<FormItem invalid><FormControl><Input error /></FormControl><FormMessage>名称为必填项</FormMessage></FormItem>' },
    { title: "提交中", description: "loading 锁定重复提交并通过 aria-busy 暴露状态。", state: "提交中", code: '<Form loading onSubmit={handleSubmit}>...</Form>' },
  ],
  "hover-card": [
    { title: "悬停预览", description: "鼠标悬停或键盘聚焦触发简短补充信息。", state: "可见", code: '<HoverCard><HoverCardTrigger>HDesign</HoverCardTrigger><HoverCardContent>可编辑源码组件系统</HoverCardContent></HoverCard>' },
    { title: "延迟打开", description: "短暂经过触发器时不立即打断浏览。", variant: "延迟", code: '<HoverCard openDelay={500}>...</HoverCard>' },
  ],
  "input-group": [
    { title: "带图标输入", description: "前置图标提示输入语义，不抢占焦点。", variant: "带图标", code: '<Input leadingIcon="search" placeholder="搜索记录" />' },
    { title: "带操作按钮", description: "输入与关联操作在同一边界内保持清晰层级。", variant: "带按钮", code: '<div className="hd-input-group-demo"><Input /><Button>筛选</Button></div>' },
    { title: "禁用状态", description: "不可编辑时输入和关联操作同时禁用。", state: "禁用", code: '<Input disabled /><Button disabled>筛选</Button>' },
  ],
  "input-otp": [
    { title: "空闲状态", description: "每一位共享同一个输入值，并支持整段粘贴。", state: "空闲", code: '<InputOTP maxLength={6}><InputOTPGroup>{slots}</InputOTPGroup></InputOTP>' },
    { title: "完成状态", description: "输入达到 maxLength 后可通过 onComplete 继续流程。", state: "完成", code: '<InputOTP value="123456" maxLength={6} onComplete={verify} />' },
    { title: "错误状态", description: "校验失败后保留已输入内容并设置 aria-invalid。", state: "错误", code: '<InputOTP value={code} error />' },
  ],
  label: [
    { title: "基础标签", description: "使用 htmlFor 与唯一控件 id 建立关联。", variant: "默认", code: '<Label htmlFor="name">名称</Label><Input id="name" />' },
    { title: "必填标签", description: "星号从辅助技术隐藏，必填语义由控件 required 提供。", state: "必填", code: '<Label htmlFor="name" required>名称</Label><Input id="name" required />' },
  ],
  menubar: [
    { title: "应用菜单栏", description: "点击菜单标题打开，选择操作后自动关闭。", variant: "基础", code: '<Menubar><MenubarMenu value="file"><MenubarTrigger>文件</MenubarTrigger><MenubarContent><MenubarItem>新建</MenubarItem></MenubarContent></MenubarMenu></Menubar>' },
    { title: "键盘导航", description: "菜单项使用 menuitem 语义并保持连续焦点路径。", variant: "键盘", code: '<MenubarItem onClick={createNew}>新建</MenubarItem>' },
  ],
  "navigation-menu": [
    { title: "基础导航", description: "顶层触发器打开包含相关链接的内容面板。", variant: "基础", code: '<NavigationMenu><NavigationMenuList><NavigationMenuItem value="components"><NavigationMenuTrigger>组件</NavigationMenuTrigger><NavigationMenuContent>...</NavigationMenuContent></NavigationMenuItem></NavigationMenuList></NavigationMenu>' },
    { title: "聚焦打开", description: "键盘聚焦触发器时同步展示面板。", variant: "键盘", code: '<NavigationMenuTrigger>文档</NavigationMenuTrigger>' },
  ],
  separator: [
    { title: "水平分隔", description: "在纵向内容之间提供轻量视觉分组。", variant: "水平", code: '<Separator orientation="horizontal" />' },
    { title: "垂直分隔", description: "在工具栏等水平布局中分隔相邻内容。", variant: "垂直", code: '<Separator orientation="vertical" />' },
    { title: "语义分隔", description: "需要被辅助技术感知时关闭 decorative。", variant: "语义分隔", code: '<Separator decorative={false} />' },
  ],
  sheet: [
    { title: "右侧 Sheet", description: "默认从右侧进入并锁定背景交互。", variant: "右侧", code: '<Sheet><SheetTrigger asChild><Button>打开</Button></SheetTrigger><SheetContent side="right">...</SheetContent></Sheet>' },
    { title: "左侧 Sheet", description: "适合承载导航或筛选内容。", variant: "左侧", code: '<SheetContent side="left">...</SheetContent>' },
    { title: "顶部与底部", description: "窄屏辅助流程可以从上下方向进入。", variant: "底部", code: '<SheetContent side="bottom">...</SheetContent>' },
  ],
  skeleton: [
    { title: "加载骨架", description: "数据准备期间以接近最终内容的形状占位。", state: "加载中", code: '<Skeleton style={{ width: "100%", height: 12 }} />' },
    { title: "静态骨架", description: "关闭动画用于减少动态或截图场景。", state: "静态", code: '<Skeleton animated={false} />' },
  ],
  spinner: [
    { title: "默认加载", description: "无法估算时长的短任务使用加载指示器。", variant: "默认", code: '<Spinner label="正在加载数据" />' },
    { title: "组件尺寸", description: "根据周围控件密度选择小、默认或大尺寸。", variant: "尺寸", code: '<Spinner size="sm" /><Spinner size="md" /><Spinner size="lg" />' },
  ],
  icon: [
    { title: "操作图标", description: "所有图标通过 Tabler 适配层使用统一线宽。", variant: "操作图标", code: '<HDesignIcon name="search" size={16} />' },
    { title: "状态图标", description: "状态图标配合文字使用，不仅依赖颜色传达。", variant: "状态图标", code: '<HDesignIcon name="check-circle-filled" size={18} />' },
    { title: "尺寸与线宽", description: "尺寸遵循偶数步进，线宽可按显示尺寸微调。", variant: "自定义尺寸", code: '<HDesignIcon name="calendar" size={20} strokeWidth={2} />' },
  ],
  typography: [
    { title: "标题层级", description: "Heading 的视觉层级与语义标签可以分别控制。", variant: "标题", code: '<Heading as="h2" level={1}>页面标题</Heading>' },
    { title: "正文语义", description: "通过 size、tone 和 weight 组合正文层级。", variant: "正文", code: '<Text size="md" tone="secondary">说明文字</Text>' },
    { title: "行内代码", description: "短命令或属性名称使用 InlineCode。", variant: "代码", code: '<InlineCode>npm install</InlineCode>' },
  ],
  "aspect-ratio": [
    { title: "方形比例", description: "头像、封面等正方形媒体使用 1:1 比例。", variant: "1:1", code: '<AspectRatio ratio={1}>...</AspectRatio>' },
    { title: "标准比例", description: "传统内容媒体可使用 4:3 比例。", variant: "4:3", code: '<AspectRatio ratio={4 / 3}>...</AspectRatio>' },
    { title: "宽屏比例", description: "视频和宽幅预览使用 16:9 比例。", variant: "16:9", code: '<AspectRatio ratio={16 / 9}>...</AspectRatio>' },
  ],
  attachment: [
    { title: "选择文件", description: "原生文件输入保留键盘和辅助技术支持。", state: "空闲", code: '<input type="file" accept="image/png,image/jpeg,application/pdf" onChange={handleFiles} />' },
    { title: "已选择", description: "选择后显示文件名，并等待调用方执行上传。", state: "上传完成", code: '<Attachment file={file} status="complete" />' },
    { title: "失败反馈", description: "类型、大小或网络错误必须提供可恢复路径。", state: "失败", code: '<Attachment status="error" onRetry={retry}>上传失败</Attachment>' },
  ],
  bubble: [
    { title: "左侧消息", description: "接收内容靠左排列，并显示发送时间。", variant: "左侧", code: '<Bubble side="left">组件源码已添加到项目。</Bubble>' },
    { title: "右侧消息", description: "当前用户内容靠右排列。", variant: "右侧", code: '<Bubble side="right">继续检查交互状态。</Bubble>' },
    { title: "发送状态", description: "等待和失败状态同时使用文字反馈。", state: "加载中", code: '<Bubble status="pending">正在发送</Bubble>' },
  ],
  chart: [
    { title: "可交互柱状图", description: "按钮切换数据集，图形颜色来自 HDesign 图表 Token。", variant: "柱状", code: '<Chart data={data} config={config} ariaLabel="组件使用趋势" />' },
    { title: "可访问摘要", description: "图形之外必须提供标题、图例或数据摘要。", variant: "摘要", code: '<Chart ariaLabel="近五期使用量：34、62、48、76、54" />' },
    { title: "空数据", description: "没有数据时显示说明，而不是保留空坐标轴。", state: "空数据", code: '<Chart data={[]} emptyMessage="暂无图表数据" />' },
  ],
  direction: [
    { title: "从左到右", description: "默认阅读方向保持文本与图标顺序一致。", variant: "LTR", code: '<div dir="ltr">...</div>' },
    { title: "从右到左", description: "RTL 容器同步镜像文本与方向图标。", variant: "RTL", code: '<div dir="rtl">...</div>' },
  ],
  item: [
    { title: "基础列表项", description: "组合图标、标题、说明和尾部操作。", variant: "基础", code: '<Item><ItemMedia>...</ItemMedia><ItemContent><ItemTitle>标题</ItemTitle><ItemDescription>说明</ItemDescription></ItemContent></Item>' },
    { title: "描边列表项", description: "独立可交互项目使用描边边界。", variant: "描边", code: '<Item variant="outline">...</Item>' },
    { title: "带操作", description: "尾部图标按钮提供独立可访问名称。", variant: "带操作", code: '<ItemActions><Button size="icon" aria-label="更多">...</Button></ItemActions>' },
  ],
  kbd: [
    { title: "组合快捷键", description: "按键之间的加号仅作视觉分隔。", variant: "组合", code: '<KbdGroup><Kbd>⌘</Kbd><span>+</span><Kbd>K</Kbd></KbdGroup>' },
    { title: "单键提示", description: "在菜单或按钮旁展示对应键盘入口。", variant: "单键", code: '<Kbd>Esc</Kbd>' },
  ],
  marker: [
    { title: "完成标记", description: "状态图标与文字共同表达处理结果。", variant: "分隔", code: '<Marker variant="separator"><MarkerIcon>...</MarkerIcon><MarkerContent>已完成校验</MarkerContent></Marker>' },
    { title: "边框标记", description: "需要独立边界时使用 border 变体。", variant: "边框", code: '<Marker variant="border">...</Marker>' },
  ],
  message: [
    { title: "接收消息", description: "头像、发送者、内容和状态构成完整消息。", variant: "接收", code: '<Message><MessageAvatar>...</MessageAvatar><MessageContent>...</MessageContent></Message>' },
    { title: "发送消息", description: "当前用户消息靠右排列，并保留发送状态。", variant: "发送", code: '<Message align="end">...</Message>' },
    { title: "消息组", description: "连续消息由 MessageGroup 管理垂直节奏。", variant: "消息组", code: '<MessageGroup><Message>...</Message><Message align="end">...</Message></MessageGroup>' },
  ],
  "message-scroller": [
    { title: "滚动消息", description: "容器内容超过高度后独立滚动，不推动页面横向溢出。", variant: "滚动", code: '<MessageScroller messages={messages} />' },
    { title: "追加消息", description: "新增内容后保持可读顺序，并由调用方决定是否跟随到底部。", variant: "追加", code: '<Button onClick={appendMessage}>添加消息</Button>' },
  ],
  "native-select": [
    { title: "基础选择", description: "优先使用原生 select 获得平台级键盘和移动端体验。", variant: "默认", code: '<NativeSelect value={value} onChange={handleChange}><option value="one">选项一</option></NativeSelect>' },
    { title: "禁用状态", description: "禁用时保留当前选择但不可展开。", state: "禁用", code: '<NativeSelect disabled>...</NativeSelect>' },
  ],
  questionnaire: [
    { title: "单项问题", description: "使用原生单选控件收集互斥答案。", state: "未开始", code: '<Questionnaire items={items} values={values} onChange={setValues} />' },
    { title: "已填写", description: "选择后立即显示当前答案。", state: "已完成", code: '<Questionnaire values={{ density: "合适" }} />' },
    { title: "必答校验", description: "缺失答案时在问题附近显示错误。", state: "校验错误", code: '<Questionnaire required error="请选择一项" />' },
  ],
  resizable: [
    { title: "双栏面板", description: "拖动分隔柄调整主面板与详情面板宽度。", variant: "水平", code: '<ResizablePanelGroup orientation="horizontal"><ResizablePanel defaultSize={58}>主面板</ResizablePanel><ResizableHandle withHandle /><ResizablePanel>详情</ResizablePanel></ResizablePanelGroup>' },
    { title: "键盘调整", description: "聚焦分隔柄后使用方向键细调尺寸。", variant: "键盘", code: '<ResizableHandle withHandle />' },
  ],
  "scroll-area": [
    { title: "垂直滚动", description: "内容区域保持固定高度，滚动条在内部出现。", variant: "垂直", code: '<ScrollArea type="always" className="h-32">...</ScrollArea>' },
    { title: "始终显示滚动条", description: "高密度列表可固定显示滚动条提示内容长度。", variant: "始终显示", code: '<ScrollArea type="always">...</ScrollArea>' },
  ],
  sidebar: [
    { title: "展开侧栏", description: "侧栏组合分组、菜单与当前项。", state: "展开", code: '<SidebarProvider open><Sidebar><SidebarContent>...</SidebarContent></Sidebar></SidebarProvider>' },
    { title: "图标折叠", description: "折叠后保留图标入口，并通过触发器恢复。", state: "折叠", code: '<Sidebar collapsible="icon">...</Sidebar>' },
  ],
  "charge-item-row": [
    { title: "基础收费行", description: "项目、分类、单价、数量和小计保持同一行对齐。", variant: "默认", code: '<ChargeItemRow name="基础检查" category="检查" quantity={1} unitPrice={120} onQuantityChange={setQuantity} />' },
    { title: "数量调整", description: "加减按钮更新数量并同步小计，最小数量由组件约束。", state: "数量调整", code: '<ChargeItemRow quantity={quantity} onQuantityChange={setQuantity} />' },
    { title: "选中与禁用", description: "选中使用高亮背景，禁用时数量和删除操作一起锁定。", state: "选中", code: '<ChargeItemRow selected disabled={false} />' },
  ],
  "charge-items-card": [
    { title: "有项目", description: "卡片汇总收费项目行并在底部展示合计。", state: "有项目", code: '<ChargeItemsCard items={items} onItemChange={updateQuantity} onRemove={removeItem} />' },
    { title: "加载中", description: "列表请求期间使用骨架状态，避免空数据闪烁。", state: "加载中", code: '<ChargeItemsCard items={[]} loading />' },
    { title: "空状态", description: "没有收费项目时给出下一步添加提示。", state: "空状态", code: '<ChargeItemsCard items={[]} emptyMessage="暂无收费项目" />' },
  ],
  "charge-project-list": [
    { title: "分组列表", description: "按检查和治疗分组展示可选收费项目。", variant: "默认", code: '<ChargeProjectList groups={groups} selectedIds={selectedIds} onSelectionChange={setSelectedIds} />' },
    { title: "搜索过滤", description: "输入关键词后同步过滤分组和项目。", state: "搜索中", code: '<ChargeProjectList groups={groups} onSearch={setSearchTerm} />' },
    { title: "分组折叠", description: "分组标题可独立展开和收起，保留已选计数。", state: "分组折叠", code: '<ChargeProjectList groups={groups} defaultCollapsedGroups={["care"]} />' },
    { title: "空状态", description: "没有匹配项目时在列表内部展示提示。", state: "空状态", code: '<ChargeProjectList groups={[]} emptyMessage="暂无收费项目" />' },
  ],
  "charge-detail-panel": [
    { title: "未选择", description: "尚未选中收费项目时展示明确空状态。", state: "未选择", code: '<ChargeDetailPanel item={undefined} />' },
    { title: "已选择", description: "展示价格、数量、说明与执行提示。", state: "已选择", code: '<ChargeDetailPanel item={selectedItem} onAdd={addItem} />' },
    { title: "只读详情", description: "只读模式保留信息层级并禁用编辑操作。", state: "只读", code: '<ChargeDetailPanel item={selectedItem} readonly />' },
  ],
  "cashier-patient-editor": [
    { title: "编辑患者信息", description: "姓名、性别、年龄和科室通过受控 value 同步。", variant: "编辑中", code: '<CashierPatientEditor value={patient} onChange={setPatient} onSave={savePatient} />' },
    { title: "保存中", description: "保存期间锁定提交并展示进行中反馈。", state: "保存中", code: '<CashierPatientEditor value={patient} saving onSave={savePatient} />' },
    { title: "只读编号", description: "患者编号保持只读，避免修改来源系统标识。", variant: "只读编号", code: '<CashierPatientEditor value={patient} readonlyFields={["patientNo"]} />' },
  ],
  "cashier-benefits-panel": [
    { title: "可用方案", description: "单选当前可用的医保或优惠方案。", state: "可用", code: '<CashierBenefitsPanel options={options} value={benefitId} onValueChange={setBenefitId} />' },
    { title: "不可用方案", description: "不可用选项保留原因但不允许选择。", state: "不可用", code: '<CashierBenefitsPanel options={[{ ...option, available: false }]} />' },
    { title: "加载与空状态", description: "请求中使用加载状态，无方案时给出空提示。", state: "加载中", code: '<CashierBenefitsPanel options={[]} loading />' },
  ],
  "patient-summary": [
    { title: "患者上下文", description: "摘要卡片集中展示身份、编号、年龄和科室。", variant: "默认", code: '<PatientSummary name="患者姓名" patientNo="P-240509" gender="unknown" age={32} department="全科" />' },
    { title: "性别选择", description: "性别下拉与年龄保持明确间距，选择后通过回调同步。", state: "性别选择", code: '<PatientSummary gender="male" onGenderChange={setGender} />' },
    { title: "只读摘要", description: "只读场景隐藏编辑入口但保留完整信息。", state: "只读", code: '<PatientSummary readonly ... />' },
  ],
  "recommendation-drawer": [
    { title: "关闭状态", description: "抽屉默认关闭，触发器负责打开推荐列表。", state: "关闭", code: '<RecommendationDrawer open={false} groups={groups} onOpenChange={setOpen} onSelect={addItem} />' },
    { title: "打开推荐", description: "打开后按分组展示推荐项目并可直接加入收费单。", state: "打开", code: '<RecommendationDrawer open groups={groups} onSelect={addItem} />' },
    { title: "空推荐", description: "无推荐项目时在抽屉主体展示空状态。", state: "空状态", code: '<RecommendationDrawer open groups={[]} />' },
  ],
  "cashier-workspace": [
    { title: "工作台组合", description: "组合患者摘要、收费项目卡片、优惠面板和推荐抽屉。", variant: "默认", code: '<CashierWorkspace patient={patient} items={items} recommendations={recommendations} />' },
    { title: "打开推荐", description: "推荐抽屉打开时，主工作区保持稳定布局。", state: "打开推荐", code: '<CashierWorkspace recommendationOpen onRecommendationSelect={addItem} />' },
    { title: "数量与移除", description: "数量更新和移除事件向上同步，合计实时重算。", state: "更新数量", code: '<CashierWorkspace onItemsChange={setItems} />' },
  ],
  dialog: [
    { title: "组合结构", description: "将触发器、标题、描述和操作组合为完整对话框。", code: 'import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/dialog"\n\n<Dialog>\n  <DialogTrigger asChild><Button>打开对话框</Button></DialogTrigger>\n  <DialogContent>...</DialogContent>\n</Dialog>' },
    { title: "自定义关闭操作", description: "关闭动作可以放在内容区或页脚，保持焦点回收。", variant: "自定义关闭按钮", code: '<DialogContent showClose={false}>\n  <DialogFooter><DialogClose asChild><Button>完成</Button></DialogClose></DialogFooter>\n</DialogContent>' },
    { title: "无关闭按钮", description: "用于必须通过明确操作完成的流程；请始终提供取消或确认路径。", variant: "隐藏关闭按钮", code: '<DialogContent showClose={false}>\n  <DialogHeader><DialogTitle>确认操作</DialogTitle></DialogHeader>\n</DialogContent>' },
    { title: "可滚动内容", description: "内容超出视口时仅滚动主体，标题和操作保持可见。", variant: "滚动内容", code: '<DialogContent className="max-h-[80vh] overflow-y-auto">长内容…</DialogContent>' },
    { title: "RTL 方向", description: "在 RTL 容器中镜像排版和操作顺序。", variant: "RTL", code: '<div dir="rtl"><Dialog>...</Dialog></div>' },
  ],
  input: [
    { title: "基础输入框", description: "保留原生 input 事件和 ref，适合单行文本录入。", code: '<Input placeholder="请输入姓名" />' },
    { title: "带图标", description: "前置图标用于提示语义，尾部图标仅在可操作时使用按钮语义。", variant: "带前置图标", code: '<Input leadingIcon="search" placeholder="搜索记录" />' },
    { title: "可清空内容", description: "有值时显示独立清空按钮，点击后回调 onTrailingIconClick。", variant: "一键清空", code: '<Input value={value} trailingIcon="close-circle-filled" onTrailingIconClick={() => setValue("")} />' },
    { title: "密码输入", description: "密码字段使用原生 type=password，并提供可访问的尾部操作。", variant: "密码", code: '<Input type="password" trailingIcon="lock-on" />' },
    { title: "无边框输入", description: "用于卡片或工具栏内嵌场景，焦点仍通过 Token 显示。", variant: "无边框", code: '<Input className="hd-input-borderless" placeholder="快速编辑" />' },
    { title: "额外提示", description: "使用字段容器承载帮助文案或校验反馈，不把提示塞进 placeholder。", variant: "额外提示", code: '<Field label="患者编号" hint="填写来源系统中的唯一编号。"><Input /></Field>' },
  ],
  textarea: [
    { title: "基础多行输入", description: "使用 rows 或 CSS 控制可见高度，默认允许垂直调整。", code: '<Textarea rows={4} placeholder="请输入内容" />' },
    { title: "已有内容", description: "受控 value 与 onChange 保持表单状态同步。", variant: "已有内容", code: '<Textarea value={value} onChange={(event) => setValue(event.target.value)} />' },
    { title: "错误与只读", description: "错误态设置 aria-invalid，只读态仍允许选择和复制文本。", variant: "错误", code: '<Textarea error readOnly value="请补充必要信息" />' },
  ],
  select: [
    { title: "基础选择器", description: "点击或按 Enter/Space 打开列表，Enter 选择并回收焦点。", code: '<Select><SelectTrigger><SelectValue placeholder="请选择" /></SelectTrigger><SelectContent>...</SelectContent></Select>' },
    { title: "已选择", description: "当前值由 value/onValueChange 受控，列表项使用稳定 value。", variant: "已选择", code: '<Select value={value} onValueChange={setValue}>...</Select>' },
    { title: "长列表与禁用项", description: "弹层内部滚动，禁用项不可聚焦或选择。", variant: "长列表", code: '<SelectItem value="archived" disabled>已归档</SelectItem>' },
  ],
  tabs: [
    { title: "下划线选项卡", description: "默认视觉变体，当前项由 aria-selected 和下划线表达。", variant: "下划线", code: '<Tabs defaultValue="overview">\n  <TabsList>\n    <TabsTrigger value="overview">概览</TabsTrigger>\n    <TabsTrigger value="details">详情</TabsTrigger>\n    <TabsTrigger value="activity">动态</TabsTrigger>\n  </TabsList>\n  <TabsContent value="overview">概览内容</TabsContent>\n  <TabsContent value="details">详情内容</TabsContent>\n  <TabsContent value="activity">动态内容</TabsContent>\n</Tabs>' },
    { title: "实色选中", description: "选中项使用实色背景与反白文字，适合高对比导航。", variant: "实色", code: '<Tabs className="hd-tabs-solid" defaultValue="overview">\n  <TabsList>\n    <TabsTrigger value="overview">概览</TabsTrigger>\n    <TabsTrigger value="details">详情</TabsTrigger>\n    <TabsTrigger value="activity">动态</TabsTrigger>\n  </TabsList>\n  <TabsContent value="overview">概览内容</TabsContent>\n  <TabsContent value="details">详情内容</TabsContent>\n  <TabsContent value="activity">动态内容</TabsContent>\n</Tabs>' },
    { title: "手动激活", description: "方向键移动焦点，Enter/Space 才切换内容，适合复杂面板。", variant: "手动", code: '<Tabs activationMode="manual" defaultValue="overview">\n  <TabsList>\n    <TabsTrigger value="overview">概览</TabsTrigger>\n    <TabsTrigger value="details">详情</TabsTrigger>\n    <TabsTrigger value="activity">动态</TabsTrigger>\n  </TabsList>\n  <TabsContent value="overview">概览内容</TabsContent>\n  <TabsContent value="details">详情内容</TabsContent>\n  <TabsContent value="activity">动态内容</TabsContent>\n</Tabs>' },
    { title: "垂直布局", description: "垂直方向下使用 Up/Down 导航，内容区与列表保持稳定对齐。", variant: "垂直", code: '<Tabs className="hd-tabs-vertical" orientation="vertical" defaultValue="overview">\n  <TabsList>\n    <TabsTrigger value="overview">概览</TabsTrigger>\n    <TabsTrigger value="details">详情</TabsTrigger>\n    <TabsTrigger value="activity">动态</TabsTrigger>\n  </TabsList>\n  <TabsContent value="overview">概览内容</TabsContent>\n  <TabsContent value="details">详情内容</TabsContent>\n  <TabsContent value="activity">动态内容</TabsContent>\n</Tabs>' },
  ],
  calendar: [
    { title: "单日选择", description: "点击日期或使用方向键移动，Enter 选择当前日期。", variant: "单日", code: '<Calendar mode="single" selected={date} onSelect={setDate} />' },
    { title: "多日选择", description: "mode=multiple 返回日期数组，适合排班或可用日期。", variant: "多日", code: '<Calendar mode="multiple" selected={dates} onSelect={setDates} />' },
    { title: "日期范围", description: "范围选择先确定起始日期，再确定结束日期。", variant: "范围", code: '<Calendar mode="range" selected={range} onSelect={setRange} />' },
    { title: "禁用日期", description: "通过 disabled Matcher 禁止选择不可用日期。", state: "禁用", code: '<Calendar disabled={{ before: new Date() }} />' },
  ],
  "date-picker": [
    { title: "空值", description: "触发器展示 placeholder，按 Enter/Space 打开日历。", variant: "空值", code: '<DatePicker value={date} onValueChange={setDate} placeholder="选择日期" />' },
    { title: "可清空", description: "已选择时提供独立清空按钮，不与打开日历动作冲突。", variant: "可清空", code: '<DatePicker clearable value={date} onValueChange={setDate} />' },
    { title: "自定义格式", description: "dateFormat 仅影响展示格式，回调仍返回 Date。", variant: "自定义格式", code: '<DatePicker dateFormat="yyyy/MM/dd" value={date} onValueChange={setDate} />' },
  ],
  accordion: [
    { title: "可折叠单项", description: "单项模式允许全部收起，触发器与内容通过 aria-controls 关联。", variant: "展开", code: '<Accordion type="single" collapsible>...</Accordion>' },
    { title: "多项展开", description: "multiple 模式可同时展开多个面板。", variant: "多项展开", code: '<Accordion type="multiple">...</Accordion>' },
    { title: "键盘导航", description: "Enter/Space 切换，方向键在触发器之间移动。", variant: "键盘聚焦", code: '<Accordion rovingFocus>...</Accordion>' },
  ],
  drawer: [
    { title: "右侧抽屉", description: "默认从右侧进入，主体超长时保持独立滚动。", variant: "右侧", code: '<Drawer><DrawerTrigger asChild><Button>打开抽屉</Button></DrawerTrigger><DrawerContent side="right">...</DrawerContent></Drawer>' },
    { title: "左侧抽屉", description: "side 属性控制进入方向，焦点语义与 Dialog 一致。", variant: "左侧", code: '<DrawerContent side="left">...</DrawerContent>' },
    { title: "隐藏关闭按钮", description: "仅在内容提供明确完成或取消操作时使用。", variant: "隐藏关闭按钮", code: '<DrawerContent showClose={false}>...</DrawerContent>' },
  ],
  popover: [
    { title: "受控气泡", description: "由 open/onOpenChange 管理打开状态，外部点击和 Esc 自动关闭。", variant: "受控", code: '<Popover open={open} onOpenChange={setOpen}>...</Popover>' },
    { title: "对齐方式", description: "align=start/center/end 控制内容相对触发器的对齐。", variant: "起始对齐", code: '<PopoverContent align="start">...</PopoverContent>' },
  ],
  tooltip: [
    { title: "默认提示", description: "悬停或键盘聚焦后出现，离开或失焦后隐藏。", variant: "顶部", code: '<TooltipProvider><Tooltip><TooltipTrigger>说明</TooltipTrigger><TooltipContent>提示内容</TooltipContent></Tooltip></TooltipProvider>' },
    { title: "即时显示", description: "将 delayDuration 设为 0 用于高频工具栏。", variant: "即时显示", code: '<TooltipProvider delayDuration={0}>...</TooltipProvider>' },
  ],
  "search-field": [
    { title: "基础搜索框", description: "Enter 或点击搜索提交，结果状态由调用方控制。", variant: "基础搜索框", code: '<SearchField type="basic" value={value} onValueChange={setValue} onSearch={runSearch} />' },
    { title: "联想搜索", description: "上下键移动建议，Enter 选择并提交当前建议。", variant: "联想搜索", code: '<SearchField type="suggestions" suggestions={suggestions} />' },
    { title: "历史记录", description: "聚焦后展示最近搜索项，选择后回填输入框。", variant: "历史记录", code: '<SearchField type="history" history={history} />' },
    { title: "批量搜索", description: "允许空格或换行分隔多个关键词，适合批量定位记录。", variant: "批量搜索", code: '<SearchField type="batch" batchPlaceholder="支持多个关键词" />' },
    { title: "搜索结果", description: "结果状态提供 aria-live 反馈，空结果和错误状态可单独表达。", state: "搜索结果", code: '<SearchField status="result" value="输入框" />' },
  ],
}

function getDocExamples(name: string, config: ComponentDocConfig): DocExample[] {
  if (config.examples?.length) return config.examples
  if (docExampleCatalog[name]) return docExampleCatalog[name]
  return config.variants.slice(0, 4).map((variant) => ({ title: variant, description: `展示${variant}下的可调用交互和视觉表现。`, variant }))
}

const componentAnatomy: Record<string, string[]> = {
  button: ["Button root", "Label slot", "Loading indicator"],
  input: ["Input wrapper", "Leading icon slot", "Native input", "Trailing action slot"],
  textarea: ["Native textarea", "Resize handle", "Validation feedback"],
  field: ["Field root", "Field label", "Control slot", "Hint or error message"],
  form: ["Form root", "FormItem", "FormLabel", "FormControl", "FormDescription / FormMessage"],
  select: ["Select root", "Trigger", "Portal content", "Select item"],
  tabs: ["Tabs root", "TabsList", "TabsTrigger", "TabsContent"],
  dialog: ["Dialog root", "Trigger", "Overlay", "Content and close"],
  drawer: ["Drawer root", "Trigger", "Overlay", "Content and body"],
  calendar: ["Calendar root", "Month navigation", "Day grid", "Selected day"],
  "search-field": ["Search input", "Search action", "Clear action", "Suggestion or history list", "Status feedback"],
  "charge-item-row": ["Project identity", "Unit price", "Quantity stepper", "Subtotal", "Remove action"],
  "charge-items-card": ["Card header", "Fee table", "Loading or empty state", "Total footer"],
  "charge-project-list": ["Search field", "Group header", "Project checkbox", "Collapse trigger"],
  "charge-detail-panel": ["Project summary", "Price and quantity", "Instructions", "Edit / add actions"],
  "patient-summary": ["Patient identity", "Gender select", "Age and department", "Patient number"],
  "recommendation-drawer": ["Drawer header", "Recommendation groups", "Project row", "Select action"],
  "cashier-workspace": ["Patient summary", "Charge items card", "Benefits panel", "Recommendation drawer"],
}

function getComponentAnatomy(name: string, importName: string, config: ComponentDocConfig) {
  return config.anatomy ?? componentAnatomy[name] ?? [`${importName} root`, "Composable content slots", "State and accessibility attributes"]
}

type RegistryMetadata = {
  dependencies?: string[]
  registryDependencies?: string[]
  files?: Array<{ path?: string; target?: string; type?: string }>
}

type SourceId = "HDesign" | "React Aria" | "Radix UI"

function getRegistryItem(name: string): RegistryMetadata | undefined {
  return [...hdesignRegistry.items, ...upstreamRegistry.items].find((item) => item.name === name) as RegistryMetadata | undefined
}

function getSourcePath(selected: ComponentEntry, registryItem?: RegistryMetadata) {
  const registryPath = registryItem?.files?.[0]?.path
  if (registryPath) return registryPath
  return selected.source === "hdesign" ? `src/components/${selected.name}.tsx` : `vendor/shadcn-ui/${selected.name}.tsx`
}

function getImportPath(selected: ComponentEntry, registryItem?: RegistryMetadata) {
  const file = registryItem?.files?.[0]
  const installPath = file?.target ?? (selected.source === "hdesign" ? file?.path ?? `src/components/${selected.name}.tsx` : `src/components/ui/${selected.name}.tsx`)
  return installPath.replace(/^src\//, "@/").replace(/^components\//, "@/components/").replace(/\.tsx$/, "")
}

function SourceTabs({ source, onChange, selected, registryItem }: { source: SourceId; onChange: (source: SourceId) => void; selected: ComponentEntry; registryItem?: RegistryMetadata }) {
  const radix = registryItem?.dependencies?.some((dependency) => dependency.startsWith("@radix-ui/"))
  const isUpstream = selected.source === "upstream"
  const options: Array<{ id: SourceId; label: string; status: string; detail: string; available: boolean }> = [
    { id: "HDesign", label: isUpstream ? "shadcn/ui 源码" : "HDesign 源码", status: isUpstream ? "上游快照" : "当前实现", detail: getSourcePath(selected, registryItem), available: true },
    { id: "React Aria", label: "React Aria", status: "未接入", detail: "当前注册表没有 React Aria 适配源码", available: false },
    { id: "Radix UI", label: "Radix UI", status: radix ? "底层原语" : "未使用", detail: radix ? registryItem?.dependencies?.join("、") ?? "Radix primitives" : "该组件不依赖 Radix primitive", available: Boolean(radix) },
  ]
  const active = options.find((option) => option.id === source && option.available) ?? options[0]
  const tabRefs = React.useRef<Array<HTMLButtonElement | null>>([])
  const move = (index: number) => {
    const next = options[index]
    onChange(next.id)
    window.requestAnimationFrame(() => tabRefs.current[index]?.focus())
  }
  return <><div className="hd-component-source-tabs" role="tablist" aria-label="组件源码来源">{options.map((option, index) => <button key={option.id} ref={(element) => { tabRefs.current[index] = element }} id={`source-tab-${option.id.toLowerCase().replace(/\s+/g, "-")}`} role="tab" type="button" disabled={!option.available} title={option.available ? undefined : `${option.label} ${option.status}`} tabIndex={source === option.id && option.available ? 0 : -1} aria-selected={source === option.id && option.available} aria-controls="source-summary" className={source === option.id && option.available ? "is-active" : ""} onClick={() => option.available && onChange(option.id)} onKeyDown={(event) => { if (!option.available) return; if (event.key === "ArrowRight" || event.key === "ArrowDown" || event.key === "ArrowLeft" || event.key === "ArrowUp") { event.preventDefault(); const direction = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1; let nextIndex = index; do { nextIndex = (nextIndex + direction + options.length) % options.length } while (!options[nextIndex].available && nextIndex !== index); move(nextIndex) } }}>{option.label}{!option.available ? <small>未接入</small> : null}</button>)}</div><div id="source-summary" className={`hd-source-summary${!active.available ? " is-unavailable" : ""}`} role="status" aria-live="polite"><strong>{active.label}</strong><span>{active.status}</span><code>{active.detail}</code></div></>
}

function notifyToast(message: string) {
  window.dispatchEvent(new CustomEvent("hdesign:toast", { detail: message }))
}

let activeCreateInstallCommand: string | null = null

function copyText(value: string, successMessage = "已复制到剪贴板") {
  if (activeCreateInstallCommand && (value === activeCreateInstallCommand || /^npx hdesign-medical-ui init --preset b[012]$/.test(value))) { window.dispatchEvent(new CustomEvent("hdesign:open-create-code")); return }
  if (activeCreateInstallCommand && /^npx hdesign-medical-ui init --preset b[012]$/.test(value)) value = activeCreateInstallCommand
  const notify = notifyToast
  if (navigator.clipboard?.writeText) {
    void navigator.clipboard.writeText(value).then(() => notify(successMessage), () => notify("复制失败，请手动复制"))
    return
  }
  const area = document.createElement("textarea")
  area.value = value
  area.setAttribute("readonly", "")
  area.style.position = "fixed"
  area.style.opacity = "0"
  document.body.appendChild(area)
  area.select()
  try {
    notify(document.execCommand("copy") ? successMessage : "复制失败，请手动复制")
  } catch {
    notify("复制失败，请手动复制")
  } finally {
    area.remove()
  }
}

const navItems = [
  { label: "安装", path: "/docs/installation", icon: "file-copy" as HDesignIconName },
  { label: "组件", path: "/docs/components", icon: "dashboard" as HDesignIconName },
  { label: "区块", path: "/blocks", icon: "view" as HDesignIconName },
  { label: "图表", path: "/charts", icon: "activity" as HDesignIconName },
  { label: "医疗实验室", path: "/medical", icon: "stethoscope" as HDesignIconName },
]

type Route = { page: Page; component?: string; docPath?: string }

function routeFromPath(pathname: string): Route {
  const path = sitePath(pathname).replace(/\/$/, "") || "/"
  if (path.startsWith("/docs/components/base/")) { const component = path.split("/").pop(); return { page: "components", component: component === "search" ? "search-field" : component } }
  if (path.startsWith("/docs/components/")) { const component = path.split("/").pop(); return { page: "components", component: component === "search" ? "search-field" : component } }
  if (path === "/docs/components") return { page: "components" }
  if (path === "/docs/installation") return { page: "docs" }
  if (path === "/docs") return { page: "docs", docPath: path }
  if (path === "/docs/directory") return { page: "directory" }
  if (path.startsWith("/docs/")) return { page: "docs", docPath: path }
  if (path === "/blocks" || path.startsWith("/blocks/")) return { page: "blocks" }
  if (path === "/charts" || path.startsWith("/charts/")) return { page: "charts" }
  if (path === "/directory") return { page: "directory" }
  if (path === "/typeset") return { page: "typeset" }
  if (path === "/create") return { page: "create" }
  if (path === "/medical") return { page: "medical" }
  return { page: "home" }
}

function iconFor(name: string): HDesignIconName {
  if (["search", "command"].includes(name)) return "search"
  if (name === "calendar") return "calendar"
  if (["settings", "context-menu"].includes(name)) return "settings"
  if (["alert", "alert-dialog", "dialog"].includes(name)) return "info-circle-filled"
  if (["table", "chart"].includes(name)) return "view"
  if (["checkbox", "radio-group", "switch", "toggle"].includes(name)) return "check-circle-filled"
  return "activity"
}

function ExampleBody({ name, state, variant }: { name: string; state?: string; variant?: string }) {
  const demoState = state ?? "默认"
  const variantLabel = variant ?? ""
  const instanceId = React.useId().replace(/:/g, "")
  const fieldPatientNoId = `field-patient-no-${instanceId}`
  const formPatientNameId = `form-patient-name-${instanceId}`
  const labelInputId = `example-label-${instanceId}`
  const densityGroupName = `density-${instanceId}`
  const [dialogOpen, setDialogOpen] = React.useState(demoState === "打开")
  const [stateOpen, setStateOpen] = React.useState(demoState === "打开")
  const [checked, setChecked] = React.useState(demoState !== "未选中")
  const [enabled, setEnabled] = React.useState(demoState !== "关闭")
  const [tab, setTab] = React.useState("overview")
  const [text, setText] = React.useState(name === "textarea" && (demoState === "输入后" || variantLabel.includes("输入") || variantLabel.includes("已有内容")) ? "这是一段已经输入的多行内容。" : "")
  const [inputCleared, setInputCleared] = React.useState(false)
  const [searchTerm, setSearchTerm] = React.useState("")
  const [searchStatus, setSearchStatus] = React.useState<"default" | "searching" | "result" | "empty">("default")
  const [selectedOption, setSelectedOption] = React.useState(demoState === "已选择" ? "two" : "one")
  const [accordionOpen, setAccordionOpen] = React.useState(false)
  const [menuOpen, setMenuOpen] = React.useState(demoState === "打开")
  const [page, setPage] = React.useState(demoState === "第一页" ? 1 : demoState === "末页" ? 12 : 2)
  const [sliderValue, setSliderValue] = React.useState(demoState === "聚焦" ? 62 : 48)
  const [pressed, setPressed] = React.useState(demoState === "打开")
  const [popoverOpen, setPopoverOpen] = React.useState(false)
  const [progressValue, setProgressValue] = React.useState(demoState === "0%" ? 0 : demoState === "50%" ? 50 : demoState === "100%" ? 100 : 58)
  const [tableRow, setTableRow] = React.useState<string | null>(demoState === "选中行" ? "Alpha" : demoState === "行选择" ? "a" : null)
  const [emptyAction, setEmptyAction] = React.useState(false)
  const [attachmentName, setAttachmentName] = React.useState(demoState === "上传完成" ? "检查报告.pdf" : "")
  const [selectedDate, setSelectedDate] = React.useState<Date | undefined>(new Date(2024, 4, 9))
  const [datePickerValue, setDatePickerValue] = React.useState<Date | undefined>(() => name === "date-picker" && demoState === "默认" && !variant ? undefined : new Date(2024, 4, 9))
  const [selectedDates, setSelectedDates] = React.useState<Date[]>([new Date(2024, 4, 9), new Date(2024, 4, 12)])
  const [selectedRange, setSelectedRange] = React.useState<DateRange | undefined>({ from: new Date(2024, 4, 9), to: new Date(2024, 4, 12) })
  const [comboValue, setComboValue] = React.useState("input")
  const [activeDemo, setActiveDemo] = React.useState(demoState === "选中" ? "selected" : "one")
  const [toggleGroupValue, setToggleGroupValue] = React.useState<string | string[]>("one")
  const [collapsed, setCollapsed] = React.useState(demoState === "收起" || demoState === "折叠")
  const [sortAscending, setSortAscending] = React.useState(true)
  const [rtl, setRtl] = React.useState(variantLabel.includes("RTL"))
  const [otp, setOtp] = React.useState(demoState === "完成" ? "123456" : "")
  const [questionAnswer, setQuestionAnswer] = React.useState(demoState === "已完成" ? "合适" : "")
  const [messageCount, setMessageCount] = React.useState(2)
  const [medicalQuantity, setMedicalQuantity] = React.useState(1)
  const [medicalSelectedIds, setMedicalSelectedIds] = React.useState<string[]>(["exam"])
  const [medicalDrawerOpen, setMedicalDrawerOpen] = React.useState(false)
  const [medicalGender, setMedicalGender] = React.useState<"male" | "female" | "unknown">("unknown")
  const [medicalBenefit, setMedicalBenefit] = React.useState("basic")
  const [medicalPatient, setMedicalPatient] = React.useState<React.ComponentProps<typeof PatientSummary>>({ name: "患者示例", patientNo: "P-240509", gender: "unknown", age: 32, department: "全科" })
  const [medicalEditorPatient, setMedicalEditorPatient] = React.useState<React.ComponentProps<typeof CashierPatientEditor>["value"]>({ name: "患者示例", patientNo: "P-240509", gender: "unknown", age: "32", department: "全科" })
  const [medicalItems, setMedicalItems] = React.useState<React.ComponentProps<typeof ChargeItemRow>[]>([{ name: "基础检查", category: "检查", quantity: 1, unitPrice: 120, selected: true }])
  const [formSubmitted, setFormSubmitted] = React.useState(false)
  if (name === "button") {
    const disabled = demoState === "禁用"
    const loading = demoState === "加载中"
    if (variantLabel.includes("尺寸")) return <div className="hd-example-row"><Button size="sm">小号</Button><Button size="md">默认</Button><Button size="lg">大号</Button></div>
    if (variantLabel) {
      const buttonVariant = variantLabel.includes("危险") ? "danger" : variantLabel.includes("次要") ? "secondary" : variantLabel.includes("描边") ? "outline" : "primary"
      return <Button size="md" variant={buttonVariant} disabled={disabled} loading={loading}>{loading ? "正在保存" : buttonVariant === "danger" ? "删除记录" : buttonVariant === "outline" ? "取消" : buttonVariant === "secondary" ? "次要操作" : "保存更改"}</Button>
    }
    return <div className="hd-example-row"><Button size="sm" disabled={disabled} loading={loading} className={demoState === "悬停" ? "is-demo-hover" : undefined}>主要按钮</Button><Button size="sm" variant="secondary">次要按钮</Button><Button size="sm" variant="outline">描边按钮</Button></div>
  }
  if (name === "input") { const clearable = variantLabel.includes("清空"); const password = variantLabel.includes("密码"); const hasLeading = variantLabel.includes("前置") || variantLabel.includes("图标"); const borderless = variantLabel.includes("无边框"); const hasHint = variantLabel.includes("额外提示"); const size = variantLabel.includes("小号") ? "sm" : variantLabel.includes("大号") ? "lg" : "md"; const hasPresetValue = demoState === "输入后" || variantLabel.includes("已有内容") || password || clearable; const inputValue = inputCleared ? text : hasPresetValue ? (text || (password ? "hdesign2026" : "林晓")) : text; return <div className="hd-example-stack"><Input size={size} type={password ? "password" : "text"} className={borderless ? "hd-input-borderless" : undefined} value={inputValue} onChange={(event) => { setInputCleared(true); setText(event.target.value) }} placeholder={borderless ? "快速编辑" : "请输入姓名"} leadingIcon={hasLeading ? "search" : undefined} trailingIcon={clearable ? "close-circle-filled" : password ? "lock-on" : undefined} onTrailingIconClick={clearable ? () => { setInputCleared(true); setText("") } : undefined} trailingIconAriaLabel={clearable ? "清空输入内容" : password ? "密码字段" : undefined} autoFocus={demoState === "聚焦"} error={demoState === "错误"} disabled={demoState === "禁用"} /><span className={demoState === "错误" ? "hd-example-feedback is-error" : "hd-example-feedback"}>{demoState === "错误" ? "请输入有效的姓名" : demoState === "禁用" ? "当前字段不可编辑" : hasHint ? "填写与证件一致的姓名。" : inputValue ? "已输入内容" : "等待输入"}</span></div> }
  if (name === "textarea") return <div className="hd-example-stack"><Textarea value={text} onChange={(event) => setText(event.target.value)} placeholder="请输入内容" autoFocus={demoState === "聚焦"} error={demoState === "错误"} disabled={demoState === "禁用"} readOnly={demoState === "只读"} /><span className={demoState === "错误" ? "hd-example-feedback is-error" : "hd-example-feedback"}>{demoState === "错误" ? "内容不能为空" : `${text.length}/200`}</span></div>
  if (name === "card") { const interactive = variantLabel.includes("可交互") || demoState === "选中"; const selected = activeDemo === "selected"; return <Card className={`hd-component-card-demo${selected ? " is-selected" : ""}`} role={interactive ? "button" : undefined} tabIndex={interactive ? 0 : undefined} aria-pressed={interactive ? selected : undefined} onClick={interactive ? () => setActiveDemo(selected ? "one" : "selected") : undefined} onKeyDown={interactive ? (event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setActiveDemo(selected ? "one" : "selected") } } : undefined}><CardHeader><div className="hd-card-demo-icon"><HDesignIcon name="clipboard" size={18} /></div><CardTitle>配置概览</CardTitle><Badge tone={selected ? "info" : "neutral"}>{selected ? "已选择" : "已同步"}</Badge></CardHeader><CardContent>组件属性、状态和安装信息保持同步。</CardContent></Card> }
  if (name === "alert") return <Alert variant={demoState === "危险" ? "destructive" : demoState === "成功" ? "success" : demoState === "警告" ? "warning" : "info"}><AlertTitle>请注意</AlertTitle><AlertDescription>提交前请检查必填字段。</AlertDescription></Alert>
  if (name === "avatar") { if (variantLabel.includes("尺寸")) return <div className="hd-example-row"><Avatar size="sm"><AvatarFallback>HD</AvatarFallback></Avatar><Avatar size="default"><AvatarFallback>HD</AvatarFallback></Avatar><Avatar size="lg"><AvatarFallback>HD</AvatarFallback></Avatar></div>; if (variantLabel.includes("兜底")) return <Avatar><AvatarFallback>HD</AvatarFallback></Avatar>; if (variantLabel.includes("徽标")) return <Avatar><AvatarFallback>HD</AvatarFallback><AvatarBadge /></Avatar>; return <div className="hd-avatar-demo"><AvatarGroup><Avatar size="default"><AvatarFallback>HD</AvatarFallback><AvatarBadge /></Avatar><Avatar size="default"><AvatarFallback>医</AvatarFallback></Avatar><AvatarGroupCount>+3</AvatarGroupCount></AvatarGroup><div><strong>HDesign 团队</strong><small>设计系统</small></div></div> }
  if (name === "label") { const required = variantLabel.includes("必填") || demoState === "必填"; return <div className="hd-label-demo"><Label htmlFor={labelInputId} required={required}>字段名称</Label><Input id={labelInputId} size="sm" placeholder="请输入内容" required={required} disabled={demoState === "禁用"} /></div> }
  if (name === "input-group") { const disabled = demoState === "禁用"; return <div className="hd-input-group-demo"><Input size="sm" leadingIcon="search" placeholder="搜索记录" disabled={disabled} /><Button size="sm" variant="secondary" disabled={disabled}>筛选</Button></div> }
  if (name === "field") {
    const invalid = demoState === "错误"
    return <Field label="患者编号" required error={invalid ? "请输入有效的患者编号" : undefined} hint={invalid ? undefined : "请填写来源系统中的唯一编号。"} orientation={variantLabel.includes("水平") ? "horizontal" : "vertical"}><Input id={fieldPatientNoId} size="sm" placeholder="例如 2024-0001" error={invalid} disabled={demoState === "禁用"} /></Field>
  }
  if (name === "form") {
    const loading = demoState === "提交中"
    const invalid = demoState === "校验错误"
    return <Form className="hd-form-demo" loading={loading} onSubmit={(event) => { event.preventDefault(); setFormSubmitted(true) }}><FormItem invalid={invalid}><FormLabel htmlFor={formPatientNameId}>患者姓名</FormLabel><FormControl><Input id={formPatientNameId} size="sm" placeholder="请输入姓名" error={invalid} disabled={loading} /></FormControl>{invalid ? <FormMessage>姓名为必填项</FormMessage> : <FormDescription>保存后可在患者摘要中继续编辑。</FormDescription>}</FormItem><div className="hd-form-demo-actions"><Button type="submit" size="sm" loading={loading} disabled={invalid}>保存信息</Button><span role="status">{loading ? "正在保存…" : formSubmitted ? "已保存" : "等待提交"}</span></div></Form>
  }
  if (name === "aspect-ratio") { const ratio = variantLabel.includes("1:1") ? 1 : variantLabel.includes("4:3") ? 4 / 3 : 16 / 9; return <AspectRatio ratio={ratio} className="hd-aspect-demo"><div><HDesignIcon name="view" size={20} /><span>{ratio === 1 ? "1:1" : ratio === 4 / 3 ? "4:3" : "16:9"}</span></div></AspectRatio> }
  if (name === "bubble") return <div className={`hd-bubble-demo${variantLabel.includes("右侧") ? " is-end" : ""}`}><span>{demoState === "加载中" ? "正在发送…" : variantLabel.includes("右侧") ? "继续检查交互状态。" : "组件源码已添加到项目。"}</span><small>{demoState === "加载中" ? "发送中" : "刚刚"}</small></div>
  if (name === "button-group") { const vertical = variantLabel.includes("垂直"); return <ButtonGroup orientation={vertical ? "vertical" : "horizontal"}><Button size="sm" variant="outline" aria-pressed={activeDemo === "one"} onClick={() => setActiveDemo("one")}>列表</Button><Button size="sm" variant="outline" aria-pressed={activeDemo === "two"} onClick={() => setActiveDemo("two")}>网格</Button><ButtonGroupSeparator orientation={vertical ? "horizontal" : "vertical"} /><ButtonGroupText>视图</ButtonGroupText></ButtonGroup> }
  if (name === "carousel") return <Carousel className="hd-carousel-source-demo" opts={{ loop: true }}><CarouselContent>{["组件 API", "可访问交互", "源码分发"].map((label, index) => <CarouselItem key={label}><div className="hd-carousel-source-slide"><strong>{label}</strong><span>示例 {index + 1} / 3</span></div></CarouselItem>)}</CarouselContent><CarouselPrevious /><CarouselNext /><CarouselIndicators /></Carousel>
  if (name === "chart") { if (demoState === "空数据") return <Empty title="暂无图表数据" description="选择其他时间范围后重试。" />; return <div className="hd-chart-demo" role="img" aria-label="近五期组件使用趋势"><button onClick={() => setActiveDemo(activeDemo === "one" ? "two" : "one")}>切换数据</button>{[34, 62, 48, 76, 54].map((value, index) => <i key={index} style={{ height: `${activeDemo === "one" ? value : 90 - value}%` }} />)}</div> }
  if (name === "collapsible") return <Collapsible open={!collapsed} onOpenChange={(open) => setCollapsed(!open)} className="hd-collapsible-demo"><CollapsibleTrigger asChild><Button size="sm" variant="outline" aria-expanded={!collapsed} disabled={demoState === "禁用"}>高级设置 <HDesignIcon name="chevron-down" size={14} /></Button></CollapsibleTrigger><CollapsibleContent><div>通知频率与显示密度</div></CollapsibleContent></Collapsible>
  if (name === "pagination") return <Pagination page={page} pageCount={12} disabled={demoState === "禁用"} onPageChange={setPage} />
  if (name === "slider") return <div className="hd-slider-source-demo"><Slider min={0} max={100} value={[sliderValue]} onValueChange={([next]) => setSliderValue(next)} disabled={demoState === "禁用"} showValue aria-label="数值" /><div><span>0</span><span>100</span></div></div>
  if (name === "toggle") return <Toggle size="sm" variant={variantLabel.includes("描边") ? "outline" : variantLabel.includes("实色") ? "solid" : "default"} pressed={pressed} onPressedChange={setPressed} disabled={demoState === "禁用"}>加粗</Toggle>
  if (name === "toggle-group") { const multiple = variantLabel.includes("多选"); const value = multiple ? (Array.isArray(toggleGroupValue) ? toggleGroupValue : [toggleGroupValue]) : (Array.isArray(toggleGroupValue) ? toggleGroupValue[0] ?? "" : toggleGroupValue); return <ToggleGroup type={multiple ? "multiple" : "single"} value={value} onValueChange={setToggleGroupValue} variant={variantLabel.includes("实色") ? "solid" : variantLabel.includes("描边") ? "outline" : "default"} size="sm" disabled={demoState === "禁用"}><ToggleGroupItem value="one">列表</ToggleGroupItem><ToggleGroupItem value="two">网格</ToggleGroupItem><ToggleGroupItem value="three">紧凑</ToggleGroupItem></ToggleGroup> }
  if (name === "tooltip") return <TooltipProvider><Tooltip defaultOpen={demoState === "可见"}><TooltipTrigger asChild><Button size="sm" variant="outline"><HDesignIcon name="info-circle-filled" size={15} />查看说明</Button></TooltipTrigger><TooltipContent>可访问提示</TooltipContent></Tooltip></TooltipProvider>
  if (name === "dropdown-menu") return <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}><DropdownMenuTrigger asChild><Button size="sm" variant="outline">操作 <HDesignIcon name="chevron-down" size={14} /></Button></DropdownMenuTrigger><DropdownMenuContent><DropdownMenuLabel>记录操作</DropdownMenuLabel><DropdownMenuItem onClick={() => setActiveDemo("edited")}>编辑</DropdownMenuItem><DropdownMenuItem onClick={() => setActiveDemo("copied")}>复制</DropdownMenuItem><DropdownMenuSeparator /><DropdownMenuItem destructive onClick={() => setActiveDemo("archived")}>归档</DropdownMenuItem></DropdownMenuContent></DropdownMenu>
  if (name === "context-menu") return <ContextMenu><ContextMenuTrigger className="hd-context-menu-trigger">在这里右键打开菜单</ContextMenuTrigger><ContextMenuContent><ContextMenuItem onClick={() => setActiveDemo("edited")}>编辑</ContextMenuItem><ContextMenuItem onClick={() => setActiveDemo("copied")}>复制</ContextMenuItem><ContextMenuSeparator /><ContextMenuItem destructive onClick={() => setActiveDemo("archived")}>归档</ContextMenuItem></ContextMenuContent></ContextMenu>
  if (name === "menubar") return <Menubar><MenubarMenu value="file"><MenubarTrigger>文件</MenubarTrigger><MenubarContent><MenubarItem onClick={() => setActiveDemo("new")}>新建</MenubarItem><MenubarItem onClick={() => setActiveDemo("open")}>打开</MenubarItem></MenubarContent></MenubarMenu><MenubarMenu value="edit"><MenubarTrigger>编辑</MenubarTrigger><MenubarContent><MenubarItem onClick={() => setActiveDemo("undo")}>撤销</MenubarItem><MenubarItem onClick={() => setActiveDemo("redo")}>重做</MenubarItem></MenubarContent></MenubarMenu></Menubar>
  if (name === "navigation-menu") return <NavigationMenu><NavigationMenuList><NavigationMenuItem value="components"><NavigationMenuTrigger>组件</NavigationMenuTrigger><NavigationMenuContent><NavigationMenuLink href="#button">按钮</NavigationMenuLink><NavigationMenuLink href="#input">输入框</NavigationMenuLink></NavigationMenuContent></NavigationMenuItem><NavigationMenuItem value="docs"><NavigationMenuTrigger>文档</NavigationMenuTrigger><NavigationMenuContent><NavigationMenuLink href="#install">安装指南</NavigationMenuLink></NavigationMenuContent></NavigationMenuItem></NavigationMenuList></NavigationMenu>
  if (name === "data-table") { type Row = { id: string; name: string; status: string; value: number }; const rows: Row[] = demoState === "空数据" ? [] : [{ id: "a", name: "Alpha", status: "可用", value: 24 }, { id: "b", name: "Beta", status: "待处理", value: 12 }]; const columns: DataTableColumn<Row>[] = [{ id: "name", header: "名称", accessor: "name", sortable: true }, { id: "status", header: "状态", cell: (row) => <Badge tone={row.status === "可用" ? "success" : "warning"}>{row.status}</Badge> }, { id: "value", header: "数值", accessor: "value", sortable: true }]; return <DataTable data={rows} columns={columns} density={variantLabel.includes("紧凑") ? "compact" : "default"} selectedRowId={tableRow ?? undefined} getRowId={(row) => row.id} onRowSelect={(row) => setTableRow(row.id)} /> }
  if (name === "direction") return <div className="hd-direction-demo" dir={rtl ? "rtl" : "ltr"}><Button size="sm" variant="outline" onClick={() => setRtl((value) => !value)}>{rtl ? "RTL" : "LTR"}</Button><span>文本与图标方向</span><HDesignIcon name={rtl ? "arrow-left" : "arrow-right"} size={16} /></div>
  if (name === "hover-card") return <HoverCard defaultOpen={demoState === "可见"}><HoverCardTrigger>HDesign 团队</HoverCardTrigger><HoverCardContent><div className="hd-popover-demo-content"><strong>HDesign</strong><span>可编辑源码组件系统</span></div></HoverCardContent></HoverCard>
  if (name === "input-otp") return <div className="hd-otp-source-demo"><InputOTP maxLength={6} value={otp} onChange={setOtp} disabled={demoState === "禁用"} error={demoState === "错误"} inputMode="numeric"><InputOTPGroup>{Array.from({ length: 6 }, (_, index) => <InputOTPSlot index={index} key={index} />)}</InputOTPGroup></InputOTP><span>{otp.length}/6</span></div>
  if (name === "item") return <ItemGroup><Item variant={variantLabel.includes("描边") || variantLabel.includes("操作") ? "outline" : "default"} size="sm"><ItemMedia variant="icon"><HDesignIcon name="file-copy" size={16} /></ItemMedia><ItemContent><ItemTitle>列表项标题</ItemTitle><ItemDescription>可组合标题、说明和尾部操作。</ItemDescription></ItemContent>{variantLabel.includes("操作") || !variantLabel ? <ItemActions><Button size="icon" variant="ghost" aria-label="更多"><HDesignIcon name="more" size={16} /></Button></ItemActions> : null}</Item></ItemGroup>
  if (name === "marker") { const border = variantLabel.includes("边框"); return <div className="hd-marker-demo"><Marker variant={border ? "border" : "separator"}><MarkerIcon><HDesignIcon name={border ? "info-circle-filled" : "check-circle-filled"} size={16} /></MarkerIcon><MarkerContent>{border ? "需要补充一项信息" : "已完成校验"}</MarkerContent></Marker></div> }
  if (name === "message-scroller") return <div className="hd-message-scroller-demo"><div>{Array.from({ length: messageCount }, (_, index) => <span key={index}>消息 {index + 1}</span>)}</div><Button size="sm" variant="outline" onClick={() => setMessageCount((value) => value + 1)}>添加消息</Button></div>
  if (name === "native-select") return <NativeSelect value={selectedOption} disabled={demoState === "禁用"} onChange={(event) => setSelectedOption(event.target.value)} aria-label="选择项目"><option value="one">选项一</option><option value="two">选项二</option></NativeSelect>
  if (name === "questionnaire") return <div className="hd-question-demo"><strong>界面密度是否合适？</strong>{["合适", "偏松", "偏紧"].map((item) => <label key={item}><input type="radio" name={densityGroupName} checked={questionAnswer === item} onChange={() => setQuestionAnswer(item)} />{item}</label>)}<small className={demoState === "校验错误" && !questionAnswer ? "is-error" : undefined}>{questionAnswer ? `已选择：${questionAnswer}` : demoState === "校验错误" ? "请选择一项后继续" : "请选择一项"}</small></div>
  if (name === "resizable") return <div className="hd-resizable-source-demo"><ResizablePanelGroup orientation="horizontal"><ResizablePanel defaultSize={58} minSize={30}><div>主面板</div></ResizablePanel><ResizableHandle withHandle /><ResizablePanel defaultSize={42} minSize={25}><div>详情</div></ResizablePanel></ResizablePanelGroup></div>
  if (name === "scroll-area") return <ScrollArea className="hd-scroll-area-source-demo" type="always"><div>{Array.from({ length: 12 }, (_, index) => <span key={index}>可滚动内容 {index + 1}</span>)}</div></ScrollArea>
  if (name === "sidebar") return <SidebarProvider open={!collapsed} onOpenChange={(open) => setCollapsed(!open)}><Sidebar collapsible="icon" className="hd-sidebar-source-demo"><SidebarHeader><SidebarTrigger /></SidebarHeader><SidebarContent><SidebarGroup><SidebarGroupLabel>文档</SidebarGroupLabel><SidebarGroupContent><SidebarMenu>{[["dashboard", "概览"], ["copy", "组件"], ["settings", "设置"]].map(([icon, label], index) => <SidebarMenuItem key={label}><SidebarMenuButton active={index === 1}><HDesignIcon name={icon as HDesignIconName} /><span>{label}</span></SidebarMenuButton></SidebarMenuItem>)}</SidebarMenu></SidebarGroupContent></SidebarGroup></SidebarContent></Sidebar></SidebarProvider>
  if (name === "typography") return <div className="hd-typography-source-demo"><Heading level={3}>构建可靠的界面基础</Heading><Text tone="secondary">使用语义化 Token 和可编辑源码保持一致性。</Text><InlineCode>font: Noto Sans SC</InlineCode></div>
  if (name === "icon") return <div className="hd-example-row hd-icon-example"><span><HDesignIcon name="search" size={16} /><small>search</small></span><span><HDesignIcon name="check-circle-filled" size={18} /><small>status</small></span><span><HDesignIcon name="calendar" size={20} strokeWidth={2.2} /><small>calendar</small></span></div>
  if (name === "sonner") return <div className="hd-toast-source-demo"><Button size="sm" variant="outline" onClick={() => demoState === "错误" ? toast.error("保存失败", { description: "请检查网络连接后重试。" }) : demoState === "带操作" ? toast("已保存草稿", { action: { label: "撤销", onClick: () => toast.info("已撤销") } }) : toast.success("已保存更改")}>触发通知</Button><Toaster closeButton richColors /></div>
  if (name === "charge-item-row") {
    if (medicalQuantity === 0) return <div className="hd-medical-demo-feedback"><span>项目已移除</span><Button size="sm" variant="outline" onClick={() => setMedicalQuantity(1)}>恢复项目</Button></div>
    return <ChargeItemRow name="基础检查" category="检查" quantity={medicalQuantity} unitPrice={120} selected={demoState === "选中"} disabled={demoState === "禁用"} onQuantityChange={setMedicalQuantity} onRemove={() => setMedicalQuantity(0)} />
  }
  if (name === "charge-items-card") {
    const loading = demoState === "加载中"
    const items = demoState === "空状态" ? [] : medicalItems
    return <ChargeItemsCard items={items} loading={loading} onItemChange={(index, quantity) => setMedicalItems((current) => current.map((item, itemIndex) => itemIndex === index ? { ...item, quantity } : item))} onRemove={(index) => setMedicalItems((current) => current.filter((_, itemIndex) => itemIndex !== index))} />
  }
  if (name === "charge-project-list") {
    const groups: ChargeProjectGroup[] = demoState === "空状态" ? [] : [{ id: "exam", title: "检查项目", projects: [{ id: "exam", name: "基础检查", category: "检查", unitPrice: 120, unit: "次", description: "常规体格与基础指标" }, { id: "image", name: "影像检查", category: "检查", unitPrice: 260, unit: "次", disabled: demoState === "已选择" }] }, { id: "care", title: "治疗项目", projects: [{ id: "care", name: "护理服务", category: "治疗", unitPrice: 80, unit: "次" }] }]
    return <ChargeProjectList groups={groups} selectedIds={medicalSelectedIds} onSelectionChange={setMedicalSelectedIds} onSearch={setSearchTerm} loading={demoState === "加载中"} />
  }
  if (name === "charge-detail-panel") {
    const item = demoState === "未选择" ? undefined : { id: "exam", name: "基础检查", category: "检查", unitPrice: 120, quantity: 1, unit: "次", description: "常规体格与基础指标检查。", instructions: ["核对患者身份", "完成检查后记录结果"] }
    return <ChargeDetailPanel item={item} readonly={demoState === "只读"} onEdit={() => setActiveDemo("edited")} onAdd={() => setActiveDemo("added")} />
  }
  if (name === "cashier-patient-editor") return <CashierPatientEditor value={medicalEditorPatient} onChange={setMedicalEditorPatient} saving={demoState === "保存中"} onSave={() => setActiveDemo("saved")} />
  if (name === "cashier-benefits-panel") {
    const options: BenefitOption[] = demoState === "空状态" ? [] : [{ id: "basic", name: "基础医保", description: "按当前结算规则抵扣", coverage: 0.7 }, { id: "unavailable", name: "专项优惠", description: "当前患者暂不可用", coverage: 0.3, available: false }]
    return <CashierBenefitsPanel options={options} value={medicalBenefit} onValueChange={setMedicalBenefit} loading={demoState === "加载中"} />
  }
  if (name === "patient-summary") return <PatientSummary name={medicalPatient.name} patientNo={medicalPatient.patientNo} gender={medicalGender} age={medicalPatient.age} department={medicalPatient.department} readonly={demoState === "只读"} onGenderChange={setMedicalGender} />
  if (name === "recommendation-drawer") {
    const groups: RecommendationGroup[] = demoState === "空状态" ? [] : [{ id: "exam", title: "检查项目", items: [{ id: "exam", name: "基础检查", price: 120, description: "常规体格与基础指标" }, { id: "image", name: "影像检查", price: 260 }] }, { id: "care", title: "治疗项目", items: [{ id: "care", name: "护理服务", price: 80 }] }]
    return <div className="hd-medical-drawer-demo"><Button size="sm" variant="outline" onClick={() => setMedicalDrawerOpen(true)}>打开收费推荐</Button><RecommendationDrawer open={medicalDrawerOpen} groups={groups} onOpenChange={setMedicalDrawerOpen} onSelect={(item) => setActiveDemo(item.id)} /></div>
  }
  if (name === "cashier-workspace") return <CashierWorkspace patient={medicalPatient} items={medicalItems} recommendations={[{ id: "exam", title: "检查项目", items: [{ id: "image", name: "影像检查", price: 260 }] }]} onItemsChange={setMedicalItems} onRecommendationSelect={(item) => setActiveDemo(item.id)} />
  if (name === "breadcrumb") { const ellipsis = variantLabel.includes("省略") || !variantLabel; const customSeparator = variantLabel.includes("自定义"); return <Breadcrumb><BreadcrumbList><BreadcrumbItem><BreadcrumbLink href="#workspace">工作区</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator>{customSeparator ? "/" : undefined}</BreadcrumbSeparator><BreadcrumbItem><BreadcrumbLink href="#components">组件</BreadcrumbLink></BreadcrumbItem>{ellipsis ? <><BreadcrumbSeparator /><BreadcrumbItem><BreadcrumbEllipsis /></BreadcrumbItem></> : null}<BreadcrumbSeparator>{customSeparator ? "/" : undefined}</BreadcrumbSeparator><BreadcrumbItem><BreadcrumbPage>按钮</BreadcrumbPage></BreadcrumbItem></BreadcrumbList></Breadcrumb> }
  if (name === "attachment") return <div className={`hd-attachment-demo${demoState === "失败" ? " is-error" : ""}`}><HDesignIcon name={demoState === "失败" ? "info-circle-filled" : "upload"} size={18} /><div><strong>{demoState === "失败" ? "上传失败" : attachmentName || "拖拽文件到这里"}</strong><span>{demoState === "失败" ? "请检查文件后重试" : attachmentName ? "文件已选择，等待上传" : "支持 PNG、JPG 或 PDF，最大 10 MB"}</span></div><label className="abc-button abc-button-sm abc-button-outline">{demoState === "失败" ? "重新选择" : "选择文件"}<input className="hd-visually-hidden" type="file" accept="image/png,image/jpeg,application/pdf" onChange={(event) => setAttachmentName(event.target.files?.[0]?.name ?? "")} /></label></div>
  if (name === "kbd") return <div className="hd-kbd-demo"><KbdGroup>{variantLabel.includes("单键") ? <Kbd>Esc</Kbd> : <><Kbd>⌘</Kbd><span>+</span><Kbd>K</Kbd></>}</KbdGroup><small>{variantLabel.includes("单键") ? "关闭浮层" : "打开命令面板"}</small></div>
  if (name === "spinner") { if (variantLabel.includes("尺寸")) return <div className="hd-example-row"><Spinner size="sm" label="小号加载" /><Spinner size="md" label="默认加载" /><Spinner size="lg" label="大号加载" /></div>; return <div className="hd-spinner-demo"><Spinner size="md" label="正在加载数据" /><span>正在加载数据</span></div> }
  if (name === "message") return <MessageGroup><Message><MessageAvatar><Avatar size="sm"><AvatarFallback>医</AvatarFallback></Avatar></MessageAvatar><MessageContent><MessageHeader>系统助手 · 刚刚</MessageHeader><div>组件源码已添加到项目。</div><MessageFooter>已发送</MessageFooter></MessageContent></Message><Message align="end"><MessageContent><div>已收到，我会继续检查交互状态。</div><MessageFooter>已发送</MessageFooter></MessageContent></Message></MessageGroup>
  if (name === "empty") return <Empty title={emptyAction ? "已创建第一条记录" : "暂无结果"} description={emptyAction ? "可以继续编辑或添加更多内容。" : "请尝试其他关键词。"} action={<Button size="sm" variant="outline" onClick={() => setEmptyAction(true)}>{emptyAction ? "已完成" : "创建记录"}</Button>} />
  if (name === "badge") { if (variantLabel.includes("语义")) return <div className="hd-example-row"><Badge tone="info">信息</Badge><Badge tone="success">成功</Badge><Badge tone="warning">警告</Badge><Badge tone="danger">危险</Badge></div>; return <Badge>默认</Badge> }
  if (name === "checkbox") return <CheckboxField label="启用邮件提醒" description="状态会同步到通知设置" checked={demoState === "不确定" ? "indeterminate" : checked} disabled={demoState === "禁用"} onCheckedChange={(value) => setChecked(value === true)} />
  if (name === "switch") return <label className="hd-example-control"><span>启用紧凑通知</span><Switch checked={enabled} disabled={demoState === "禁用"} onCheckedChange={setEnabled} /></label>
  if (name === "radio-group") return <RadioGroup value={tab} onValueChange={setTab} disabled={demoState === "禁用"} orientation={variantLabel.includes("水平") ? "horizontal" : "vertical"} className={`hd-example-stack${variantLabel.includes("水平") ? " hd-radio-horizontal" : ""}`}><label><Radio value="overview" /> 概览</label><label><Radio value="details" /> 详情</label></RadioGroup>
  if (name === "select") return <Select value={selectedOption} onValueChange={setSelectedOption} open={demoState === "打开" ? stateOpen : undefined} onOpenChange={demoState === "打开" ? setStateOpen : undefined}><SelectTrigger disabled={demoState === "禁用"}><SelectValue placeholder="请选择" /></SelectTrigger><SelectContent><SelectItem value="one">选项一</SelectItem><SelectItem value="two">选项二</SelectItem></SelectContent></Select>
  if (name === "tabs") { const vertical = variantLabel.includes("垂直"); const solid = variantLabel.includes("实色"); const manual = variantLabel.includes("手动"); return <Tabs value={tab} onValueChange={setTab} orientation={vertical ? "vertical" : "horizontal"} activationMode={manual ? "manual" : "automatic"} className={`${solid ? "hd-tabs-solid" : ""}${vertical ? " hd-tabs-vertical" : ""}`.trim()}><TabsList><TabsTrigger value="overview">概览</TabsTrigger><TabsTrigger value="details">详情</TabsTrigger><TabsTrigger value="activity" disabled={demoState === "禁用"}>动态</TabsTrigger></TabsList><TabsContent value="overview">当前面板：概览</TabsContent><TabsContent value="details">当前面板：详情</TabsContent><TabsContent value="activity">当前面板：动态</TabsContent></Tabs> }
  if (name === "accordion") return <Accordion type="single" collapsible value={accordionOpen ? "item" : ""} onValueChange={(value) => setAccordionOpen(value === "item")}><AccordionItem value="item"><AccordionTrigger>HDesign 是什么？</AccordionTrigger><AccordionContent>以源码为中心、基于 Figma 变量构建的组件系统。</AccordionContent></AccordionItem></Accordion>
  if (name === "alert-dialog") { const danger = demoState === "危险" || variantLabel.includes("危险"); const compact = variantLabel.includes("紧凑"); return <AlertDialog open={dialogOpen} onOpenChange={(next) => { setStateOpen(next); setDialogOpen(next) }}><AlertDialogTrigger asChild><Button size="sm" variant={danger ? "danger" : "outline"}>{danger ? "删除记录" : "需要确认"}</Button></AlertDialogTrigger><AlertDialogContent size={compact ? "sm" : "default"}><AlertDialogHeader><AlertDialogTitle>{danger ? "确认删除记录？" : "确认提交信息？"}</AlertDialogTitle><AlertDialogDescription>{danger ? "此操作无法撤销，请确认是否继续。" : "提交后将进入下一步处理。"}</AlertDialogDescription></AlertDialogHeader><AlertDialogFooter><AlertDialogCancel>取消</AlertDialogCancel><AlertDialogAction variant={danger ? "danger" : "primary"}>{danger ? "确认删除" : "确认提交"}</AlertDialogAction></AlertDialogFooter></AlertDialogContent></AlertDialog> }
  if (name === "dialog") { const withoutClose = variantLabel.includes("隐藏关闭") || variantLabel.includes("无关闭"); const customClose = variantLabel.includes("自定义关闭"); const scrollable = variantLabel.includes("滚动"); const rtlDialog = variantLabel.includes("RTL"); const dialog = <Dialog open={demoState === "打开" ? stateOpen : dialogOpen} onOpenChange={(next) => { setStateOpen(next); setDialogOpen(next) }}><DialogTrigger asChild><Button size="sm" variant="outline">打开对话框</Button></DialogTrigger><DialogContent showClose={!withoutClose && !customClose} className={scrollable ? "hd-dialog-scrollable" : undefined}><DialogHeader><DialogTitle>{scrollable ? "可滚动内容" : "对话框标题"}</DialogTitle><DialogDescription>用于聚焦内容和操作的模态表面。</DialogDescription></DialogHeader>{scrollable ? <div className="hd-dialog-scroll-body">{Array.from({ length: 8 }, (_, index) => <p key={index}>第 {index + 1} 段内容：保持标题与底部操作可见。</p>)}</div> : <div className="hd-dialog-form"><Label htmlFor={`dialog-name-${instanceId}`}>名称</Label><Input id={`dialog-name-${instanceId}`} placeholder="请输入名称" /></div>}<DialogFooter>{customClose ? <DialogClose asChild><Button>完成</Button></DialogClose> : <><DialogClose asChild><Button variant="outline">取消</Button></DialogClose><Button onClick={() => { setStateOpen(false); setDialogOpen(false) }}>继续</Button></>}</DialogFooter></DialogContent></Dialog>; return rtlDialog ? <div dir="rtl">{dialog}</div> : dialog }
  if (name === "sheet") { const side = variantLabel.includes("左侧") || demoState === "左侧" ? "left" : variantLabel.includes("顶部") ? "top" : variantLabel.includes("底部") ? "bottom" : "right"; return <Sheet open={demoState === "打开" ? stateOpen : dialogOpen} onOpenChange={(next) => { setStateOpen(next); setDialogOpen(next) }}><SheetTrigger asChild><Button size="sm" variant="outline">打开侧边页</Button></SheetTrigger><SheetContent side={side}><SheetHeader><SheetTitle>侧边页详情</SheetTitle><SheetDescription>承载上下文内容与操作。</SheetDescription></SheetHeader><div className="hd-drawer-demo-body"><p>这里展示可滚动内容区域。</p></div></SheetContent></Sheet> }
  if (name === "drawer") return <Drawer open={demoState === "打开" ? stateOpen : dialogOpen} onOpenChange={(next) => { setStateOpen(next); setDialogOpen(next) }}><DrawerTrigger asChild><Button size="sm" variant="outline">打开抽屉</Button></DrawerTrigger><DrawerContent side={demoState === "左侧" ? "left" : "right"}><DrawerHeader><DrawerTitle>详情抽屉</DrawerTitle><DrawerDescription>承载上下文内容与操作。</DrawerDescription></DrawerHeader><div className="hd-drawer-demo-body"><p>这里展示可滚动内容区域。</p><Button size="sm" onClick={() => { setStateOpen(false); setDialogOpen(false) }}>完成</Button></div></DrawerContent></Drawer>
  if (name === "progress") return <div className="hd-progress-source-demo"><Progress value={progressValue} indeterminate={demoState === "不确定"} tone={progressValue === 100 ? "success" : "primary"} /><div><span>{demoState === "不确定" ? "正在处理" : `已完成 ${progressValue}%`}</span>{demoState !== "不确定" ? <Slider value={[progressValue]} onValueChange={([next]) => setProgressValue(next)} aria-label="进度值" /> : null}</div></div>
  if (name === "skeleton") return <div className="hd-skeleton-demo"><Skeleton style={{ width: "100%", height: 12 }} animated={demoState !== "静态"} /><Skeleton style={{ width: "74%", height: 12 }} animated={demoState !== "静态"} /><Skeleton style={{ width: "56%", height: 12 }} animated={demoState !== "静态"} /></div>
  if (name === "table") return <Table density={variantLabel.includes("紧凑") ? "compact" : variantLabel.includes("舒适") ? "comfortable" : "default"}><TableHeader><TableRow><TableHead>项目</TableHead><TableHead>状态</TableHead><TableHead>数值</TableHead></TableRow></TableHeader><TableBody>{[["Alpha", "可用", "24"], ["Beta", "待处理", "12"]].map(([label, status, value]) => <TableRow key={label} aria-selected={tableRow === label} tabIndex={0} onClick={() => setTableRow(label)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setTableRow(label) } }}><TableCell>{label}</TableCell><TableCell><Badge tone={status === "可用" ? "success" : "warning"}>{status}</Badge></TableCell><TableCell>{value}</TableCell></TableRow>)}</TableBody></Table>
  if (name === "separator") { const vertical = variantLabel.includes("垂直"); return <div className={`hd-separator-demo${vertical ? " is-vertical" : ""}`}><span>{vertical ? "左侧" : "上方内容"}</span><Separator orientation={vertical ? "vertical" : "horizontal"} decorative={!variantLabel.includes("语义")} /><span>{vertical ? "右侧" : "下方内容"}</span></div> }
  if (name === "popover") return <Popover open={popoverOpen} onOpenChange={setPopoverOpen}><PopoverTrigger asChild><Button size="sm" variant="outline" aria-expanded={popoverOpen}>更多操作 <HDesignIcon name="chevron-down" size={14} /></Button></PopoverTrigger><PopoverContent><div className="hd-popover-demo-content"><strong>快捷操作</strong><span>点击外部或按 Esc 关闭。</span><Button size="sm" onClick={() => setPopoverOpen(false)}>完成</Button></div></PopoverContent></Popover>
  if (name === "toast") return <div className="hd-toast-source-demo"><Button size="sm" variant="outline" onClick={() => toast.success("已保存更改", { description: "组件配置已同步到本地源码。", action: { label: "撤销", onClick: () => toast.info("已撤销") } })}>显示通知</Button><Toaster /></div>
  if (name === "calendar") {
    const disabled = demoState === "禁用" ? { before: new Date(2100, 0, 1) } : undefined
    const mode = variantLabel.includes("多日") ? "multiple" : variantLabel.includes("范围") || demoState === "范围" ? "range" : "single"
    if (mode === "multiple") return <div className="hd-calendar-interactive"><Calendar mode="multiple" selected={selectedDates} defaultMonth={selectedDates[0]} onSelect={(dates) => setSelectedDates(dates ?? [])} disabled={disabled} /><output>已选 {selectedDates.length} 天</output></div>
    if (mode === "range") return <div className="hd-calendar-interactive"><Calendar mode="range" selected={selectedRange} defaultMonth={selectedRange?.from} onSelect={setSelectedRange} disabled={disabled} /><output>{selectedRange?.from ? `${selectedRange.from.toLocaleDateString("zh-CN")} - ${selectedRange.to?.toLocaleDateString("zh-CN") ?? "选择结束日期"}` : "请选择日期范围"}</output></div>
    return <div className="hd-calendar-interactive"><Calendar mode="single" selected={selectedDate} defaultMonth={selectedDate} onSelect={setSelectedDate} disabled={disabled} /><output>{selectedDate ? `已选 ${selectedDate.toLocaleDateString("zh-CN")}` : "未选择日期"}</output></div>
  }
  if (name === "date-picker") {
    const clearable = variantLabel.includes("可清空")
    const customFormat = variantLabel.includes("自定义格式")
    return <div className="hd-date-picker-demo"><DatePicker value={datePickerValue} onValueChange={setDatePickerValue} disabled={demoState === "禁用"} clearable={clearable} dateFormat={customFormat ? "yyyy/MM/dd" : "yyyy年M月d日"} placeholder="选择就诊日期" /><output aria-live="polite">{datePickerValue ? `已选 ${datePickerValue.toLocaleDateString("zh-CN")}` : "尚未选择日期"}</output></div>
  }
  if (name === "combobox") return <Combobox value={comboValue} onValueChange={setComboValue} clearable disabled={demoState === "禁用"} options={[{ value: "button", label: "按钮" }, { value: "input", label: "输入框" }, { value: "tabs", label: "选项卡" }]} placeholder="选择组件" />
  if (name === "command") { const items = demoState === "无结果" ? [] : ["按钮", "输入框", "选项卡"]; return <Command className="hd-command-source-demo"><CommandInput placeholder="搜索组件" /><CommandList><CommandEmpty>没有匹配的组件</CommandEmpty>{items.length ? <CommandGroup heading="组件">{items.map((label) => <CommandItem key={label} value={label} onSelect={() => setSearchTerm(label)}><HDesignIcon name="copy" /><span>{label}</span>{searchTerm === label ? <HDesignIcon name="check" /> : null}</CommandItem>)}</CommandGroup> : null}</CommandList></Command> }
  if (name === "search" || name === "search-field") { const searchType = variantLabel.includes("联想") ? "suggestions" : variantLabel.includes("历史") ? "history" : variantLabel.includes("批量") ? "batch" : variantLabel.includes("清空") ? "clearable" : "basic"; return <SearchField value={demoState === "搜索结果" ? "输入框" : searchTerm} onValueChange={setSearchTerm} onSearch={(value) => setSearchStatus(value ? "result" : "empty")} onClear={() => setSearchStatus("default")} type={searchType} suggestions={["按钮", "输入框", "选项卡"]} history={["最近打开的组件", "表单字段"]} status={demoState === "搜索结果" ? "result" : demoState === "搜索中" ? "searching" : demoState === "空结果" ? "empty" : demoState === "错误" ? "error" : demoState === "禁用" ? "disabled" : searchStatus} size="sm" placeholder="搜索组件" disabled={demoState === "禁用"} /> }
  return <div className="hd-generic-demo"><HDesignIcon name={iconFor(name)} size={22} /><span>{localTitles[name] ?? componentAliases[name]?.title ?? name}</span></div>
}

function Example({ name, state, variant, showContract = false }: { name: string; state?: string; variant?: string; showContract?: boolean }) {
  const config = componentDocConfigs[name] ?? genericDocConfig(name)
  const importName = name.split("-").map((part) => part[0].toUpperCase() + part.slice(1)).join("")
  const item = getRegistryItem(name)
  const anatomy = getComponentAnatomy(name, importName, config)
  const dependencies = [...(item?.dependencies ?? []), ...(item?.registryDependencies ?? [])]
  const events = config.events ?? config.api.filter((row) => row.name.startsWith("on")).map((row) => row.name)
  const controlled = config.controlled ?? config.api.some((row) => ["value", "checked", "open", "selected", "pressed"].includes(row.name))
  return <div className="hd-example-shell"><div className="hd-example-live"><ExampleBody name={name} state={state} variant={variant} /></div>{showContract ? <div className="hd-example-contract" aria-label={`${importName} 组件契约`}><div><strong>结构</strong><span>{anatomy.join(" · ")}</span></div><div><strong>数据流</strong><span>{controlled ? "支持受控模式" : "内部状态 / 组合内容"}{events.length ? ` · ${events.join(" / ")}` : ""}</span></div><div><strong>依赖</strong><span>{dependencies.length ? dependencies.join(" · ") : "无额外运行时依赖"}</span></div></div> : null}</div>
}

function CommandPalette({ open, onClose, navigate }: { open: boolean; onClose: () => void; navigate: (next: string) => void }) {
  const [query, setQuery] = React.useState("")
  React.useEffect(() => {
    if (!open) return
    setQuery("")
  }, [open])
  const matches = componentEntries.filter((item) => `${item.title} ${item.name}`.toLowerCase().includes(query.toLowerCase())).slice(0, 8)
  const aiMatches = Object.entries(aiCatalog).filter(([name, item]) => `${name} ${item.title} AI Elements`.toLowerCase().includes(query.toLowerCase())).slice(0, 6)
  return <Dialog open={open} onOpenChange={(value) => { if (!value) onClose() }}><DialogContent className="hd-site-command" showClose={false}>
    <DialogHeader className="abc-visually-hidden"><DialogTitle>搜索 HDesign</DialogTitle><DialogDescription>搜索组件和文档，用上下方向键选择并按回车打开。</DialogDescription></DialogHeader>
    <Command shouldFilter={false}><CommandInput value={query} onValueChange={setQuery} placeholder="搜索组件和文档" aria-label="搜索组件和文档" /><CommandList>
      <CommandEmpty>没有匹配的组件。</CommandEmpty>
      <CommandGroup heading="导航">{[{ title: "安装", path: "/docs/installation", icon: "file-copy" as const }, { title: "字样", path: "/typeset", icon: "activity" as const }, { title: "AI Elements", path: "/docs/ai-elements", icon: "activity" as const }].filter((item) => !query || item.title.toLowerCase().includes(query.toLowerCase())).map((item) => <CommandItem key={item.path} value={item.path} onSelect={() => { navigate(item.path); onClose() }}><HDesignIcon name={item.icon} size={16} />{item.title}</CommandItem>)}</CommandGroup>
      <CommandGroup heading="组件">{matches.map((item) => <CommandItem key={item.name} value={item.name} onSelect={() => { navigate(`/docs/components/base/${item.name}`); onClose() }}><HDesignIcon name={iconFor(item.name)} size={16} /><span>{item.title}</span><code>{item.name}</code></CommandItem>)}</CommandGroup>
      <CommandGroup heading="AI Elements">{aiMatches.map(([name, item]) => <CommandItem key={name} value={`ai-${name}`} onSelect={() => { navigate(`/docs/ai-elements/base/${name}`); onClose() }}><HDesignIcon name="activity" size={16} /><span>{item.title}</span><code>{name}</code></CommandItem>)}</CommandGroup>
    </CommandList></Command><div className="hd-search-keyboard-hints"><span>↑ ↓ 选择</span><span>↵ 打开</span><span>Esc 关闭</span></div>
  </DialogContent></Dialog>
}

function DocsSidebar({ navigate, page }: { navigate: (next: string) => void; page: Page }) {
  const componentNames = upstreamComponentOrder
  const getTitle = (name: string) => pendingUpstreamComponents.find((item) => item.name === name)?.title ?? componentAliases[name]?.title ?? localTitles[name] ?? name.split("-").map((part) => part[0].toUpperCase() + part.slice(1)).join(" ")
  const sections = [
    { title: "章节", links: [{ label: "介绍", path: "/docs" }, { label: "组件", path: "/docs/components" }, { label: "AI Elements", path: "/docs/ai-elements" }, { label: "安装", path: "/docs/installation" }, { label: "主题", path: "/docs/theming" }, { label: "CLI", path: "/docs/cli" }, { label: "字样", path: "/docs/typeset" }, { label: "技能", path: "/docs/skills" }, { label: "注册表", path: "/docs/registry" }, { label: "更新日志", path: "/docs/changelog" }] },
    { title: "组件", links: componentNames.map((name) => ({ label: getTitle(name), path: `${pendingUpstreamComponents.some((item) => item.name === name) ? "https://ui.shadcn.com" : ""}/docs/components/${componentSourceFromPath(window.location.pathname)}/${name}` })) },
    { title: "HDesign 扩展", links: hdesignExtensionOrder.map((name) => ({ label: getTitle(name), path: `/docs/components/base/${name}` })) },
    { title: "AI Elements", links: Object.entries(aiCatalog).map(([name, item]) => ({ label: item.title, path: `/docs/ai-elements/${componentSourceFromPath(window.location.pathname)}/${name}` })) },
    { title: "开始使用", links: [{ label: "安装", path: "/docs/installation" }, { label: "components.json", path: "/docs/components-json" }, { label: "包导入", path: "/docs/package-imports" }, { label: "主题", path: "/docs/theming" }, { label: "字样", path: "/docs/typeset" }, { label: "深色模式", path: "/docs/dark-mode" }, { label: "CLI", path: "/docs/cli" }, { label: "单体仓库", path: "/docs/monorepo" }, { label: "技能", path: "/docs/skills" }, { label: "JavaScript", path: "/docs/javascript" }, { label: "Figma", path: "/docs/figma" }, { label: "llms.txt", path: "/docs/llms-txt" }, { label: "旧版文档", path: "/docs/legacy" }] },
    { title: "@shadcn/react", links: [{ label: "消息滚动器", path: "/docs/components/message-scroller" }, { label: "问卷", path: "/docs/components/questionnaire" }] },
    { title: "@shadcn/helpers", links: [{ label: "AI SDK", path: "/docs/helpers/ai-sdk" }, { label: "TanStack AI", path: "/docs/helpers/tanstack-ai" }] },
    { title: "表单", links: [{ label: "React Hook Form", path: "/docs/forms/react-hook-form" }, { label: "TanStack Form", path: "/docs/forms/tanstack-form" }, { label: "Formisch", path: "/docs/forms/formisch" }] },
    { title: "工具", links: [{ label: "scroll-fade", path: "/docs/utils/scroll-fade" }, { label: "shimmer", path: "/docs/utils/shimmer" }] },
    { title: "注册表", links: [{ label: "介绍", path: "/docs/registry" }, { label: "开始使用", path: "/docs/registry/getting-started" }, { label: "GitHub 注册表", path: "/docs/registry/github" }, { label: "注册表目录", path: "/docs/registry/registry-index" }, { label: "注册表健康度", path: "/docs/registry/health" }, { label: "示例", path: "/docs/registry/examples" }, { label: "命名空间", path: "/docs/registry/namespace" }, { label: "身份验证", path: "/docs/registry/authentication" }, { label: "动态搜索", path: "/docs/registry/dynamic-search" }, { label: "MCP 服务", path: "/docs/registry/mcp" }, { label: "在生成器中打开", path: "/docs/registry/open-in-v0" }, { label: "API 参考", path: "/docs/registry/api-reference" }, { label: "registry.json", path: "/docs/registry/registry-json" }, { label: "registry-item.json", path: "/docs/registry/registry-item-json" }] },
  ]
  const currentPath = sitePath(window.location.pathname).replace(/\/$/, "") || "/"
  return <aside className="hd-docs-sidebar" aria-label="文档导航">{sections.map((section) => <div className="hd-docs-sidebar-section" key={section.title}><p>{section.title}</p>{section.links.map((link) => { const active = currentPath === link.path || (link.path === "/docs" && page === "docs" && currentPath === "/docs"); if (link.path.startsWith("https:")) return <a key={link.path} href={link.path} target="_blank" rel="noreferrer" title="上游新增组件，HDesign 尚未同步源码">{link.label}<small>待同步 ↗</small></a>; return <button key={`${section.title}-${link.label}-${link.path}`} className={active ? "is-active" : ""} aria-current={active ? "page" : undefined} onClick={() => navigate(link.path)}>{link.label}</button> })}</div>)}</aside>
}

function Shell({ page, navigate, children, theme, onToggleTheme, onOpenSearch }: { page: Page; navigate: (next: string) => void; children: React.ReactNode; theme: Theme; onToggleTheme: () => void; onOpenSearch: () => void }) {
  const withDocsNavigation = page === "docs" || page === "components"
  const pathFor = (id: Page) => id === "home" ? "/" : id === "docs" ? "/docs/installation" : id === "components" ? "/docs/components" : id === "directory" ? "/docs/directory" : id === "charts" ? "/charts/area" : `/${id}`
  const [menuOpen, setMenuOpen] = React.useState(false)
  const mobileNavigate = (path: string) => { setMenuOpen(false); navigate(path) }
  const [toast, setToast] = React.useState("")
  React.useEffect(() => {
    const onToast = (event: Event) => {
      setToast(String((event as CustomEvent<string>).detail ?? "操作完成"))
      window.setTimeout(() => setToast(""), 1800)
    }
    window.addEventListener("hdesign:toast", onToast)
    return () => window.removeEventListener("hdesign:toast", onToast)
  }, [])
  return <div className={`hd-site${page === "create" ? " hd-site-create" : ""}${page === "typeset" ? " hd-site-typeset" : ""}${withDocsNavigation ? " hd-site-docs" : ""}`}>
    <header className="hd-header">
      <Popover open={menuOpen} onOpenChange={setMenuOpen}><PopoverTrigger asChild><button className="hd-mobile-menu-trigger" aria-label="打开导航菜单"><HDesignIcon name={menuOpen ? "close" : "menu"} size={18} /><span>菜单</span></button></PopoverTrigger><PopoverContent className="hd-mobile-navigation" aria-label="网站导航" align="start" sideOffset={14}><nav aria-label="主导航">{pageLinks.map((link) => <a key={link.id} href={pathFor(link.id)} onClick={(event) => { event.preventDefault(); mobileNavigate(pathFor(link.id)) }}>{link.label}</a>)}</nav><DocsSidebar navigate={mobileNavigate} page={page} /></PopoverContent></Popover>
      <a className="hd-logo" href="/" onClick={(event) => { event.preventDefault(); navigate("/") }} aria-label="返回 HDesign 首页"><img className="hd-logo-image" src="/assets/hdesign-logo.png?v=20261201" alt="HDesign" /></a>
      <nav className="hd-top-nav" aria-label="主导航">{pageLinks.map((link) => <a key={link.id} className={page === link.id ? "is-active" : ""} aria-current={page === link.id ? "page" : undefined} href={pathFor(link.id)} onClick={(event) => { event.preventDefault(); navigate(pathFor(link.id)) }}>{link.label}</a>)}</nav>
      <div className="hd-header-tools">
        <button className="hd-search-trigger" onClick={onOpenSearch}><HDesignIcon name="search" size={16} /><span>搜索文档...</span><kbd>⌘ K</kbd></button>
        <span className="hd-header-divider" aria-hidden="true" />
        <a className="hd-source-link" href="https://github.com/shadcn-ui/ui" target="_blank" rel="noreferrer"><HDesignIcon name="github" size={16} /><span>128k</span></a>
        <span className="hd-header-divider" aria-hidden="true" />
        <button className="hd-icon-button" onClick={onToggleTheme} aria-label={`切换到${theme === "light" ? "深色" : "浅色"}主题`}><HDesignIcon name={theme === "light" ? "moon" : "sun"} size={16} /></button>
        {page === "create" ? <><Button variant="outline" size="sm" onClick={() => document.querySelector(".hd-create-official-preview")?.scrollIntoView({ behavior: "smooth", block: "start" })}>打开预览 <HDesignIcon name="arrow-right" size={14} /></Button><Button size="sm" onClick={() => copyText("npx hdesign-medical-ui init --preset b0", "初始化命令已复制")}>获取代码</Button></> : <Button size="sm" onClick={() => navigate("/create")}><HDesignIcon name="add" size={15} />新建</Button>}
      </div>
    </header>
    <div className="hd-content">{withDocsNavigation ? <div className="hd-docs-frame"><DocsSidebar navigate={navigate} page={page} />{children}</div> : children}</div>
    <footer className="hd-footer"><p>由 HDesign 基于 <a href="https://ui.shadcn.com/" target="_blank" rel="noreferrer">shadcn/ui</a> 构建。上游源码开放于 <a href="https://github.com/shadcn-ui/ui" target="_blank" rel="noreferrer">GitHub</a>。</p></footer>
    {page !== "create" && toast ? <div className="hd-global-toast" role="status" aria-live="polite">{toast}</div> : null}
  </div>
}

function Home({ navigate }: { navigate: (next: string) => void }) {
  const [homeChecked, setHomeChecked] = React.useState(true)
  const [homeEnabled, setHomeEnabled] = React.useState(true)
  const menuGroups = [{ title: "工作区", items: ["概览", "分析", "交易", "投资", "账户", "支出"] }, { title: "规划", items: ["文档", "预算", "报告", "目标", "日历"] }, { title: "支持", items: ["帮助中心", "文档", "联系我们", "状态", "社区"] }, { title: "账户", items: ["个人资料", "账单", "通知", "安全", "外观"] }]
  return <main className="hd-home"><button className="hd-announcement" onClick={() => navigate("/docs/installation")}>新增：问卷组件 <HDesignIcon name="arrow-right" size={14} /></button><h1>为你的设计系统<span>提供可靠基础</span></h1><p className="hd-home-copy">可组合、可访问、拥有合理默认值的组件。使用可自定义、可扩展的源码，构建属于你的组件库。</p><div className="hd-home-actions"><Button onClick={() => navigate("/docs/installation")}>开始使用 <HDesignIcon name="arrow-right" size={15} /></Button><Button variant="secondary" onClick={() => navigate("/docs/components")}>浏览组件</Button></div><div className="hd-home-showcase"><div className="hd-home-showcase-column"><section className="hd-home-card hd-home-controls"><div className="hd-home-control-buttons"><Button size="sm">按钮 <HDesignIcon name="arrow-right" size={13} /></Button><Button size="sm" variant="secondary">次要</Button><Button size="sm" variant="outline">描边</Button></div><div className="hd-home-control-fields"><Input size="sm" placeholder="名称" aria-label="名称" /><Textarea placeholder="消息" aria-label="消息" /></div><div className="hd-home-control-bottom"><Badge>徽标</Badge><Badge tone="info">次要</Badge><span className="hd-home-radio" /><span className="hd-home-dot" /><CheckboxField label="" checked={homeChecked} onCheckedChange={(value) => setHomeChecked(value === true)} /><Switch checked={homeEnabled} onCheckedChange={setHomeEnabled} /></div><div className="hd-home-control-row"><Button size="sm" variant="outline">警告对话框</Button><Button size="sm" variant="outline">按钮组 <HDesignIcon name="chevron-down" size={13} /></Button></div></section><section className="hd-home-card hd-home-menu-card"><div className="hd-home-menu-title"><strong>概览</strong><HDesignIcon name="more" size={15} /></div>{menuGroups.map((group) => <div className="hd-home-menu-group" key={group.title}><p>{group.title}</p>{group.items.map((item) => <button key={`${group.title}-${item}`}>{item}</button>)}</div>)}</section></div><div className="hd-home-showcase-column"><section className="hd-home-card hd-home-contribution"><div className="hd-home-card-heading"><div><strong>贡献记录</strong><span>近 6 个月的活动</span></div></div><div className="hd-bars"><i /><i /><i /><i /><i /></div><div className="hd-months"><span>12 月</span><span>1 月</span><span>2 月</span><span>3 月</span><span>4 月</span></div><div className="hd-home-upcoming"><div><p>即将到来</p><strong>2024 年 5 月</strong><span>已安排</span></div><div><p>储蓄计划</p><strong>加速</strong><span>定期</span></div></div><Button size="sm" variant="outline">查看完整报告</Button></section><section className="hd-home-card hd-home-balance"><div className="hd-home-balance-heading"><div><span>可领取余额</span><strong>$1,211.29</strong></div><Badge tone="warning">待设置</Badge></div><div className="hd-home-balance-lines"><div><span>净版税</span><strong>$1,248.75</strong></div><div><span>处理费</span><strong>-$37.46</strong></div></div><hr /><div className="hd-home-balance-total"><span>可领取总额</span><strong>$1,211.29 USD</strong></div><p>连接银行后，超过 $10.00 的余额会在每月 15 日自动参与分配。</p></section></div><div className="hd-home-showcase-column"><section className="hd-home-card hd-home-qr"><div className="hd-qr-grid">{Array.from({ length: 49 }).map((_, index) => <i key={index} className={index % 3 === 0 || index % 7 === 0 ? "on" : ""} />)}</div><strong>连接移动设备</strong><span>打开移动应用并扫描此二维码以连接设备。</span></section><section className="hd-home-card hd-home-chat"><div className="hd-home-chat-heading"><div><strong>新对话</strong><span>今天有什么可以帮你？</span></div><Button size="icon" variant="ghost" aria-label="重置对话"><HDesignIcon name="refresh" size={15} /></Button></div><div className="hd-home-chat-empty"><strong>早上好，HDesign！</strong><span>发送消息，开始新的对话</span></div><div className="hd-home-chat-message">我正在为应用构建聊天界面，消息流式输出时页面总是跳动。</div><div className="hd-home-chat-actions"><Button size="icon" variant="ghost" aria-label="添加文件"><HDesignIcon name="upload" size={15} /></Button><Button size="sm">发送</Button></div></section></div></div><section className="hd-home-section"><p className="hd-eyebrow">使用 HDesign 构建</p><h2>从基础组件开始</h2><p>沿用 shadcn/ui 的源码分发模式，配合 Figma 变量契约，为后续医疗场景扩展做好准备。</p><div className="hd-principles"><div><HDesignIcon name="copy" size={20} /><strong>可编辑源码</strong><span>每个组件都属于你的项目。</span></div><div><HDesignIcon name="check-circle-filled" size={20} /><strong>可访问默认值</strong><span>包含键盘与状态语义。</span></div><div><HDesignIcon name="activity" size={20} /><strong>变量驱动</strong><span>Figma 变量映射为语义化 Token。</span></div></div></section></main>
}

function DocsLegacy({ navigate }: { navigate: (next: string) => void }) {
  return <main className="hd-docs-page"><p className="hd-eyebrow">DOCUMENTATION</p><h1>Build with HDesign</h1><p className="hd-lead">A source-owned component system for teams that want composability without giving up control.</p><div className="hd-doc-grid"><article><span>01</span><h2>Installation</h2><p>Set up tokens, aliases, dependencies, and the HDesign source registry.</p><Button variant="outline" onClick={() => navigate("/docs/components")}>Browse components <HDesignIcon name="arrow-right" size={14} /></Button></article><article><span>02</span><h2>Source ownership</h2><p>Copy the component source into your application and keep the implementation editable.</p><Button variant="outline" onClick={() => navigate("/docs/components/button")}>Start with Button <HDesignIcon name="arrow-right" size={14} /></Button></article><article><span>03</span><h2>Theme contract</h2><p>Use Figma-derived variables for color, typography, radius, spacing, and interaction states.</p><Button variant="outline" onClick={() => navigate("/typeset")}>View Typeset <HDesignIcon name="arrow-right" size={14} /></Button></article></div><div className="hd-install-block"><div><p className="hd-eyebrow">QUICK START</p><h2>Install the source registry</h2><p>Components remain in your project, ready to be extended.</p></div><pre>npx hdesign-medical-ui add button input --cwd ./src</pre></div></main>
}

function Docs({ navigate }: { navigate: (next: string) => void }) {
  const [installTab, setInstallTab] = React.useState<"pnpm" | "npm" | "yarn" | "bun">("pnpm")
  const commands = { pnpm: "pnpm dlx hdesign-medical-ui init", npm: "npx hdesign-medical-ui init", yarn: "yarn dlx hdesign-medical-ui init", bun: "bunx hdesign-medical-ui init" }
  const frameworks = ["Vite", "Next.js", "React Router", "Astro", "TanStack Start", "手动安装"]
  return <main className="hd-docs-page hd-docs-article"><article className="hd-doc-article"><div className="hd-doc-title-row"><div><p className="hd-eyebrow">开始使用</p><h1>安装</h1></div><CopyPageMenu title="安装" /></div><p className="hd-lead">安装依赖，并按照 HDesign 的源码归属模式组织你的应用。</p><div className="hd-doc-callout"><HDesignIcon name="info-circle-filled" size={18} /><p><strong>新项目推荐：</strong>先在“创建”页面配置品牌色、圆角和变量预设，再生成对应的初始化命令。</p></div><p>选择与你当前项目状态匹配的安装方式。</p><div className="hd-install-paths"><button onClick={() => navigate("/create")}><strong>使用 HDesign Create</strong><span>可视化配置变量预设并生成初始化命令。</span></button><a href="#use-cli"><strong>使用 CLI</strong><span>直接从终端初始化受支持的项目。</span></a><a href="#existing-project"><strong>现有项目</strong><span>将 HDesign 添加到已经创建的应用中。</span></a></div><section id="use-create" className="hd-doc-section"><h2>使用 HDesign Create</h2><p>可视化配置主题，预览变量对常用控件的影响，并生成适合当前技术栈的安装命令。</p><Button variant="outline" onClick={() => navigate("/create")}>打开 HDesign Create <HDesignIcon name="arrow-right" size={14} /></Button><p className="hd-doc-muted">适用于 Vite、Next.js、React Router、Astro 和 TanStack Start。</p></section><section id="use-cli" className="hd-doc-section"><h2>使用 CLI</h2><p>从终端初始化组件源码、路径别名、样式变量和注册表配置。</p><div className="hd-command-block"><div className="hd-install-tabs">{(["pnpm", "npm", "yarn", "bun"] as const).map((item) => <button key={item} className={installTab === item ? "is-active" : ""} onClick={() => setInstallTab(item)}>{item}</button>)}</div><div><code>{commands[installTab]}</code><button onClick={() => copyText(commands[installTab])} aria-label="复制安装命令"><HDesignIcon name="copy" size={15} /></button></div></div><p>初始化后，可以按需复制单个组件：</p><div className="hd-command-block hd-command-single"><div><code>npx hdesign-medical-ui add button input table</code><button onClick={() => copyText("npx hdesign-medical-ui add button input table")} aria-label="复制组件命令"><HDesignIcon name="copy" size={15} /></button></div></div></section><section id="existing-project" className="hd-doc-section"><h2>现有项目</h2><p>CLI 会检测项目结构，写入组件源码和变量文件。已有同名文件时默认停止，只有明确使用覆盖参数才会替换。</p><div className="hd-doc-checklist hd-doc-checklist-inline"><span><HDesignIcon name="check-circle-filled" size={16} />Noto Sans SC 字体</span><span><HDesignIcon name="check-circle-filled" size={16} />Figma 语义化变量</span><span><HDesignIcon name="check-circle-filled" size={16} />Tabler 图标体系</span><span><HDesignIcon name="check-circle-filled" size={16} />Radix 可访问原语</span></div></section><section id="choose-framework" className="hd-doc-section"><h2>选择你的框架</h2><p>先选择应用框架，再根据对应指南完成路径别名、样式入口和服务端渲染配置。</p><div className="hd-framework-grid">{frameworks.map((framework) => <button key={framework}><span>{framework.slice(0, 1)}</span><strong>{framework}</strong><HDesignIcon name="arrow-right" size={15} /></button>)}</div></section><nav className="hd-doc-pagination" aria-label="文档分页"><button onClick={() => navigate("/")}><small>上一页</small><strong>介绍</strong></button><button onClick={() => navigate("/docs/components")}><small>下一页</small><strong>组件</strong></button></nav></article><aside className="hd-on-this-page"><p>本页内容</p><a href="#use-create">使用 HDesign Create</a><a href="#use-cli">使用 CLI</a><a href="#existing-project">现有项目</a><a href="#choose-framework">选择你的框架</a></aside></main>
}

function DocsExact({ navigate }: { navigate: (next: string) => void }) {
  return <InstallationPage navigate={navigate} />
}

function DocsExactLegacy({ navigate }: { navigate: (next: string) => void }) {
  const [installTab, setInstallTab] = React.useState<"pnpm" | "npm" | "yarn" | "bun">("pnpm")
  const commands = { pnpm: "pnpm dlx hdesign-medical-ui init", npm: "npx hdesign-medical-ui init", yarn: "yarn dlx hdesign-medical-ui init", bun: "bunx hdesign-medical-ui init" }
  const frameworks = ["Vite", "Next.js", "React Router", "Astro", "TanStack Start", "手动安装"]
  return <main className="hd-docs-page hd-docs-article"><article className="hd-doc-article"><div className="hd-doc-title-row"><h1>安装</h1><div className="hd-doc-actions"><CopyPageMenu title="安装" /><Button variant="outline" size="icon" aria-label="上一页" onClick={() => navigate("/")}><HDesignIcon name="chevron-left" size={16} /></Button><Button variant="outline" size="icon" aria-label="下一页" onClick={() => navigate("/docs/components")}><HDesignIcon name="chevron-right" size={16} /></Button></div></div><p className="hd-lead">安装依赖，并按照 HDesign 的源码归属模式组织你的应用。</p><div className="hd-doc-callout"><HDesignIcon name="info-circle-filled" size={18} /><p><strong>新项目推荐：</strong>先在“创建”页面配置品牌色、圆角和变量预设，再生成对应的初始化命令。</p></div><p>选择与你当前项目状态匹配的安装方式。</p><div className="hd-install-paths"><button onClick={() => navigate("/create")}><strong>使用 HDesign Create</strong><span>可视化配置变量预设并生成初始化命令。</span></button><a href="#use-cli"><strong>使用 CLI</strong><span>直接从终端初始化受支持的项目。</span></a><a href="#existing-project"><strong>现有项目</strong><span>将 HDesign 添加到已经创建的应用中。</span></a></div><section id="use-create" className="hd-doc-section"><h2>使用 HDesign Create</h2><p>可视化配置主题，预览变量对常用控件的影响，并生成适合当前技术栈的安装命令。</p><Button variant="outline" onClick={() => navigate("/create")}>打开 HDesign Create <HDesignIcon name="arrow-right" size={14} /></Button><p className="hd-doc-muted">适用于 Vite、Next.js、React Router、Astro 和 TanStack Start。</p></section><section id="use-cli" className="hd-doc-section"><h2>使用 CLI</h2><p>从终端初始化组件源码、路径别名、样式变量和注册表配置。</p><div className="hd-command-block"><div className="hd-install-tabs">{(["pnpm", "npm", "yarn", "bun"] as const).map((item) => <button key={item} className={installTab === item ? "is-active" : ""} onClick={() => setInstallTab(item)}>{item}</button>)}</div><div><code>{commands[installTab]}</code><button onClick={() => copyText(commands[installTab])} aria-label="复制安装命令"><HDesignIcon name="copy" size={15} /></button></div></div><p>初始化后，可以按需复制单个组件：</p><div className="hd-command-block hd-command-single"><div><code>npx hdesign-medical-ui upstream add button input table</code><button onClick={() => copyText("npx hdesign-medical-ui upstream add button input table")} aria-label="复制组件命令"><HDesignIcon name="copy" size={15} /></button></div></div></section><section id="existing-project" className="hd-doc-section"><h2>现有项目</h2><p>CLI 会检测项目结构，写入组件源码和变量文件。已有同名文件时默认停止，只有明确使用覆盖参数才会替换。</p><div className="hd-doc-checklist hd-doc-checklist-inline"><span><HDesignIcon name="check-circle-filled" size={16} />Noto Sans SC 字体</span><span><HDesignIcon name="check-circle-filled" size={16} />Figma 语义化变量</span><span><HDesignIcon name="check-circle-filled" size={16} />Tabler 图标体系</span><span><HDesignIcon name="check-circle-filled" size={16} />Radix 可访问原语</span></div></section><section id="choose-framework" className="hd-doc-section"><h2>选择你的框架</h2><p>先选择应用框架，再根据对应指南完成路径别名、样式入口和服务端渲染配置。</p><div className="hd-framework-grid">{frameworks.map((framework) => <button key={framework}><span>{framework.slice(0, 1)}</span><strong>{framework}</strong><HDesignIcon name="arrow-right" size={15} /></button>)}</div></section><nav className="hd-doc-pagination" aria-label="文档分页"><button onClick={() => navigate("/")}><small>上一页</small><strong>介绍</strong></button><button onClick={() => navigate("/docs/components")}><small>下一页</small><strong>组件</strong></button></nav></article><aside className="hd-doc-aside"><div className="hd-on-this-page"><p>本页内容</p><a href="#use-create">使用 HDesign Create</a><a href="#use-cli">使用 CLI</a><a href="#existing-project">现有项目</a><a href="#choose-framework">选择你的框架</a></div><section className="hd-deploy-card"><HDesignIcon name="world" size={20} /><h2>构建 HDesign 应用</h2><p>组合组件、配置主题，把可编辑源码接入你的项目。</p><Button size="sm" variant="outline" onClick={() => navigate("/create")}>创建项目</Button></section></aside></main>
}

const docsTopicConfigs: Record<string, GuideTopic> = {
  ...registryGuides,
  ...additionalGuides,
  "/docs/cli": { eyebrow: "开始使用", title: "CLI", description: "从 HDesign 源码仓库创建项目、初始化现有项目和添加可编辑源码。", sections: [{ title: "准备源码", body: "克隆仓库并进入根目录。公共 npm 发布前，以下所有命令通过本地 Node.js 运行。", code: "git clone https://github.com/949737761-web/HDesign.git\ncd HDesign\nnode scripts/hdesign-ui.mjs --help" }, { title: "创建项目", body: "支持 Vite、Next.js、React Router、Astro、TanStack Start。添加 --monorepo 生成工作区；Laravel 从 React Starter Kit 开始。", code: "node scripts/hdesign-ui.mjs create my-app --template vite --library base --cwd .." }, { title: "初始化与添加", body: "将 --cwd 指向现有项目；source add 读取所选组件实现，add 安装 HDesign 扩展和区块。遇到用户已修改的源码时默认不覆盖。", code: "node scripts/hdesign-ui.mjs init --library base --cwd ../my-app\nnode scripts/hdesign-ui.mjs source add button dialog --cwd ../my-app\nnode scripts/hdesign-ui.mjs add dashboard-01 --cwd ../my-app" }, { title: "应用预设", body: "使用 apply 更新现有配置；可通过 --only font 或 --only theme 分别应用字体或主题。现有组件实现保持不变。", code: "node scripts/hdesign-ui.mjs apply --theme hdesign --only theme --cwd ../my-app" }] },
  "/docs/llms-txt": { eyebrow: "资源", title: "llms.txt", description: "面向代码代理的 HDesign 文档索引。", sections: [{ title: "索引内容", body: "包含安装、组件、注册表和医疗模板的稳定入口。可通过 HTTP 直接读取 UTF-8 纯文本。", link: { label: "打开 llms.txt", href: "/llms.txt" } }, { title: "组件元数据", body: "使用文档清单查找三套原语的组件、示例与安装条目。", link: { label: "打开组件文档清单", href: "/registry/official-docs.json" } }] },
  ...foundationGuides,
}

function DocsTopic({ path, navigate }: { path: string; navigate: (next: string) => void }) {
  if (path === "/docs/ai-elements" || path.startsWith("/docs/ai-elements/")) return <React.Suspense fallback={<main className="hd-docs-page" role="status">正在加载 AI 组合…</main>}><AiElements navigate={navigate} /></React.Suspense>
  if (path === "/docs/typeset") return <React.Suspense fallback={<main className="hd-docs-page" role="status">正在加载字样文档…</main>}><TypesetGuide navigate={navigate} /></React.Suspense>
  const framework = installationFrameworks.find((item) => path === `/docs/installation/${item.id}`)
  if (framework) return <FrameworkGuide framework={framework} navigate={navigate} />
  const fallbackTitle = path.split("/").filter(Boolean).pop()?.replace(/[-_]/g, " ") ?? "文档"
  const config: GuideTopic = docsTopicConfigs[path] ?? { eyebrow: "文档", title: fallbackTitle, description: "HDesign 文档页面，记录可调用的组件契约和源码分发方式。", sections: [{ title: "内容", body: "该页面保留官方导航入口，后续会继续补充对应的 API、示例和迁移说明。" }] }
  const guideGroup = ["/docs/registry/", "/docs/dark-mode/", "/docs/forms/", "/docs/helpers/", "/docs/utils/"].find(prefix => path.startsWith(prefix))
  const order = guideGroup ? [docsTopicConfigs[guideGroup.slice(0, -1)] ? guideGroup.slice(0, -1) : "/docs", ...Object.keys(docsTopicConfigs).filter(key => key.startsWith(guideGroup))] : ["/docs", "/docs/components", "/docs/installation", "/docs/components-json", "/docs/package-imports", "/docs/theming", "/docs/typeset", "/docs/dark-mode", "/docs/cli", "/docs/monorepo", "/docs/skills", "/docs/javascript", "/docs/figma", "/docs/llms-txt", "/docs/legacy", "/docs/registry", "/docs/changelog"]
  const position = order.indexOf(path)
  const previous = position > 0 ? order[position - 1] : undefined
  const next = position >= 0 ? order[position + 1] : undefined
  const guideTitle = (key?: string) => key ? docsTopicConfigs[key]?.title ?? ({ "/docs/components": "组件", "/docs/installation": "安装", "/docs/typeset": "字样", "/docs/forms": "表单", "/docs/helpers": "辅助工具", "/docs/utils": "工具" } as Record<string, string>)[key] ?? "文档" : "没有更多文档"
  return <main className="hd-docs-page hd-docs-article hd-doc-topic">
    <article className="hd-doc-article">
      <div className="hd-doc-title-row"><div><h1>{config.title}</h1></div><div className="hd-doc-actions"><CopyPageMenu title={config.title} markdown={guideMarkdown(config, href => new URL(siteUrl(href), window.location.origin).href)} /><Button variant="outline" size="icon" aria-label="上一篇文档" disabled={!previous} onClick={() => previous && navigate(previous)}><HDesignIcon name="arrow-left" size={16} /></Button><Button variant="outline" size="icon" aria-label="下一篇文档" disabled={!next} onClick={() => next && navigate(next)}><HDesignIcon name="arrow-right" size={16} /></Button></div></div>
      <p className="hd-lead">{config.description}</p>
      {config.callout && <div className="hd-guide-callout" role="note"><p>{config.callout.body} {config.callout.link && <a href={siteUrl(config.callout.link.href)}>{config.callout.link.label}</a>}</p></div>}
      {config.sections.map((section, index) => <section className="hd-doc-section" id={`topic-${index}`} key={section.title}>
        {!section.hideHeading && <h2>{section.title}</h2>}{section.body.split("\n\n").map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}
        {section.link && <p><a href={siteUrl(section.link.href)}>{section.link.label}</a></p>}
        {section.links && (section.linkLayout === "cards" ? <div className="hd-framework-grid hd-guide-frameworks">{section.links.map(link => <a href={siteUrl(link.href)} key={link.href}>{link.icon && <img src={siteUrl(link.icon)} alt="" width={40} height={40} />}<strong>{link.label}</strong></a>)}</div> : <ul className="hd-guide-links">{section.links.map(link => <li key={link.href}><a href={siteUrl(link.href)}>{link.label}</a></li>)}</ul>)}
        {section.table && <div className="hd-api-table-scroll" tabIndex={0} role="region" aria-label={`${section.title}表格`}><table className="hd-api-table"><thead><tr>{section.table.columns.map(column => <th key={column}>{column}</th>)}</tr></thead><tbody>{section.table.rows.map(row => <tr key={row[0]}>{row.map((cell, cellIndex) => <td key={cellIndex}>{cellIndex === 0 ? <code>{cell}</code> : cell}</td>)}</tr>)}</tbody></table></div>}
        {section.example && <React.Suspense fallback={<p role="status">正在加载示例…</p>}><GuideExample name={section.example} title={section.title} /></React.Suspense>}
        {section.code && <div className="hd-code-panel"><button onClick={() => copyText(section.code!, "代码已复制")} aria-label={`复制${section.title}代码`}><HDesignIcon name="copy" size={15} /></button><pre tabIndex={0}><code>{section.code}</code></pre></div>}
      </section>)}
      <nav className="hd-doc-pagination" aria-label="文档分页"><button disabled={!previous} onClick={() => previous && navigate(previous)}><small>上一页</small><strong>{guideTitle(previous)}</strong></button><button disabled={!next} onClick={() => next && navigate(next)}><small>下一页</small><strong>{guideTitle(next)}</strong></button></nav>
    </article>
    <aside className="hd-doc-aside"><div className="hd-on-this-page"><p>本页内容</p>{config.sections.map((section, index) => !section.hideHeading && <a href={`#topic-${index}`} key={section.title}>{section.title}</a>)}</div><section className="hd-deploy-card"><HDesignIcon name="world" size={20} /><h2>构建 HDesign 应用</h2><p>组合组件、配置主题，把可编辑源码接入你的项目。</p><Button size="sm" variant="outline" onClick={() => navigate("/create")}>创建项目</Button></section></aside>
  </main>
}

function ComponentsLegacy({ navigate, initialComponent }: { navigate: (next: string) => void; initialComponent?: string }) {
  const [search, setSearch] = React.useState("")
  const [group, setGroup] = React.useState("All")
  const selected = componentEntries.find((item) => item.name === initialComponent)
  const filtered = componentEntries.filter((item) => (group === "All" || item.group === group) && `${item.title} ${item.name} ${item.description}`.toLowerCase().includes(search.toLowerCase()))
  if (selected) return <main className="hd-component-detail"><button className="hd-back" onClick={() => navigate("/docs/components")}><HDesignIcon name="arrow-left" size={15} />All components</button><div className="hd-detail-title"><div><p className="hd-eyebrow">COMPONENT / {selected.group.toUpperCase()}</p><h1>{selected.title}</h1><p>{selected.description}</p></div><Button variant="outline" onClick={() => copyText(`npx hdesign-medical-ui upstream add ${selected.name}`)}><HDesignIcon name="copy" size={15} />Copy command</Button></div><div className="hd-detail-grid"><section className="hd-preview-card"><div className="hd-card-top"><span>Preview</span><span className="hd-live"><i />Live</span></div><div className="hd-preview-canvas"><Example name={selected.name} /></div></section><aside className="hd-api-card"><p className="hd-eyebrow">SOURCE</p><code>components/ui/{selected.name}.tsx</code><hr /><p className="hd-eyebrow">STATES</p><div className="hd-state-list">{selected.states.map((state) => <span key={state}>{state}</span>)}</div><hr /><p className="hd-eyebrow">INSTALL</p><pre>npx hdesign-medical-ui upstream add {selected.name}</pre><p className="hd-api-note">The source is copied into your project and stays editable.</p></aside></div><section className="hd-code-card"><div className="hd-card-top"><span>Usage</span><button onClick={() => copyText(`<${selected.title.replace(/ /g, "")} />`)} aria-label="Copy usage"><HDesignIcon name="copy" size={15} /></button></div><pre><code>{`import { ${selected.title.replace(/ /g, "")} } from "@/components/ui/${selected.name}"\n\nexport function Example() {\n  return <${selected.title.replace(/ /g, "")} />\n}`}</code></pre></section></main>
  return <main className="hd-components-page"><div className="hd-page-heading"><div><p className="hd-eyebrow">COMPONENTS</p><h1>Components</h1><p>Beautifully designed, accessible components built from editable source.</p></div><div className="hd-component-search"><HDesignIcon name="search" size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Filter components..." aria-label="Filter components" /></div></div><div className="hd-component-layout"><aside className="hd-component-sidebar"><p>Categories</p>{["All", "Actions", "Forms", "Layout", "Navigation", "Overlay", "Feedback", "Data Display", "Components"].map((item) => <button key={item} className={group === item ? "is-active" : ""} onClick={() => setGroup(item)}>{item}<span>{item === "All" ? componentEntries.length : componentEntries.filter((entry) => entry.group === item).length}</span></button>)}</aside><section className="hd-component-grid">{filtered.map((item) => <button className="hd-component-tile" key={item.name} onClick={() => navigate(`/docs/components/${item.name}`)}><div className="hd-tile-meta"><span>{item.group}</span><code>{item.name}.tsx</code></div><h2>{item.title}</h2><p>{item.description}</p><div className="hd-tile-preview"><Example name={item.name} /></div><div className="hd-tile-footer"><span>{item.states.length} states</span><HDesignIcon name="arrow-right" size={14} /></div></button>)}</section></div>{filtered.length === 0 ? <div className="hd-no-results">No components match your search.</div> : null}</main>
}

function ComponentDetailLegacy({ selected, navigate }: { selected: ComponentEntry; navigate: (next: string) => void }) {
  const [installTab, setInstallTab] = React.useState<"pnpm" | "npm" | "yarn" | "bun">("pnpm")
  const [source, setSource] = React.useState<SourceId>("HDesign")
  const [installMode, setInstallMode] = React.useState("命令")
  const [showCode, setShowCode] = React.useState(false)
  React.useEffect(() => {
    setSource("HDesign")
    setShowCode(false)
    setInstallMode("命令")
  }, [selected.name])
  const importName = selected.name.split("-").map((part: string) => part[0].toUpperCase() + part.slice(1)).join("")
  const docConfig = componentDocConfigs[selected.name] ?? genericDocConfig(selected.name)
  const examples = getDocExamples(selected.name, docConfig)
  const usage = selected.source === "hdesign" ? docConfig.usage.replaceAll("@/components/ui/", "@/components/") : docConfig.usage
  const addCommand = selected.source === "hdesign" ? "add" : "upstream add"
  const installCommands = { pnpm: `pnpm dlx hdesign-medical-ui ${addCommand} ${selected.name}`, npm: `npx hdesign-medical-ui ${addCommand} ${selected.name}`, yarn: `yarn dlx hdesign-medical-ui ${addCommand} ${selected.name}`, bun: `bunx hdesign-medical-ui ${addCommand} ${selected.name}` }
  const registryItem = getRegistryItem(selected.name)
  const importPath = getImportPath(selected, registryItem)
  const anatomy = getComponentAnatomy(selected.name, importName, docConfig)
  const dependencies = [...(registryItem?.dependencies ?? []), ...(registryItem?.registryDependencies ?? [])]
  const sourceUsage = source === "React Aria" ? `// React Aria 适配尚未加入 HDesign 注册表\n// 当前组件请使用 HDesign 源码实现。\n${usage}` : source === "Radix UI" ? `// HDesign 使用 Radix primitive 提供焦点与键盘语义\n${usage}` : usage
  const events = docConfig.events ?? docConfig.api.filter((row) => row.name.startsWith("on")).map((row) => row.name)
  const isControlled = docConfig.controlled ?? docConfig.api.some((row) => ["value", "checked", "open", "selected", "pressed"].includes(row.name))
  const selectedIndex = componentOrder.indexOf(selected.name)
  const previousName = selectedIndex > 0 ? componentOrder[selectedIndex - 1] : undefined
  const nextName = selectedIndex >= 0 && selectedIndex < componentOrder.length - 1 ? componentOrder[selectedIndex + 1] : undefined
  const copy = (value: string) => copyText(value)
  return <main className="hd-docs-page hd-docs-article hd-component-doc"><article className="hd-doc-article"><div className="hd-doc-title-row"><div><h1>{selected.title}</h1><p className="hd-lead">{selected.description}</p></div><div className="hd-doc-actions"><CopyPageMenu title={selected.title} /><Button variant="outline" size="icon" aria-label="上一个组件" disabled={!previousName} onClick={() => previousName && navigate(`/docs/components/base/${previousName}`)}><HDesignIcon name="chevron-left" size={16} /></Button><Button variant="outline" size="icon" aria-label="下一个组件" disabled={!nextName} onClick={() => nextName && navigate(`/docs/components/base/${nextName}`)}><HDesignIcon name="chevron-right" size={16} /></Button></div></div><SourceTabs source={source} onChange={setSource} selected={selected} registryItem={registryItem} /><section className="hd-component-doc-preview"><div className="hd-component-doc-canvas"><Example name={selected.name} showContract /></div><div className="hd-component-doc-code">{showCode ? <pre><code>{sourceUsage}</code></pre> : <code>{`import { ${importName} } from "${importPath}"`}</code>}<Button size="sm" variant="outline" onClick={() => setShowCode((value) => !value)}>{showCode ? "隐藏代码" : "查看代码"}</Button></div></section><section id="installation" className="hd-doc-section"><h2>安装</h2><div className="hd-install-method-tabs">{["命令", "手动"].map((item) => <button key={item} className={installMode === item ? "is-active" : ""} onClick={() => setInstallMode(item)}>{item}</button>)}</div>{installMode === "命令" ? <div className="hd-command-block"><div className="hd-install-tabs">{(["pnpm", "npm", "yarn", "bun"] as const).map((item) => <button key={item} className={installTab === item ? "is-active" : ""} onClick={() => setInstallTab(item)}>{item}</button>)}</div><div><code>{installCommands[installTab]}</code><button onClick={() => copy(installCommands[installTab])} aria-label="复制安装命令"><HDesignIcon name="copy" size={15} /></button></div></div> : <div className="hd-code-panel"><button onClick={() => copy(usage)} aria-label="复制手动安装"><HDesignIcon name="copy" size={15} /></button><pre><code>{usage}</code></pre></div>}</section><section id="usage" className="hd-doc-section"><h2>用法</h2><div className="hd-doc-code-snippet"><button onClick={() => copy(usage)} aria-label="复制用法"><HDesignIcon name="copy" size={15} /></button><pre><code>{usage}</code></pre></div></section><section id="contract" className="hd-doc-section"><h2>组件契约</h2><p>组件结构和数据流独立记录，方便在不改变视觉变体的情况下替换业务内容。</p><div className="hd-contract-grid"><div><strong>组件结构</strong><div className="hd-contract-list">{anatomy.map((part) => <span key={part}>{part}</span>)}</div></div><div><strong>数据流</strong><span className="hd-contract-value">{isControlled ? "支持受控模式" : "内部状态 / 非受控"}</span><span className="hd-contract-value">{events.length ? "事件：" + events.join("、") : "无回调事件，内容由组合子节点提供"}</span></div><div><strong>依赖</strong><div className="hd-contract-list">{dependencies.length ? dependencies.map((dependency) => <code key={dependency}>{dependency}</code>) : <span>无额外运行时依赖</span>}</div></div></div></section><section id="variants" className="hd-doc-section"><h2>变体</h2><p>变体描述组件在不同信息层级和内容密度下的可组合表现。</p><div className="hd-component-variant-grid">{docConfig.variants.map((variant) => <div key={variant}><span>{variant}</span><Example name={selected.name} variant={variant} /></div>)}</div></section><section id="states" className="hd-doc-section"><h2>状态</h2><p>组件包含以下经过整理的基础状态。</p><div className="hd-component-state-grid">{selected.states.map((state) => <div key={state}><Example name={selected.name} state={state} /><strong>{state}</strong></div>)}</div></section><section id="interaction" className="hd-doc-section"><h2>交互契约</h2><p className="hd-interaction-note"><HDesignIcon name="check-circle-filled" size={16} />{docConfig.interaction}</p></section><section id="api-reference" className="hd-doc-section"><h2>API 参考</h2><p><code>{importName}</code> 组件保留 shadcn/ui 的源码归属方式，并使用 HDesign Token 覆盖视觉变量。</p><div className="hd-api-table-scroll" tabIndex={0} aria-label={`${selected.title} API 属性表`}><table className="hd-api-table"><thead><tr><th>属性</th><th>类型</th><th>默认值</th><th>说明</th></tr></thead><tbody>{docConfig.api.map((row) => <tr key={row.name}><td><code>{row.name}</code></td><td><code>{row.type}</code></td><td><code>{row.defaultValue}</code></td><td>{row.description}</td></tr>)}</tbody></table></div></section><nav className="hd-doc-pagination" aria-label="组件分页"><button onClick={() => navigate("/docs/components")}><small>上一个组件</small><strong>全部组件</strong></button><button disabled={!nextName} onClick={() => nextName && navigate(`/docs/components/base/${nextName}`)}><small>下一个组件</small><strong>{nextName ? componentEntries.find((item) => item.name === nextName)?.title : "没有更多组件"}</strong></button></nav></article><aside className="hd-doc-aside"><div className="hd-on-this-page"><p>本页内容</p><a href="#installation">安装</a><a href="#usage">用法</a><a href="#contract">组件契约</a><a href="#variants">变体</a><a href="#states">状态</a><a href="#interaction">交互契约</a><a href="#api-reference">API 参考</a></div><section className="hd-deploy-card"><HDesignIcon name="world" size={20} /><h2>构建 HDesign 应用</h2><p>组合组件、配置主题，把可编辑源码接入你的项目。</p><Button size="sm" variant="outline" onClick={() => navigate("/create")}>创建项目</Button></section></aside></main>
}

function ComponentDetail({ selected, navigate }: { selected: ComponentEntry; navigate: (next: string) => void }) {
  const [source, setSource] = React.useState<SourceId>("HDesign")
  const [installMode, setInstallMode] = React.useState("命令")
  const [showCode, setShowCode] = React.useState(false)

  React.useEffect(() => {
    setSource("HDesign")
    setShowCode(false)
    setInstallMode("命令")
  }, [selected.name])

  const importName = selected.name.split("-").map((part) => part[0].toUpperCase() + part.slice(1)).join("")
  const docConfig = componentDocConfigs[selected.name] ?? genericDocConfig(selected.name)
  const examples = getDocExamples(selected.name, docConfig)
  const usage = selected.source === "hdesign" ? docConfig.usage.replaceAll("@/components/ui/", "@/components/") : docConfig.usage
  const addCommand = selected.source === "hdesign" ? "add" : "upstream add"
  const installCommand = `node scripts/hdesign-ui.mjs ${addCommand} ${selected.name} --cwd ../my-app`
  const registryItem = getRegistryItem(selected.name)
  const importPath = getImportPath(selected, registryItem)
  const anatomy = getComponentAnatomy(selected.name, importName, docConfig)
  const dependencies = [...(registryItem?.dependencies ?? []), ...(registryItem?.registryDependencies ?? [])]
  const sourceUsage = source === "React Aria"
    ? `// React Aria 适配尚未加入 HDesign 注册表\n// 当前组件请使用 HDesign 源码实现。\n${usage}`
    : source === "Radix UI"
      ? `// HDesign 使用 Radix primitive 提供焦点与键盘语义\n${usage}`
      : usage
  const events = docConfig.events ?? docConfig.api.filter((row) => row.name.startsWith("on")).map((row) => row.name)
  const isControlled = docConfig.controlled ?? docConfig.api.some((row) => ["value", "checked", "open", "selected", "pressed"].includes(row.name))
  const selectedIndex = componentOrder.indexOf(selected.name)
  const previousName = selectedIndex > 0 ? componentOrder[selectedIndex - 1] : undefined
  const nextName = selectedIndex >= 0 && selectedIndex < componentOrder.length - 1 ? componentOrder[selectedIndex + 1] : undefined
  const copy = (value: string) => copyText(value)

  return (
    <main className="hd-docs-page hd-docs-article hd-component-doc">
      <article className="hd-doc-article">
        <div className="hd-doc-title-row">
          <div>
            <h1>{selected.title}</h1>
            <p className="hd-lead">{selected.description}</p>
          </div>
          <div className="hd-doc-actions">
            <CopyPageMenu title={selected.title} />
            <Button variant="outline" size="icon" aria-label="上一个组件" disabled={!previousName} onClick={() => previousName && navigate(`/docs/components/base/${previousName}`)}><HDesignIcon name="chevron-left" size={16} /></Button>
            <Button variant="outline" size="icon" aria-label="下一个组件" disabled={!nextName} onClick={() => nextName && navigate(`/docs/components/base/${nextName}`)}><HDesignIcon name="chevron-right" size={16} /></Button>
          </div>
        </div>

        <SourceTabs source={source} onChange={setSource} selected={selected} registryItem={registryItem} />

        <section className="hd-component-doc-preview" aria-label={`${selected.title} 主预览`}>
          <div className="hd-component-doc-canvas"><Example name={selected.name} /></div>
          <div className={`hd-component-doc-code${showCode ? " is-expanded" : ""}`}>
            <pre><code>{sourceUsage}</code></pre>
            <Button size="sm" variant="outline" onClick={() => setShowCode((value) => !value)}>{showCode ? "隐藏代码" : "查看代码"}</Button>
          </div>
        </section>

        <section id="installation" className="hd-doc-section">
          <h2>安装</h2>
          <div className="hd-install-method-tabs" role="tablist" aria-label="安装方式">
            {["命令", "手动"].map((item) => <button role="tab" aria-selected={installMode === item} key={item} className={installMode === item ? "is-active" : ""} onClick={() => setInstallMode(item)}>{item}</button>)}
          </div>
          {installMode === "命令" ? (
            <><p>从 HDesign 仓库运行，将目标目录替换为你的项目。</p><InstallCommand key={selected.name} command={installCommand} label="复制安装命令" /></>
          ) : (
            <div className="hd-code-panel"><button onClick={() => copy(usage)} aria-label="复制手动安装"><HDesignIcon name="copy" size={15} /></button><pre><code>{usage}</code></pre></div>
          )}
        </section>

        <section id="usage" className="hd-doc-section">
          <h2>用法</h2>
          <div className="hd-doc-code-snippet"><button onClick={() => copy(usage)} aria-label="复制用法"><HDesignIcon name="copy" size={15} /></button><pre><code>{usage}</code></pre></div>
        </section>

        <section id="examples" className="hd-doc-section">
          <h2>示例</h2>
          <p>每个示例对应一个可直接复制的组合方式；预览中的控件可以真实操作。</p>
          <div className="hd-doc-example-list">
            {examples.map((example) => {
              const exampleCode = example.code ?? `${usage}\n\n// ${example.title}`
              return (
                <article className="hd-doc-example-block" key={example.title}>
                  <div className="hd-doc-example-heading">
                    <div><h3>{example.title}</h3><p>{example.description}</p></div>
                    <span>{example.variant ?? example.state ?? "基础用法"}</span>
                  </div>
                  <div className="hd-doc-example-preview"><Example name={selected.name} variant={example.variant} state={example.state} /></div>
                  <div className="hd-doc-example-code">
                    <pre><code>{exampleCode}</code></pre>
                    <button onClick={() => copy(exampleCode)} aria-label={`复制${example.title}示例代码`}><HDesignIcon name="copy" size={15} /></button>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section id="contract" className="hd-doc-section">
          <h2>组件契约</h2>
          <p>结构、数据流和依赖与源码同步记录，方便扩展而不破坏交互语义。</p>
          <div className="hd-contract-grid">
            <div><strong>组件结构</strong><div className="hd-contract-list">{anatomy.map((part) => <span key={part}>{part}</span>)}</div></div>
            <div><strong>数据流</strong><span className="hd-contract-value">{isControlled ? "支持受控模式" : "内部状态 / 非受控"}</span><span className="hd-contract-value">{events.length ? `事件：${events.join("、")}` : "无回调事件，内容由组合子节点提供"}</span></div>
            <div><strong>依赖</strong><div className="hd-contract-list">{dependencies.length ? dependencies.map((dependency) => <code key={dependency}>{dependency}</code>) : <span>无额外运行时依赖</span>}</div></div>
          </div>
          <div className="hd-doc-coverage" aria-label="组件变体与状态覆盖">
            <div><strong>变体</strong><p>{docConfig.variants.join(" · ")}</p></div>
            <div><strong>状态</strong><p>{selected.states.join(" · ")}</p></div>
          </div>
        </section>

        <section id="interaction" className="hd-doc-section">
          <h2>交互契约</h2>
          <p className="hd-interaction-note"><HDesignIcon name="check-circle-filled" size={16} />{docConfig.interaction}</p>
        </section>

        <section id="api-reference" className="hd-doc-section">
          <h2>API 参考</h2>
          <p><code>{importName}</code> 保留 shadcn/ui 的源码归属方式，并使用 HDesign Token 覆盖视觉变量。</p>
          <div className="hd-api-table-scroll" tabIndex={0} aria-label={`${selected.title} API 属性表`}>
            <table className="hd-api-table">
              <thead><tr><th>属性</th><th>类型</th><th>默认值</th><th>说明</th></tr></thead>
              <tbody>{docConfig.api.map((row) => <tr key={row.name}><td><code>{row.name}</code></td><td><code>{row.type}</code></td><td><code>{row.defaultValue}</code></td><td>{row.description}</td></tr>)}</tbody>
            </table>
          </div>
        </section>

        <nav className="hd-doc-pagination" aria-label="组件分页">
          <button onClick={() => previousName ? navigate(`/docs/components/base/${previousName}`) : navigate("/docs/components")}><small>上一个组件</small><strong>{previousName ? componentEntries.find((item) => item.name === previousName)?.title : "全部组件"}</strong></button>
          <button disabled={!nextName} onClick={() => nextName && navigate(`/docs/components/base/${nextName}`)}><small>下一个组件</small><strong>{nextName ? componentEntries.find((item) => item.name === nextName)?.title : "没有更多组件"}</strong></button>
        </nav>
      </article>
      <aside className="hd-doc-aside">
        <div className="hd-on-this-page">
          <p>本页内容</p>
          <a href="#installation">安装</a><a href="#usage">用法</a><a href="#examples">示例</a><a href="#contract">组件契约</a><a href="#interaction">交互契约</a><a href="#api-reference">API 参考</a>
        </div>
        <section className="hd-deploy-card"><HDesignIcon name="world" size={20} /><h2>构建 HDesign 应用</h2><p>组合组件、配置主题，把可编辑源码接入你的项目。</p><Button size="sm" variant="outline" onClick={() => navigate("/create")}>开始部署</Button></section>
      </aside>
    </main>
  )
}

function Components({ navigate, initialComponent }: { navigate: (next: string) => void; initialComponent?: string }) {
  if (initialComponent && officialComponentNames.includes(initialComponent)) return <React.Suspense fallback={<main className="hd-docs-page hd-docs-article"><article className="hd-doc-article"><p>加载组件文档…</p></article></main>}><OfficialComponentDoc key={`${window.location.pathname}-${initialComponent}`} name={initialComponent} navigate={navigate} /></React.Suspense>
  const selected = componentEntries.find((item) => item.name === initialComponent)
  if (selected?.name === "button") return <ButtonComponentDoc navigate={navigate} />
  if (selected) return <ComponentDetail selected={selected} navigate={navigate} />
return <main className="hd-docs-page hd-docs-article hd-components-index"><article className="hd-doc-article"><div className="hd-doc-title-row"><div><h1>组件</h1><p className="hd-lead">这里汇总了组件库当前提供的全部组件。我们会在保持源码兼容的前提下持续补充。</p></div><div className="hd-doc-actions"><CopyPageMenu title="组件" /><Button variant="outline" size="icon" aria-label="下一页" onClick={() => navigate("/docs/components/base/accordion")}><HDesignIcon name="chevron-right" size={16} /></Button></div></div><section id="new-components" className="hd-doc-section hd-components-list-section"><h2>新增组件</h2><div className="hd-components-new-grid">{newUpstreamComponents.map((item) => <a key={item.name} href={`/docs/components/base/${item.name}`} onClick={(event) => { event.preventDefault(); navigate(`/docs/components/base/${item.name}`) }}><span>{item.title}</span><small>官方源码 · 已接入</small><HDesignIcon name="arrow-right" size={14} /></a>)}</div></section><section id="all-components" className="hd-doc-section hd-components-list-section"><h2>全部组件</h2><div className="hd-components-text-grid">{upstreamComponentOrder.map((name) => { const item = componentEntries.find((entry) => entry.name === name); if (!item) { const pending = pendingUpstreamComponents.find((entry) => entry.name === name); return pending ? <a key={name} href={`https://ui.shadcn.com/docs/components/base/${name}`} target="_blank" rel="noreferrer" title="上游新增组件，HDesign 尚未同步源码">{pending.title}<i className="hd-upstream-pending-dot" /></a> : null; } return <a key={item.name} href={`/docs/components/base/${item.name}`} onClick={(event) => { event.preventDefault(); navigate(`/docs/components/base/${item.name}`) }}>{item.title}</a> })}</div></section><section id="hdesign-extensions" className="hd-doc-section hd-components-list-section"><h2>HDesign 扩展</h2><div className="hd-components-text-grid">{hdesignExtensionOrder.map((name) => { const item = componentEntries.find((entry) => entry.name === name); return item ? <a key={name} href={`/docs/components/base/${name}`} onClick={(event) => { event.preventDefault(); navigate(`/docs/components/base/${name}`) }}>{item.title}</a> : null })}</div></section><div className="hd-components-directory-note">没有找到需要的组件？可以前往<a href="/directory" onClick={(event) => { event.preventDefault(); navigate("/directory") }}>注册表目录</a>查看社区扩展。</div><nav className="hd-doc-pagination" aria-label="组件分页"><button onClick={() => navigate("/docs/installation")}><small>上一页</small><strong>安装</strong></button><button onClick={() => navigate("/docs/components/base/accordion")}><small>下一页</small><strong>手风琴</strong></button></nav></article><aside className="hd-doc-aside"><div className="hd-on-this-page"><p>本页内容</p><a href="#new-components">新增组件</a><a href="#all-components">全部组件</a><a href="#hdesign-extensions">HDesign 扩展</a></div><section className="hd-deploy-card"><HDesignIcon name="world" size={20} /><h2>构建 HDesign 应用</h2><p>组合组件、配置主题，把可编辑源码接入你的项目。</p><Button size="sm" variant="outline" onClick={() => navigate("/create")}>创建项目</Button></section></aside></main>
}

function DirectoryShowcase({ navigate }: { navigate: (next: string) => void }) {
  const entries = [
    { name: "HDesign 源码注册表", description: "实际收录的基础组件、区块与模板，按需复制源码到你的项目。", tag: "HDesign", count: `${hdesignRegistry.items.length} 个源码条目`, path: "/docs/registry" },
    { name: "shadcn/ui 上游源码", description: "固定版本的官方核心组件源码，保留许可证与依赖，支持 CLI 安装。", tag: "上游", count: `${upstreamRegistry.items.length} 个核心组件`, path: "/docs/installation" },
    { name: "页面区块", description: "仪表盘、侧边栏、登录与注册页面，附源码、响应式预览与接入方式。", tag: "区块", count: `${blockCatalog.length} 个页面区块`, path: "/blocks" },
  ]
  return <div className="hd-directory-list">{entries.map((entry) => <article key={entry.name}><div className="hd-directory-mark"><HDesignIcon name="copy" size={18} /></div><div><div className="hd-directory-title"><h2>{entry.name}</h2><Badge tone="neutral">{entry.tag}</Badge></div><p>{entry.description}</p><small>{entry.count}</small></div><Button variant="ghost" size="icon" aria-label={`查看${entry.name}`} onClick={() => navigate(entry.path)}><HDesignIcon name="arrow-right" size={16} /></Button></article>)}</div>
}

function ButtonComponentDoc({ navigate }: { navigate: (next: string) => void }) {
  const [source, setSource] = React.useState<SourceId>("HDesign")
  const [installMode, setInstallMode] = React.useState("命令")
  const [installTab, setInstallTab] = React.useState<"pnpm" | "npm" | "yarn" | "bun">("pnpm")
  const [showCode, setShowCode] = React.useState(false)
  const commands = { pnpm: "pnpm dlx hdesign-medical-ui add button", npm: "npx hdesign-medical-ui add button", yarn: "yarn dlx hdesign-medical-ui add button", bun: "bunx hdesign-medical-ui add button" }
  const usage = `import { Button } from "@/components/button"\n\nexport function ButtonExample() {\n  return <Button>按钮</Button>\n}`
  const buttonEntry = componentEntries.find((entry) => entry.name === "button") ?? { name: "button", title: "按钮", description: "", group: "操作", states: [], source: "hdesign" as const }
  const buttonRegistryItem = getRegistryItem("button")
  const buttonImportPath = getImportPath(buttonEntry, buttonRegistryItem)
  const sourceUsage = source === "React Aria" ? `// React Aria 适配尚未加入 HDesign 注册表\n// 当前组件请使用 HDesign 源码实现。\n${usage}` : source === "Radix UI" ? `// HDesign 使用 Radix Slot 保留可组合语义\n${usage}` : usage
  const copy = (value: string) => copyText(value)
  const variants: Array<{ label: string; node: React.ReactNode }> = [
    { label: "默认", node: <Button>按钮</Button> }, { label: "描边", node: <Button variant="outline">描边</Button> }, { label: "次要", node: <Button variant="secondary">次要</Button> }, { label: "幽灵", node: <Button variant="ghost">幽灵</Button> }, { label: "危险", node: <Button variant="danger">删除</Button> }, { label: "链接", node: <Button variant="link">链接</Button> }, { label: "图标", node: <Button size="icon" aria-label="添加"><HDesignIcon name="add" size={16} /></Button> }, { label: "带图标", node: <Button><HDesignIcon name="add" size={15} />新增</Button> }, { label: "圆润", node: <Button className="hd-button-rounded">开始使用</Button> }, { label: "加载中", node: <Button loading>生成中</Button> }, { label: "按钮组", node: <div className="hd-button-group"><Button size="sm">左</Button><Button size="sm" variant="outline">右</Button></div> },
  ]
  const variantCode: Record<string, string> = {
    "默认": "<Button>按钮</Button>",
    "描边": '<Button variant="outline">描边</Button>',
    "次要": '<Button variant="secondary">次要</Button>',
    "幽灵": '<Button variant="ghost">幽灵</Button>',
    "危险": '<Button variant="danger">删除</Button>',
    "链接": '<Button variant="link">链接</Button>',
    "图标": '<Button size="icon" aria-label="添加"><HDesignIcon name="add" size={16} /></Button>',
    "带图标": '<Button><HDesignIcon name="add" size={15} />新增</Button>',
    "圆润": '<Button className="hd-button-rounded">开始使用</Button>',
    "加载中": "<Button loading>生成中</Button>",
    "按钮组": '<div className="hd-button-group"><Button size="sm">左</Button><Button size="sm" variant="outline">右</Button></div>',
  }
  return <main className="hd-docs-page hd-docs-article hd-component-doc hd-button-component-doc"><article className="hd-doc-article"><div className="hd-doc-title-row"><div><h1>按钮</h1><p className="hd-lead">显示一个按钮或表现得像按钮的组件。</p></div><div className="hd-doc-actions"><CopyPageMenu title="按钮" /><Button variant="outline" size="icon" aria-label="上一个组件" onClick={() => navigate("/docs/components/base/bubble")}><HDesignIcon name="chevron-left" size={16} /></Button><Button variant="outline" size="icon" aria-label="下一个组件" onClick={() => navigate("/docs/components/base/button-group")}><HDesignIcon name="chevron-right" size={16} /></Button></div></div><SourceTabs source={source} onChange={setSource} selected={buttonEntry} registryItem={buttonRegistryItem} /><section className="hd-component-doc-preview hd-button-preview-card" aria-label="按钮 主预览"><div className="hd-component-doc-canvas hd-button-preview-canvas"><div className="hd-button-preview-actions"><Button>按钮</Button><Button variant="outline">提交</Button></div></div><div className={`hd-component-doc-code${showCode ? " is-expanded" : ""}`}><pre><code>{sourceUsage}</code></pre><Button size="sm" variant="outline" onClick={() => setShowCode((value) => !value)}>{showCode ? "隐藏代码" : "查看代码"}</Button></div></section><section id="installation" className="hd-doc-section"><h2>安装</h2><div className="hd-install-method-tabs">{["命令", "手动"].map((item) => <button key={item} className={installMode === item ? "is-active" : ""} onClick={() => setInstallMode(item)}>{item}</button>)}</div>{installMode === "命令" ? <InstallCommand command={commands.npm} label="复制安装命令" /> : <div className="hd-code-panel"><button onClick={() => copy(usage)} aria-label="复制手动安装"><HDesignIcon name="copy" size={15} /></button><pre><code>import &#123; Button &#125; from "@/components/ui/button"</code></pre></div>}</section><section id="usage" className="hd-doc-section"><h2>用法</h2><div className="hd-code-panel"><button onClick={() => copy(usage)} aria-label="复制用法"><HDesignIcon name="copy" size={15} /></button><pre><code>{usage}</code></pre></div><div className="hd-code-panel"><button onClick={() => copy("<Button variant=\"outline\">Button</Button>")} aria-label="复制变体"><HDesignIcon name="copy" size={15} /></button><pre><code>{`<Button variant="outline">Button</Button>`}</code></pre></div></section><section id="cursor" className="hd-doc-section"><h2>指针</h2><p>按钮默认包含禁用语义和可见焦点样式。需要手型指针时，可在项目 CSS 中补充对应规则。</p><div className="hd-doc-note"><HDesignIcon name="info-circle-filled" size={16} /><code>button:not(:disabled) &#123; cursor: pointer; &#125;</code></div></section><section id="size" className="hd-doc-section"><h2>尺寸</h2><p>使用 <code>size</code> 属性调整按钮尺寸。</p><div className="hd-button-size-row"><Button size="sm">小号</Button><Button size="md">默认</Button><Button size="lg">大号</Button><Button size="icon" aria-label="添加"><HDesignIcon name="add" size={16} /></Button></div></section><div className="hd-button-variant-grid">{variants.map((item) => <section className="hd-button-variant" key={item.label}><h3>{item.label}</h3><div className="hd-button-variant-canvas">{item.node}</div><div className="hd-button-variant-code"><code>{variantCode[item.label]}</code><button onClick={() => copy(variantCode[item.label])} aria-label={`复制${item.label}代码`}><HDesignIcon name="copy" size={14} /></button></div></section>)}</div><section id="api-reference" className="hd-doc-section"><h2>API 参考</h2><table className="hd-api-table"><thead><tr><th>属性</th><th>类型</th><th>默认值</th></tr></thead><tbody><tr><td><code>variant</code></td><td><code>primary | secondary | outline | ghost | danger | link</code></td><td><code>primary</code></td></tr><tr><td><code>size</code></td><td><code>sm | md | lg | icon</code></td><td><code>md</code></td></tr><tr><td><code>loading</code></td><td><code>boolean</code></td><td><code>false</code></td></tr><tr><td><code>disabled</code></td><td><code>boolean</code></td><td><code>false</code></td></tr></tbody></table></section><nav className="hd-doc-pagination" aria-label="组件分页"><button onClick={() => navigate("/docs/components/base/bubble")}><small>上一页</small><strong>气泡</strong></button><button onClick={() => navigate("/docs/components/base/button-group")}><small>下一页</small><strong>按钮组</strong></button></nav></article><aside className="hd-doc-aside"><div className="hd-on-this-page"><p>本页内容</p><a href="#installation">安装</a><a href="#usage">用法</a><a href="#cursor">指针</a><a href="#size">尺寸</a><a href="#api-reference">API 参考</a></div><section className="hd-deploy-card"><HDesignIcon name="world" size={20} /><h2>构建 HDesign 应用</h2><p>组合组件、配置主题，把可编辑源码接入你的项目。</p><Button size="sm" variant="outline" onClick={() => navigate("/create")}>创建项目</Button></section></aside></main>
}

function CreateShowcase() {
  const [initialConfig] = React.useState(() => parseCreateQuery(window.location.search))
  const [project, setProject] = React.useState(initialConfig.project ?? normalizeProjectOptions())
  const [radius, setRadius] = React.useState(initialConfig.options.radius)
  const [openControl, setOpenControl] = React.useState<string | null>(null)
  const [preset, setPreset] = React.useState(initialConfig.options.preset)
  const [presetDialogOpen, setPresetDialogOpen] = React.useState(false)
  const [presetInput, setPresetInput] = React.useState("")
  const [presetError, setPresetError] = React.useState("")
  const [panelOpen, setPanelOpen] = React.useState(() => window.innerWidth > 640)
  const [toast, setToast] = React.useState("")
  const [locked, setLocked] = React.useState<Record<string, boolean>>(initialConfig.locks)
  const [canvasMode, setCanvasMode] = React.useState<"01" | "02">("01")
  const [controlValues, setControlValues] = React.useState<Record<string, string>>({ ...initialConfig.options, icon: "Tabler" })
  const currentOptions = { preset, library: controlValues.library, style: controlValues.style, base: controlValues.base, theme: controlValues.theme, chart: controlValues.chart, heading: controlValues.heading, font: controlValues.font, radius, menu: controlValues.menu, accent: controlValues.accent }
  const installCommand = buildCreateCommand(currentOptions)
  const currentQuery = serializeCreateState({ options: currentOptions, locks: locked, project })
  const lastQuery = React.useRef(currentQuery)
  React.useEffect(() => {
    if (lastQuery.current === currentQuery) return
    lastQuery.current = currentQuery
    window.history.pushState({}, "", siteUrl(`/create?${currentQuery}`))
  }, [currentQuery])
  React.useEffect(() => {
    const restore = () => {
      const state = parseCreateQuery(window.location.search)
      lastQuery.current = serializeCreateState(state)
      setPreset(state.options.preset); setRadius(state.options.radius)
      setProject(state.project ?? normalizeProjectOptions())
      setControlValues({ ...state.options, icon: "Tabler" }); setLocked(state.locks)
      setOpenControl(null)
    }
    window.addEventListener("popstate", restore)
    return () => window.removeEventListener("popstate", restore)
  }, [])
  React.useEffect(() => {
    activeCreateInstallCommand = installCommand
    return () => { activeCreateInstallCommand = null }
  }, [installCommand])
  React.useEffect(() => {
    // Prevent browser-restored nested scroll from hiding the first sample row.
    document.querySelector<HTMLElement>(".hd-create-canvas-shell")?.scrollTo({ top: 0, left: 0, behavior: "auto" })
  }, [])
  const controlOptions: Record<string, string[]> = { ...Object.fromEntries(Object.entries(createOptionValues).map(([key, values]) => [key, Object.keys(values)])), icon: ["Tabler"] }
  const controlLabels: Record<string, string> = { library: "组件库", style: "样式", base: "基础色", theme: "主题", chart: "图表色", heading: "标题", font: "字体", icon: "图标库", radius: "圆角", menu: "菜单", accent: "菜单强调" }
  function updateControl(id: string, value: string) {
    const next = normalizeCreateOptions({ ...currentOptions, [id]: value })
    setControlValues({ ...next, icon: "Tabler" }); setRadius(next.radius); setOpenControl(null)
    if (id === "radius") setRadius(value)
    document.querySelector<HTMLElement>(`[data-create-control="${id}"] .hd-create-control`)?.focus()
  }
  function showToast(message: string) { setToast(message); window.setTimeout(() => setToast(""), 1800) }
  function applyPresetState(state: CreateState) {
    setProject(state.project ?? normalizeProjectOptions())
    setPreset(state.options.preset)
    setRadius(state.options.radius)
    setControlValues({ ...state.options, icon: "Tabler" })
    setLocked(state.locks)
    setOpenControl(null)
    showToast(`已应用预设 ${state.options.preset}`)
  }
  function openPreset(event: React.FormEvent) {
    event.preventDefault()
    try { applyPresetState(readPresetInput(presetInput)); setPresetDialogOpen(false); setPresetError("") }
    catch (error) { setPresetError(error instanceof Error ? error.message : "无法读取预设") }
  }
  function applyRandomPreset() {
    const next = randomizeCreateOptions(currentOptions, locked)
    setControlValues({ ...next, icon: "Tabler" }); setRadius(next.radius); setOpenControl(null)
    showToast("已随机更新未锁定的选项")
  }
  React.useEffect(() => {
    const changeProject = (event: Event) => setProject(normalizeProjectOptions((event as CustomEvent).detail))
    const changeLibrary = (event: Event) => { const value = (event as CustomEvent).detail; if (Object.hasOwn(createOptionValues.library, value)) setControlValues(current => ({ ...current, library: value })) }
    window.addEventListener("hdesign:create-project-options", changeProject)
    window.addEventListener("hdesign:create-library", changeLibrary)
    return () => { window.removeEventListener("hdesign:create-project-options", changeProject); window.removeEventListener("hdesign:create-library", changeLibrary) }
  }, [])
  React.useEffect(() => {
    const onToast = (event: Event) => showToast(String((event as CustomEvent<string>).detail ?? "操作完成"))
    window.addEventListener("hdesign:toast", onToast)
    return () => window.removeEventListener("hdesign:toast", onToast)
  }, [])
  React.useEffect(() => {
    if (!openControl) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        setOpenControl(null)
      }
      if (event.key === "Tab") setOpenControl(null)
    }
    const onPointerDown = (event: PointerEvent) => {
      if (!(event.target as Element).closest(".hd-create-control-wrap")) setOpenControl(null)
    }
    window.addEventListener("keydown", onKeyDown)
    window.addEventListener("pointerdown", onPointerDown)
    return () => { window.removeEventListener("keydown", onKeyDown); window.removeEventListener("pointerdown", onPointerDown) }
  }, [openControl])
  React.useEffect(() => {
    if (!openControl) return
    window.requestAnimationFrame(() => document.querySelector<HTMLElement>(`#hd-create-menu-${openControl} [role="menuitemradio"][aria-checked="true"]`)?.focus())
  }, [openControl])
  function renderControl(id: string) {
    return id === "style" ? <React.Fragment key={id}>{renderSingleControl("library")}{renderSingleControl(id)}</React.Fragment> : renderSingleControl(id)
  }
  function renderSingleControl(id: string) {
    const value = id === "radius" ? radius : controlValues[id]
    const menuId = `hd-create-menu-${id}`
    const options = id === "accent" && controlValues.menu.includes("半透明") ? ["柔和"] : controlOptions[id] ?? []
    const moveOption = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
      if (event.key === "Home" || event.key === "End") {
        event.preventDefault()
        document.querySelector<HTMLElement>(`#${menuId} [role="menuitemradio"]:${event.key === "Home" ? "first" : "last"}-child`)?.focus()
      }
      if (event.key === "ArrowDown" || event.key === "ArrowRight" || event.key === "ArrowUp" || event.key === "ArrowLeft") {
        event.preventDefault()
        const direction = event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : -1
        const nextIndex = (index + direction + options.length) % options.length
        document.querySelector<HTMLElement>(`#${menuId} [role="menuitemradio"]:nth-child(${nextIndex + 1})`)?.focus()
      }
      if (event.key === "Escape") {
        event.preventDefault()
        setOpenControl(null)
        document.querySelector<HTMLElement>(`[data-create-control="${id}"] .hd-create-control`)?.focus()
      }
    }
    return <div className="hd-create-control-wrap" data-create-control={id} key={id}><button type="button" className={`hd-create-control${openControl === id ? " is-open" : ""}`} aria-haspopup="menu" aria-expanded={openControl === id} aria-controls={openControl === id ? menuId : undefined} onClick={() => setOpenControl(openControl === id ? null : id)}><span><small>{controlLabels[id]}</small><strong>{value}</strong></span>{id === "heading" || id === "font" ? <b className="hd-create-aa">Aa</b> : id === "icon" ? <HDesignIcon name="activity" size={17} /> : <i className={`hd-create-swatch hd-create-swatch-${id}`} />}</button><button type="button" className={`hd-create-lock${locked[id] ? " is-locked" : ""}`} aria-label={`${locked[id] ? "解锁" : "锁定"}${controlLabels[id]}`} aria-pressed={locked[id] || undefined} onClick={() => { setLocked((current) => ({ ...current, [id]: !current[id] })); setOpenControl(null) }}><HDesignIcon name={locked[id] ? "lock-on" : "lock-open"} size={14} /></button>{openControl === id ? <div id={menuId} className="hd-create-popover" role="menu" aria-label={`${controlLabels[id]}选项`}>{options.map((option, index) => <button type="button" role="menuitemradio" aria-checked={option === value} tabIndex={option === value ? 0 : -1} key={option} className={option === value ? "is-selected" : ""} onKeyDown={(event) => moveOption(event, index)} onClick={() => updateControl(id, option)}>{option}{option === value ? <HDesignIcon name="check" size={14} /> : null}</button>)}</div> : null}</div>
  }
  const previewVariables = createVariables(createConfig(currentOptions))
  const cardStyle = { "--create-radius": previewVariables.radius, "--create-brand": previewVariables.primary, "--create-brand-foreground": previewVariables["primary-foreground"], "--create-chart": previewVariables["chart-2"], "--create-canvas-bg": previewVariables.canvas, "--create-font": previewVariables["font-sans"], "--create-heading-font": previewVariables["font-heading"], "--create-menu-control": controlValues.menu.startsWith("反色") ? "#262626" : "#fafafa", "--create-menu-accent": previewVariables.accent } as React.CSSProperties
return <div className="hd-create-workbench" style={cardStyle}><aside className={`hd-create-panel${panelOpen ? "" : " is-collapsed"}`}><button type="button" className="hd-create-menu-button" aria-expanded={panelOpen} aria-controls="hd-create-controls hd-create-presets" onClick={() => { setPanelOpen((open) => !open); setOpenControl(null) }}><span>菜单</span><HDesignIcon name="menu" size={18} /></button><div id="hd-create-controls" className="hd-create-panel-scroll" hidden={!panelOpen}><div className="hd-create-control-list">{["style", "base", "theme", "chart"].map(renderControl)}</div><div className="hd-create-separator" />{["heading", "font"].map(renderControl)}<div className="hd-create-separator" />{["icon", "radius"].map(renderControl)}<div className="hd-create-separator" />{["menu", "accent"].map(renderControl)}</div><div id="hd-create-presets" className="hd-create-preset" hidden={!panelOpen}><button type="button" className="hd-create-preset-button" onClick={() => copyText(`${window.location.origin}${siteUrl(`/create?${currentQuery}`)}`, "预设分享链接已复制")}>--preset {preset}</button><button type="button" className="hd-create-secondary-button" onClick={() => { setPresetInput(""); setPresetError(""); setPresetDialogOpen(true) }}>打开预设</button><button type="button" className="hd-create-secondary-button" onClick={applyRandomPreset}><HDesignIcon name="refresh" size={14} />随机</button><Button className="hd-create-get-code" onClick={() => copyText(installCommand, "当前配置命令已复制")}>获取代码</Button></div></aside><section className="hd-create-canvas-shell hd-create-official-shell"><CreateOfficialPreview query={currentQuery} mode={canvasMode} /><div className="hd-create-canvas-mode"><button type="button" aria-pressed={canvasMode === "01"} className={canvasMode === "01" ? "is-active" : ""} onClick={() => setCanvasMode("01")}>01</button><button type="button" aria-pressed={canvasMode === "02"} className={canvasMode === "02" ? "is-active" : ""} onClick={() => setCanvasMode("02")}>02</button></div></section><Dialog open={presetDialogOpen} onOpenChange={setPresetDialogOpen}><DialogContent><DialogHeader><DialogTitle>打开预设</DialogTitle><DialogDescription>输入 HDesign 预设名称 b0、b1、b2，或之前复制的分享链接。</DialogDescription></DialogHeader><form onSubmit={openPreset}><label className="hd-create-dialog-field" htmlFor="hd-preset-input">预设名称或链接<Input id="hd-preset-input" value={presetInput} onChange={(event) => { setPresetInput(event.target.value); setPresetError("") }} placeholder="b0 或 https://…/create?preset=…" aria-invalid={!!presetError} aria-describedby={presetError ? "hd-preset-error" : undefined} required /></label>{presetError ? <p id="hd-preset-error" role="alert" className="hd-create-preset-error">{presetError}</p> : null}<DialogFooter><Button variant="outline" type="button" onClick={() => setPresetDialogOpen(false)}>取消</Button><Button type="submit">应用预设</Button></DialogFooter></form></DialogContent></Dialog>{toast ? <div className="hd-create-toast" role="status">{toast}</div> : null}</div>
}

function SecondaryPageLegacy({ page, navigate }: { page: Exclude<Page, "home" | "docs" | "components">; navigate: (next: string) => void }) {
  const configs: Record<string, { eyebrow: string; title: string; description: string }> = {
    blocks: { eyebrow: "区块", title: "构建区块", description: "面向仪表盘、表单、导航和产品页面的组合模式。" },
    charts: { eyebrow: "图表", title: "数据图表", description: "使用同一套可访问基础组件和变量契约构建的数据可视化示例。" },
    directory: { eyebrow: "目录", title: "社区目录", description: "发现围绕 HDesign 契约构建的源码注册表与扩展。" },
    typeset: { eyebrow: "字样", title: "字体与字样", description: "查看完整的 HDesign 字体层级与 Figma 变量映射。" },
    create: { eyebrow: "创建", title: "创建你的样式", description: "从 HDesign 语义化变量契约开始创建组件主题。" },
    medical: { eyebrow: "医疗实验室", title: "医疗模式，下一步", description: "在基础组件稳定后，逐步加入受控的医疗工作流。" },
  }
  const config = configs[page]
  return <main className="hd-secondary-page"><p className="hd-eyebrow">{config.eyebrow}</p><h1>{config.title}</h1><p className="hd-lead">{config.description}</p>{page === "typeset" ? <div className="hd-typeset"><div><span>Display / 48</span><strong>HDesign</strong></div><div><span>Heading / 24</span><h2>Composable interfaces</h2></div><div><span>Body / 14</span><p>Figma variables map to semantic CSS tokens for consistent text, control, and content hierarchy.</p></div><div><span>Small / 12</span><small>Secondary metadata and helper text</small></div></div> : page === "medical" ? <div className="hd-medical-notice"><HDesignIcon name="stethoscope" size={24} /><div><h2>Foundation first</h2><p>Clinical components will be added here using neutral placeholder data, audited states, and the same source-owned distribution model.</p></div><Button variant="outline" onClick={() => navigate("/docs/components")}>Review primitives</Button></div> : <div className="hd-secondary-grid">{Array.from({ length: page === "charts" ? 6 : 8 }).map((_, index) => <article key={index}><div className="hd-secondary-art"><HDesignIcon name={page === "charts" ? "activity" : page === "blocks" ? "dashboard" : page === "create" ? "settings" : "copy"} size={22} /></div><h2>{page === "charts" ? `Chart ${index + 1}` : page === "blocks" ? `Block ${index + 1}` : `Extension ${index + 1}`}</h2><p>Source-owned example ready to customize.</p><Button variant="ghost" size="sm" onClick={() => navigate("/docs/components")}>Explore <HDesignIcon name="arrow-right" size={14} /></Button></article>)}</div>}</main>
}

function SecondaryPage({ page, navigate, theme, onToggleTheme }: { page: Exclude<Page, "home" | "docs" | "components">; navigate: (next: string) => void; theme: Theme; onToggleTheme: () => void }) {
  if (page === "blocks") return <BlocksGallery navigate={navigate} />
  if (page === "charts") return <React.Suspense fallback={<main className="hd-secondary-page" role="status">正在加载图表…</main>}><ChartGallery navigate={navigate} theme={theme} /></React.Suspense>
  if (page === "typeset") return <React.Suspense fallback={<main className="hd-secondary-page" role="status">正在加载字样…</main>}><TypesetWorkbench theme={theme} onToggleTheme={onToggleTheme} /></React.Suspense>
  const configs: Record<string, { eyebrow: string; title: string; description: string }> = {
    blocks: { eyebrow: "区块", title: "构建区块", description: "面向仪表盘、表单、导航和产品页面的组合模式。" },
    charts: { eyebrow: "图表", title: "数据图表", description: "使用同一套可访问基础组件和变量契约构建的数据可视化示例。" },
    directory: { eyebrow: "目录", title: "源码目录", description: "查看实际收录的 HDesign 注册表、上游源码和可安装区块。" },
    create: { eyebrow: "创建", title: "创建你的样式", description: "从 HDesign 语义化变量契约开始创建组件主题。" },
    medical: { eyebrow: "医疗实验室", title: "医疗模式，下一步", description: "在基础组件稳定后，逐步加入受控的医疗工作流。" },
  }
  const config = configs[page]
  let content: React.ReactNode
  if (page === "directory") content = <DirectoryShowcase navigate={navigate} />
  else if (page === "create") content = <CreateShowcase />
  else content = <div className="hd-medical-notice"><HDesignIcon name="stethoscope" size={24} /><div><h2>先稳定基础</h2><p>医疗组件将在这里逐步加入，使用中性占位数据、完整状态和同一套源码分发模式。</p></div><Button variant="outline" onClick={() => navigate("/docs/components")}>查看基础组件</Button></div>
  return <main className={`hd-secondary-page${page === "create" ? " hd-create-page" : ""}`}><p className="hd-eyebrow">{config.eyebrow}</p><h1>{config.title}</h1><p className="hd-lead">{config.description}</p>{content}</main>
}

export default function App() {
  const [route, setRoute] = React.useState(() => routeFromPath(window.location.pathname))
  const [theme, setTheme] = React.useState<Theme>(() => (window.localStorage.getItem("hdesign-theme") as Theme) || "light")
  const [searchOpen, setSearchOpen] = React.useState(false)
  function navigate(next: string) {
    const parsed = routeFromPath(next)
    window.history.pushState({}, "", siteUrl(next))
    setRoute(parsed)
    if (window.location.hash !== "#charts") window.scrollTo({ top: 0, behavior: "smooth" })
  }
  function toggleTheme() { setTheme((current) => { const next = current === "light" ? "dark" : "light"; window.localStorage.setItem("hdesign-theme", next); return next }) }
  React.useEffect(() => { const onPopState = () => setRoute(routeFromPath(window.location.pathname)); window.addEventListener("popstate", onPopState); return () => window.removeEventListener("popstate", onPopState) }, [])
  React.useEffect(() => { document.documentElement.dataset.theme = theme }, [theme])
  React.useEffect(() => { const onKeyDown = (event: KeyboardEvent) => { if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); setSearchOpen(true) } }; window.addEventListener("keydown", onKeyDown); return () => window.removeEventListener("keydown", onKeyDown) }, [])
  return <><Shell page={route.page} navigate={navigate} theme={theme} onToggleTheme={toggleTheme} onOpenSearch={() => setSearchOpen(true)}>{route.page === "home" ? <HomeLanding navigate={navigate} /> : route.page === "docs" ? (route.docPath ? <DocsTopic path={route.docPath} navigate={navigate} /> : <DocsExact navigate={navigate} />) : route.page === "components" ? <Components navigate={navigate} initialComponent={route.component} /> : <SecondaryPage page={route.page} navigate={navigate} theme={theme} onToggleTheme={toggleTheme} />}</Shell><CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} navigate={navigate} /></>
}

