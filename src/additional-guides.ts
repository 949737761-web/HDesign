import type { GuideTopic } from "./registry-guides"

const cli = "node scripts/hdesign-ui.mjs"
const forms = [
  { id: "react-hook-form", title: "React Hook Form", example: "form-rhf-demo", packages: "react-hook-form @hookform/resolvers zod", state: "useForm 管理默认值；Controller 把字段状态连接到控件。通过 zodResolver 校验后，再交给 handleSubmit 回调。", contract: "使用 fieldState.invalid 作为 aria-invalid；用 fieldState.error.message 显示问题。调用 reset 恢复默认值。" },
  { id: "tanstack-form", title: "TanStack Form", example: "form-tanstack-demo", packages: "@tanstack/react-form zod", state: "用 useForm 声明 defaultValues 和 validators.onSubmit。form.Field 将 handleChange、handleBlur 与当前值连接到控件。", contract: "用字段是否触碰和有效性控制错误显示。Zod 问题列表传给 FieldError，form.reset 恢复默认值。" },
  { id: "formisch", title: "Formisch", example: "form-formisch-demo", packages: "@formisch/react valibot", state: "用 useForm 连接 Valibot schema 与 initialInput。Form 控制提交；FormischField 通过类型化 path 连接组件。", contract: "按 field.errors 设置 aria-invalid，将字符串错误转换为带 message 的对象。reset(form) 恢复初始值。" },
]

export const additionalGuides: Record<string, GuideTopic> = {
  "/docs": {
    eyebrow: "文档", title: "介绍",
    description: "HDesign 是基于 shadcn/ui 源码分发模式的前端组件系统。",
    sections: [
      { title: "开放源码", body: "组件源码随项目交付。你可以查看、修改并提交这些文件，同时保留上游 MIT 许可。更新时先对照差异，避免覆盖业务修改。" },
      { title: "组合", body: "在单个项目中选择 Base UI、React Aria 或 Radix。用同一套原语组合按钮、弹层、表单与布局，不混用三套实现的属性。", link: { label: "浏览组件与交互示例", href: "/docs/components/" } },
      { title: "分发", body: "本地 CLI 使用注册表复制所需文件和依赖。开发者可从项目中直接导入并维护组件，无需等待公共 npm 发布。", link: { label: "安装 HDesign", href: "/docs/installation/" } },
      { title: "默认样式", body: "默认使用 Noto Sans SC、Tabler 图标与 HDesign 主色 #1c8da0。通过 Create 预览语义变量、圆角和交互状态。", link: { label: "配置项目预设", href: "/create/" } },
      { title: "文档与自动化", body: "源码、示例和文档可用于代码生成与审查。交付之前，应检查消费项目的依赖、构建、键盘交互和响应式布局。" },
    ],
  },
  ...Object.fromEntries(forms.map(form => [`/docs/forms/${form.id}`, {
    eyebrow: "表单", title: form.title,
    description: "用可编辑的 Field 和 Input 源码实现受控表单、校验和错误反馈。",
    sections: [
      { title: "演示", body: "提交空表单可查看错误。标题需 5–32 个字符，描述需 20–100 个字符；填写后可验证提交与重置。结果仅显示在当前页面，不会发送到服务器。", example: form.example },
      { title: "安装", body: "第一行在 HDesign 仓库运行；第二行在消费项目根目录运行。引入生成的 hdesign-official.css，并为页面配置 style-nova。", code: `${cli} source add button card field input input-group --base base --cwd ../my-app\nnpm install ${form.packages} sonner` },
      { title: "连接和验证字段", body: form.state },
      { title: "错误、重置和提交反馈", body: form.contract + " 演示使用 Sonner，在应用根节点挂载一次 Toaster。真实提交应处理服务端校验、等待与失败状态。" },
    ],
  }])),
  "/docs/utils/scroll-fade": {
    eyebrow: "工具", title: "scroll-fade",
    description: "按滚动位置渐隐内容边缘。渐隐作用于内容本身，适配不同颜色的容器。",
    sections: [
      { title: "演示", body: "滚动列表，或聚焦列表后使用方向键。在支持 Scroll Timeline 的浏览器中，渐隐随滚动位置更新。", example: "scroll-fade-demo" },
      { title: "安装和使用", body: "HDesign 源码安装器生成的 hdesign-official.css 已导入这些 Tailwind v4 工具。将类名加在实际滚动的元素上。外框样式放在父容器。", code: '<div className="h-72 overflow-y-auto scroll-fade-y" tabIndex={0}>\n  {/* 可滚动内容 */}\n</div>' },
      { title: "方向与尺寸", body: "scroll-fade-y 为纵向，scroll-fade-x 为横向。用 t、b、l、r 指定物理边缘；用 s、e 指定可随 RTL 镜像的首尾边缘。scroll-fade-8 或 scroll-fade-[24px] 调整宽度。" },
      { title: "回退", body: "用 scroll-fade-none 关闭遮罩。旧浏览器可能使用静态渐隐；须保留滚动和聚焦能力，不把渐隐当成唯一的内容提示。" },
    ],
  },
  "/docs/utils/shimmer": {
    eyebrow: "工具", title: "shimmer",
    description: "基于文字颜色的 CSS 扫光效果，可用于生成中的短文本。",
    sections: [
      { title: "演示", body: "扫光不会改变状态文本。打开系统的减少动态效果设置时，仍保留可读的状态内容。", example: "shimmer-demo" },
      { title: "安装和使用", body: "HDesign 源码样式已提供 shimmer，无需单独复制组件。可把它加到文本，或用于 Marker 内容。", code: '<p role="status" className="shimmer text-muted-foreground">\n  正在生成回复…\n</p>' },
      { title: "控制动画", body: "使用 shimmer-duration-1500 设置毫秒数。shimmer-once 只播放一次，shimmer-reverse 反向播放，shimmer-none 关闭效果。" },
      { title: "颜色、角度和宽度", body: "shimmer-color-[色值] 覆盖高光颜色；shimmer-angle-120 调整角度，shimmer-spread-[40px] 调整宽度。默认跟随 currentColor 并适配深色主题。" },
    ],
  },
  "/docs/helpers/ai-sdk": {
    eyebrow: "@shadcn/helpers", title: "AI SDK",
    description: "用固定会话通过 useChat 测试流式 UI，无需模型、网络请求或密钥。",
    sections: [
      { title: "安装", body: "这是上游独立的模拟工具。HDesign 的消息滚动示例使用它复现消息和工具状态；不会触发实际的工具或后端调用。", code: "npm install @shadcn/helpers ai @ai-sdk/react" },
      { title: "连接本地会话", body: "createChat 描述固定对话；get(0) 表示从空历史开始；next 读取预设的下一条用户消息。", code: 'import { useChat } from "@ai-sdk/react"\nimport { createChat } from "@shadcn/helpers/ai-sdk"\n\nconst chat = createChat().user("如何搜索？").assistant("按 Ctrl + K。")\n\nexport function Demo() {\n  const { messages, sendMessage } = useChat({\n    messages: chat.get(0),\n    transport: chat.transport(),\n  })\n  const next = chat.next(messages)\n  return <button disabled={!next} onClick={() => next && void sendMessage(next)}>播放下一条</button>\n}' },
      { title: "查看真实运行的本地示例", body: "用消息滚动器预览使用相同传输层的流式 UI。固定对话可用于边缘状态回归，不应作为真实模型结果。", link: { label: "消息滚动器示例", href: "/docs/components/base/message-scroller/" } },
    ],
  },
  "/docs/helpers/tanstack-ai": {
    eyebrow: "@shadcn/helpers", title: "TanStack AI",
    description: "使用本地连接重放固定的 AG-UI 事件，核验文本、推理与工具状态。",
    sections: [
      { title: "安装", body: "选择与 @shadcn/helpers 对齐的 TanStack AI 和客户端版本。这是上游接入方式，HDesign 不托管聊天接口。", code: "npm install @shadcn/helpers @tanstack/ai @tanstack/ai-react" },
      { title: "用连接重放固定内容", body: "TanStack 版本把本地传输赋给 connection，并用 append 提交脚本中的下一条消息。不要与 AI SDK 的 transport 或 sendMessage 混用。", code: 'import { useChat } from "@tanstack/ai-react"\nimport { createChat } from "@shadcn/helpers/tanstack-ai"\n\nconst chat = createChat().user("下一步是什么？").assistant("打开组件文档。")\n\nexport function Demo() {\n  const { messages, append } = useChat({\n    initialMessages: chat.get(0),\n    connection: chat.transport(),\n  })\n  const next = chat.next(messages)\n  return <button disabled={!next} onClick={() => next && void append(next)}>播放下一条</button>\n}' },
      { title: "状态与工具确认", body: "用可重放的脚本检查加载、分段文本、工具输入、确认及结果。真实权限校验和副作用应由消费项目实现。", link: { label: "上游 TanStack AI 指南", href: "https://ui.shadcn.com/docs/helpers/tanstack-ai" } },
    ],
  },
  "/docs/legacy": {
    eyebrow: "开始使用", title: "旧版文档",
    description: "当前 HDesign 官方源码适配以 Tailwind CSS v4 为基础。",
    sections: [
      { title: "Tailwind CSS v3", body: "现有 v3 项目可以查阅上游旧版文档。不要将 HDesign 的 v4 CSS 工具直接引入 v3 构建。", link: { label: "查看旧版文档", href: "https://v3.shadcn.com/" } },
      { title: "迁移到当前版本", body: "先升级消费项目的样式构建和依赖。保留已有业务组件，再用新的目录验证所需原语及主题。" },
    ],
  },
  "/docs/changelog": {
    eyebrow: "文档", title: "更新日志",
    description: "查看 HDesign 的站点更新，以及固定上游快照的功能入口。",
    sections: [
      { title: "2026 年 12 月 · 站点基础验收", body: "加入 GitHub Pages 直达入口，补齐首页示例、注册表文档、安装手册与演示。", link: { label: "查看代码与验收记录", href: "https://github.com/949737761-web/HDesign/blob/main/docs/parity-audit.md" } },
      { title: "2026 年 12 月 · Create、字样与区块", body: "Create 接入三套原语和八种样式；字样工作台提供字体预览与导出；图表、侧栏与 Dashboard 使用可运行源码。" },
      { title: "查看 shadcn/ui 上游变更", body: "上游更新不代表 HDesign 已同步或部署。请依据对应的提交和验收记录选用。", link: { label: "shadcn/ui 更新日志", href: "https://ui.shadcn.com/docs/changelog" } },
    ],
  },
}
