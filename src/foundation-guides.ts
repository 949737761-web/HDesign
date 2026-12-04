import type { GuideTopic } from "./registry-guides"
import themeProviderSource from "./foundation/theme-provider.tsx?raw"
import { createThemeCss } from "../registry/create-theme.mjs"

const cli = "node scripts/hdesign-ui.mjs"
const themeScript = `(function(){try{var t=localStorage.getItem("hdesign-theme");if(t!=="light"&&t!=="dark"&&t!=="system")t="system";var d=t==="dark"||(t==="system"&&matchMedia("(prefers-color-scheme: dark)").matches);var r=document.documentElement;r.classList.toggle("dark",d);r.classList.toggle("light",!d);r.style.colorScheme=d?"dark":"light"}catch(e){}})();`
const baseConfig = {
  $schema: "https://ui.shadcn.com/schema.json", style: "base-nova", rsc: false, tsx: true,
  tailwind: { config: "", css: "src/styles/hdesign-official.css", baseColor: "neutral", cssVariables: true },
  iconLibrary: "tabler",
  aliases: { components: "@/components", ui: "@/components/ui", lib: "@/lib", hooks: "@/hooks", utils: "@/lib/hdesign-utils" },
  hdesign: { library: "base", style: "nova", base: "neutral", theme: "hdesign", font: "noto-sans-sc", heading: "noto-sans-sc", radius: "default", menu: "default", accent: "subtle", chart: "neutral", sourceDirectory: "src", sourceAlias: "@" },
}

const tokens = [
  ["background / foreground", "页面背景与默认文字", "页面、布局"],
  ["card / card-foreground", "卡片背景与内容", "Card、Dashboard"],
  ["popover / popover-foreground", "浮层背景与内容", "Popover、菜单"],
  ["primary / primary-foreground", "品牌实色与反白文字、图标", "主按钮、选中项"],
  ["secondary / secondary-foreground", "次要实色与内容", "次按钮、徽标"],
  ["muted / muted-foreground", "弱化表面与辅助文字", "提示、占位、描述"],
  ["accent / accent-foreground", "交互强调与内容", "悬停、菜单高亮"],
  ["destructive", "危险操作与错误强调", "删除、校验"],
  ["border / input / ring", "分隔、控件边框、焦点环", "输入控件、分隔线"],
  ["chart-1 … chart-5", "图表系列颜色", "Charts"],
  ["sidebar / sidebar-foreground", "侧栏背景与默认内容", "Sidebar"],
  ["sidebar-primary / sidebar-primary-foreground", "侧栏品牌强调", "活动入口"],
  ["sidebar-accent / sidebar-accent-foreground", "侧栏悬停与选中", "导航行"],
  ["sidebar-border / sidebar-ring", "侧栏分隔与焦点", "侧栏控件"],
  ["radius", "圆角基准", "样式派生的圆角尺寸"],
  ["font-sans / font-heading", "正文与标题字体栈", "排版"],
]

const modeToggle = `import { IconMoon, IconSun } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useTheme } from "@/components/theme-provider"

export function ModeToggle() {
  const { setTheme } = useTheme()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" size="icon" aria-label="切换主题" />}>
        <IconSun className="size-4 dark:hidden" />
        <IconMoon className="hidden size-4 dark:block" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setTheme("light")}>浅色</DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")}>深色</DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("system")}>跟随系统</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}`

const frameworkTitles: Record<string, string> = { next: "Next.js", vite: "Vite", astro: "Astro", remix: "Remix", "tanstack-start": "TanStack Start", "react-router": "React Router" }
const providerSections: GuideTopic["sections"] = [
  { title: "创建主题 Provider", body: "保存为 components/theme-provider.tsx，或通过源码命令安装。Provider 校验存储值，监听系统主题与跨标签页变化；存储不可用时仍可切换。SSR 首次渲染保持默认状态。", code: themeProviderSource },
]
const rootExample = (framework: string) => framework === "vite"
  ? `// src/main.tsx
import { createRoot } from "react-dom/client"
import { App } from "./App"
import { ThemeProvider } from "@/components/theme-provider"
import "@/styles/hdesign-official.css"

document.documentElement.classList.add("style-nova")
createRoot(document.getElementById("root")!).render(
  <ThemeProvider defaultTheme="system" storageKey="hdesign-theme"><App /></ThemeProvider>
)`
  : framework === "tanstack-start"
    ? `// src/routes/__root.tsx 的根文档
import { ScriptOnce } from "@tanstack/react-router"
import { ThemeProvider } from "@/components/theme-provider"

const themeScript = ${JSON.stringify(themeScript)}

// 保留现有 HeadContent、Outlet 和 Scripts。
// html 上设置 suppressHydrationWarning 和 className="style-nova"。
// 在 body 内容之前插入：
<ScriptOnce>{themeScript}</ScriptOnce>
// 用 Provider 包裹 Outlet：
<ThemeProvider storageKey="hdesign-theme"><Outlet /></ThemeProvider>`
    : `// ${framework === "remix" ? "app/root.tsx（Remix）" : "app/root.tsx（React Router）"}
import { ThemeProvider } from "~/components/theme-provider"

const themeScript = ${JSON.stringify(themeScript)}

// 保留 Meta、Links、ScrollRestoration 和 Scripts。
// html 上设置 suppressHydrationWarning 和 className="style-nova"。
// body 内、Outlet 之前插入：
<script dangerouslySetInnerHTML={{ __html: themeScript }} />
<ThemeProvider storageKey="hdesign-theme"><Outlet /></ThemeProvider>`

function darkGuide(framework: string): GuideTopic {
  const next = framework === "next"
  const astro = framework === "astro"
  return {
    eyebrow: "深色模式", title: frameworkTitles[framework], description: `为 ${frameworkTitles[framework]} 应用添加浅色、深色与系统主题。`,
    sections: [
      { title: "安装", body: "以下源码命令在 HDesign 仓库运行，--cwd 指向消费项目。主题示例采用 Base UI；其他实现沿用相同主题变量，用各自的触发器 API。", code: `${cli} source add button dropdown-menu${next ? "" : " theme-provider"} --base base --cwd ../my-app${next ? "\n# 在消费项目运行\nnpm install next-themes" : ""}` },
      ...(next ? [
        { title: "创建主题 Provider", body: "Next.js 使用 next-themes。客户端 Provider 只包裹内容；根布局仍是 Server Component。保存为 components/theme-provider.tsx。", code: '"use client"\nimport * as React from "react"\nimport { ThemeProvider as NextThemesProvider } from "next-themes"\n\nexport function ThemeProvider(props: React.ComponentProps<typeof NextThemesProvider>) {\n  return <NextThemesProvider {...props} />\n}' },
        { title: "包裹根布局", body: "attribute=class 把主题写到 html.dark。suppressHydrationWarning 仅用于 html；next-themes 会在水合前初始化主题，避免闪烁。", code: 'import { ThemeProvider } from "@/components/theme-provider"\nimport "@/styles/hdesign-official.css"\n\nexport default function RootLayout({ children }: { children: React.ReactNode }) {\n  return (\n    <html lang="zh-CN" className="style-nova" suppressHydrationWarning>\n      <body><ThemeProvider attribute="class" storageKey="hdesign-theme" defaultTheme="system" enableSystem disableTransitionOnChange>{children}</ThemeProvider></body>\n    </html>\n  )\n}' },
      ] : astro ? [
        { title: "创建内联主题脚本", body: "将脚本置于 Astro 布局的 head 中，在页面绘制前读取偏好。React 控件使用与脚本相同的 storageKey。", code: `---\nimport "../styles/hdesign-official.css"\nimport { ModeToggleDemo } from "../components/mode-toggle"\n---\n<html lang="zh-CN" class="style-nova">\n  <head><script is:inline>${themeScript}</script></head>\n  <body><ModeToggleDemo client:load /><slot /></body>\n</html>` },
        ...providerSections,
      ] : [...providerSections, { title: "包裹根布局", body: "在应用根节点挂载 Provider。保留 style-nova 类；Provider 只更新 light、dark 和 color-scheme。React Router / Remix 使用 ~/ 路径别名。", code: rootExample(framework) }]),
      ...(!next && !astro ? [{ title: "首次绘制", body: framework === "vite" ? "将脚本放在 index.html 的 head 内，在应用脚本之前执行。脚本与 Provider 共用存储键，避免首次绘制显示错误主题。" : "上面的根文档示例已包含水合前脚本。请遵循项目的 CSP nonce 或哈希策略配置内联脚本。", code: framework === "vite" ? `<script>${themeScript}</script>` : undefined }] : []),
      { title: "添加主题切换", body: next ? "复用下方 Base UI 示例，将 useTheme 的导入改为 next-themes，并在文件首行添加 use client。图标通过 CSS 显示，无需在服务端读取浏览器主题。" : astro ? "下方完整演示导出 ModeToggleDemo，自带 Provider。保存为 components/mode-toggle.tsx，配合 client:load 使用。" : "把切换器放在 Provider 内。选择跟随系统后，操作系统主题变化会实时更新；手动选择不受系统变化影响。", example: "mode-toggle-demo", code: next ? '"use client"\n' + modeToggle.replace('from "@/components/theme-provider"', 'from "next-themes"') : modeToggle.replaceAll("@/", framework === "react-router" || framework === "remix" ? "~/" : "@/") },
    ],
  }
}

export const foundationGuides: Record<string, GuideTopic> = {
  "/docs/components-json": {
    eyebrow: "开始使用", title: "components.json", description: "配置组件源码、样式入口、原语、语言和导入路径。",
    sections: [
      { title: "初始化配置", body: "CLI 使用项目根目录的 components.json。手动复制组件时不必使用 CLI；使用源码安装器时应保留项目配置和路径别名。", code: `${cli} init --library base --cwd ../my-app` },
      { title: "完整配置", body: "以下是 src 目录、@ 别名、Base UI + Nova 的配置示例。hdesign 是本地 CLI 的附加配置；$schema 指向上游格式，并不代表扩展字段受上游 CLI 支持。", code: JSON.stringify(baseConfig, null, 2) },
      { title: "$schema 与 style", body: "style 描述原语与样式组合，例如 base-nova、aria-nova、radix-nova。更换原语需要独立源码目录；修改字符串不会转换已安装组件。样式预设用 apply 命令更新。", code: `${cli} apply --style lyra --cwd ../my-app` },
      { title: "tailwind", body: "本地官方源码使用 Tailwind v4。css 指向全局入口，baseColor 负责灰阶，cssVariables 表示语义变量。当前安装器始终输出 CSS 变量，不提供 cssVariables=false 或 prefix 重写。", table: { columns: ["字段", "作用"], rows: [["config", "Tailwind v4 使用 CSS 配置，留空"], ["css", "记录应用引入的全局样式文件"], ["baseColor", "基础灰阶，区别于品牌主题色"], ["cssVariables", "HDesign 源码使用 true"], ["prefix", "本地适配不改写前缀，请保留空值"]] } },
      { title: "rsc 与 tsx", body: "客户端源码保留 use client。tsx 默认 true，生成 .tsx / .ts；设置 false 后，source add 输出可编辑 .jsx / .js，保留 JSX 并移除类型。语言切换不能与已有同名另一语言文件共存。", code: '{\n  "rsc": false,\n  "tsx": false\n}' },
      { title: "aliases", body: "别名必须同时被构建工具与 TypeScript / jsconfig 解析。本地默认 @/* → src/*；React Router 支持 ~/* → app/*；生成工作区使用 @workspace/ui。也支持通过 aliases 的 # 根与 package.json imports 定制源码目标。", code: '{\n  "compilerOptions": {\n    "baseUrl": ".",\n    "paths": { "@/*": ["./src/*"] }\n  }\n}', link: { label: "配置 package.json imports", href: "/docs/package-imports/" } },
      { title: "iconLibrary 与 hdesign", body: "站点和适配源码固定使用 Tabler。hdesign.library、style、sourceDirectory、sourceAlias 决定源码实现与位置；theme、base、radius、font、heading、menu、accent 和 chart 决定预设。不要仅修改 iconLibrary 来切换图标。", link: { label: "在 Create 配置并获取命令", href: "/create/" } },
    ],
  },
  "/docs/theming": {
    eyebrow: "开始使用", title: "主题", description: "通过 CSS 变量和语义 Token 定制组件，无需重写组件结构。",
    callout: { body: "可视化预览颜色、圆角、字体与组件样式，然后获取项目预设。", link: { label: "打开 HDesign Create", href: "/create/" } },
    sections: [
      { title: "使用 CSS 变量", hideHeading: true, body: "使用 CSS 变量为组件定义主题。\n\n官方源码组件默认读取 background、foreground、primary 等语义变量。覆盖全局 CSS 的 Token 就能改变组件外观，保留相同结构与组合类名。", code: '<div className="bg-background text-foreground" />' },
      { title: "配置主题变量", hideHeading: true, body: "components.json 的 tailwind.cssVariables 保持 true。引入生成的 hdesign-official.css，根元素使用 style-nova。Tailwind 将 Token 映射为 bg-background、text-foreground、border-border 和 ring-ring 等工具类。深色模式用 .dark 覆盖同名变量。", code: JSON.stringify({ style: "base-nova", rsc: false, tailwind: { config: "", css: "src/styles/hdesign-official.css", baseColor: "neutral", cssVariables: true } }, null, 2) },
      { title: "Token 命名约定", body: "表面变量与 foreground 成对使用。主色背景必须搭配 primary-foreground，文字与图标一起反白；不要单独覆盖背景而保留旧文字色。", code: '<div className="bg-primary text-primary-foreground">\n  品牌操作\n</div>' },
      { title: "主题 Token", body: "以下变量用于 Base UI、React Aria、Radix 的适配源码。旧 HDesign 扩展使用 --hd-* 变量，两套接口的命名不能直接互换。", table: { columns: ["Token", "控制内容", "常见组件"], rows: tokens } },
      { title: "圆角尺寸", body: "Nova 从基准圆角推导尺寸。默认 --radius 为 0.625rem（10px）；sm / md / lg / xl 对应 6 / 8 / 10 / 14px。其他样式由其源码 CSS 定义，不能用固定圆角覆盖全部组件。", code: '@theme inline {\n  --radius-sm: calc(var(--radius) * 0.6);\n  --radius-md: calc(var(--radius) * 0.8);\n  --radius-lg: var(--radius);\n  --radius-xl: calc(var(--radius) * 1.4);\n  --radius-2xl: calc(var(--radius) * 1.8);\n  --radius-3xl: calc(var(--radius) * 2.2);\n  --radius-4xl: calc(var(--radius) * 2.6);\n}' },
      { title: "添加自定义 Token", body: "在已导入的全局 CSS 中为浅深色分别定义变量，再通过 @theme inline 暴露给 Tailwind。这样可以使用 bg-warning 和 text-warning-foreground。", code: ':root {\n  --warning: oklch(0.84 0.16 84);\n  --warning-foreground: oklch(0.28 0.07 46);\n}\n.dark {\n  --warning: oklch(0.41 0.11 46);\n  --warning-foreground: oklch(0.99 0.02 95);\n}\n@theme inline {\n  --color-warning: var(--warning);\n  --color-warning-foreground: var(--warning-foreground);\n}' },
      { title: "基础色", body: "基础色负责中性色阶，与品牌主题色分开。支持 neutral、stone、zinc、mauve、olive、mist、taupe。HDesign 默认以 neutral 为基础，品牌主色为 #1c8da0，primary-foreground 为白色。", code: `${cli} apply --base neutral --theme hdesign --only theme --cwd ../my-app` },
      { title: "默认主题 CSS", body: "下面的浅深色变量由站点与源码 CLI 共用的主题生成器输出。应用入口导入 hdesign-official.css 后，可以用相同 Token 覆盖。字体由消费项目自行加载。", code: createThemeCss(baseConfig.hdesign) },
      { title: "不使用 CSS 变量", body: "上游 CLI 支持生成内联工具色类。HDesign 当前适配使用语义 CSS 变量，尚不提供 cssVariables=false 的转换；不要只修改配置并期待已生成的组件改变。", link: { label: "上游主题说明", href: "https://ui.shadcn.com/docs/theming" } },
      { title: "深色模式接入", body: "官方源码使用 html.dark 覆盖同名变量；data-theme 是旧 HDesign 扩展的接口。如同时消费两套组件，主题状态应同时同步这两个标记。", link: { label: "选择框架并接入主题切换", href: "/docs/dark-mode/" } },
    ],
  },
  "/docs/dark-mode": {
    eyebrow: "开始使用", title: "深色模式", description: "为应用添加浅色、深色和系统主题。",
    sections: [
      { title: "选择框架", body: "按照框架的根布局和水合机制接入主题。所有方案都通过 .dark 类切换官方源码组件的语义变量。", linkLayout: "cards", links: Object.entries(frameworkTitles).map(([id, title]) => ({ label: title, href: `/docs/dark-mode/${id}/`, icon: `/assets/frameworks/${id}.svg` })) },
      { title: "主题切换演示", body: "下方菜单真实切换独立预览的主题，并保存选择。切换不会改变主站主题。选择跟随系统后会监听系统主题变化。", example: "mode-toggle-demo" },
      { title: "主题和品牌样式", body: "切换时只更新 light / dark，保留 style-nova 等样式类。主色与文字反白来自同一套语义变量。", code: ':root { --primary: #1c8da0; --primary-foreground: #fff; }\n.dark { --primary: #1c8da0; --primary-foreground: #fff; }' },
    ],
  },
  ...Object.fromEntries(Object.keys(frameworkTitles).map(id => [`/docs/dark-mode/${id}`, darkGuide(id)])),
  "/docs/monorepo": {
    eyebrow: "开始使用", title: "单体仓库", description: "在工作区中共享组件源码、依赖与主题，应用通过包导出消费。",
    sections: [
      { title: "创建 Monorepo", body: "在 HDesign 仓库运行。五种模板均支持 --monorepo，生成 apps/web 与 packages/ui，并沿用上游模板的 pnpm 与 Turbo 构建结构。", code: `${cli} create my-workspace --template vite --monorepo --library base --cwd ..\ncd ../my-workspace\npnpm install\npnpm dev` },
      { title: "添加组件", body: "当前本地源码安装器通过 --cwd 显式指定共享 UI 包，不会从 apps/web 自动分流任意区块。依赖随源码写入共享包；生成工作区的应用直接运行时依赖同步对齐。", code: `${cli} source add button dialog --base base --cwd ../my-workspace/packages/ui` },
      { title: "导入组件", body: "使用共享包的公开导出。组件、hooks、lib 和样式都通过 @workspace/ui 解析。保留模板已有的全局样式导入。", code: 'import { Button } from "@workspace/ui/components/ui/button"\nimport { cn } from "@workspace/ui/lib/hdesign-utils"' },
      { title: "文件结构", body: "共享 UI 包存放实际源码。应用源码从包入口导入，避免向上级目录使用相对路径。", code: 'apps/\n  web/\n    src/                 # 应用入口，具体目录随框架变化\n    components.json\n    package.json\npackages/\n  ui/\n    src/\n      components/ui/\n      hooks/\n      icons/\n      lib/\n      styles/hdesign-official.css\n    components.json\n    package.json\npnpm-workspace.yaml\nturbo.json\npackage.json' },
      { title: "共享包配置", body: "每个工作区保留 components.json。生成配置指定 sourceDirectory=src、sourceAlias=@workspace/ui，确保源码内部和应用侧使用同一包名。", code: '{\n  "aliases": {\n    "ui": "@workspace/ui/components/ui",\n    "utils": "@workspace/ui/lib/hdesign-utils"\n  },\n  "hdesign": {\n    "monorepo": true,\n    "sourceDirectory": "src",\n    "sourceAlias": "@workspace/ui",\n    "library": "base"\n  }\n}' },
      { title: "构建与版本一致性", body: "在工作区根目录运行 pnpm build。应用与 UI 包必须使用相同的 React / React DOM 版本，SSR 场景还需让应用能直接解析运行时依赖。不要通过重复安装 React 解决解析问题。", code: "pnpm build" },
    ],
  },
  "/docs/javascript": {
    eyebrow: "开始使用", title: "JavaScript", description: "使用可编辑的 JSX / JavaScript 源码组件。",
    sections: [
      { title: "配置语言", body: "项目和组件以 TypeScript 编写。source add 支持读取 tsx=false，使用编译器移除类型并保留 JSX；适用于 Base UI、React Aria、Radix。create 生成的框架模板目前使用 TypeScript。", code: '{\n  "tsx": false,\n  "hdesign": {\n    "library": "base",\n    "sourceDirectory": "src",\n    "sourceAlias": "@"\n  }\n}' },
      { title: "添加源码", body: "在 HDesign 仓库运行。组件生成到 components/ui/*.jsx，工具函数生成到 lib/*.js，主题 Provider 也会按配置转换。已有 .tsx 文件时安装器停止，避免同名源文件解析冲突。", code: `${cli} source add button dialog theme-provider --base base --cwd ../my-app` },
      { title: "配置路径别名", body: "jsconfig 为编辑器提供解析；Vite 仍需 resolve.alias 或对应路径插件。Next.js 会读取 jsconfig。路径应与源码目录保持一致。", code: '{\n  "compilerOptions": {\n    "baseUrl": ".",\n    "paths": { "@/*": ["./src/*"] }\n  },\n  "include": ["src"]\n}' },
      { title: "使用组件", body: "引入源码样式并保留 style-nova 类。与 TypeScript 版本使用相同 API；React Aria 的按钮事件为 onPress，Base UI / Radix 使用 onClick。", code: 'import { Button } from "@/components/ui/button"\nimport "@/styles/hdesign-official.css"\n\nexport function Example() {\n  return <Button onClick={() => console.log("clicked")}>继续</Button>\n}' },
    ],
  },
  "/docs/package-imports": {
    eyebrow: "开始使用", title: "包导入", description: "使用 package.json 的 # 导入映射来放置组件源码并重写导入。",
    sections: [
      { title: "示例", body: "Package imports 指项目内部的 # 别名，与从 npm 包导入 HDesign 是不同概念。配置 imports 后，源码安装器按目标映射复制文件，无需使用 @/* 的 paths。", code: 'import { Button } from "#components/ui/button"\nimport { cn } from "#lib/utils.ts"' },
      { title: "配置 package.json", body: "映射放在消费项目最近的 package.json 中。下面的组件目标带 .tsx，lib 和 hooks 使用无扩展目标，以容纳 .ts 与 .tsx；工具函数导入会包含实际扩展名。所有目标必须是项目内部的 ./ 路径。", code: '{\n  "imports": {\n    "#components/*": "./src/components/*.tsx",\n    "#lib/*": "./src/lib/*",\n    "#hooks/*": "./src/hooks/*"\n  }\n}' },
      { title: "配置 TypeScript", body: "使用 TypeScript 5 或更高版本与支持 package imports 的构建工具。noEmit 场景可开启 allowImportingTsExtensions，允许无扩展目标生成的 .ts 导入。", code: '{\n  "compilerOptions": {\n    "moduleResolution": "bundler",\n    "resolvePackageJsonImports": true,\n    "allowImportingTsExtensions": true,\n    "noEmit": true\n  }\n}' },
      { title: "配置 components.json", body: "ui、components、lib、hooks 和 utils 五个字段使用同一项目的 # 映射。hdesign.library 选择原语。安装器会按每类源码解析路径、复制文件并重写内部导入。", code: '{\n  "tsx": true,\n  "aliases": {\n    "components": "#components",\n    "ui": "#components/ui",\n    "lib": "#lib",\n    "hooks": "#hooks",\n    "utils": "#lib/utils"\n  },\n  "hdesign": { "library": "base", "style": "nova", "theme": "hdesign" }\n}' },
      { title: "添加并使用组件", body: "在 HDesign 仓库执行源码命令。该配置会生成 src/components/ui/button.tsx；全局样式从 src/styles/hdesign-official.css 导入一次。", code: `${cli} source add button dialog --cwd ../my-app\n\n# 在消费应用导入\n# import { Button } from "#components/ui/button"` },
      { title: "文件扩展名", body: "映射目标带扩展名时，导入可省略扩展名；目标不带扩展名时，生成导入保留源文件扩展名。JavaScript 项目将 tsx 设为 false，组件映射改为 *.jsx。映射到 .ts 的规则不能用于含 JSX 的 .tsx 文件，可使用更精确的映射或无扩展目标。", table: { columns: ["目标规则", "组件导入"], rows: [["./src/components/*.tsx", "#components/ui/button"], ["./src/components/*", "#components/ui/button.tsx"], ["./src/components/*.jsx + tsx=false", "#components/ui/button"]] } },
      { title: "Monorepo", body: "# 导入在其所属包内部解析；跨工作区使用 package exports。可在共享 UI 包内配置 # 别名，应用侧仍通过 @workspace/ui 的公开入口消费。对齐包的 exports 和源码实际位置，避免两份 React 运行时。", code: 'import { Button } from "@workspace/ui/components/ui/button"', link: { label: "工作区接入指南", href: "/docs/monorepo/" } },
      { title: "排查解析错误", body: "确认 imports 位于正确的 package.json、目标文件存在、扩展名匹配并且 aliases 与映射使用相同的根。本地安装器目前读取本地字符串目标和 * 模式，不解析条件对象或远程目标；不支持的规则会在写入前报错。" },
    ],
  },
  "/docs/skills": {
    eyebrow: "开始使用", title: "技能", description: "为 AI 编码助手提供组件、项目配置和源码操作的上下文。",
    sections: [
      { title: "安装上游技能", body: "以下是 shadcn/ui 提供的上游技能安装命令。它以 shadcn CLI 为基础，HDesign 的本地源码 CLI 并未自动实现其中的全部命令。", code: "npx skills add shadcn/ui" },
      { title: "项目上下文", body: "在交给助手开发前提供 components.json、所选原语、别名、样式、图标与项目构建命令。先查阅对应组件的用法，避免把 Base UI render、Radix asChild 和 React Aria onPress 混用。", link: { label: "浏览组件文档", href: "/docs/components/" } },
      { title: "HDesign 源码操作", body: "本地安装入口为 source add，应用已有预设用 apply。公共 npm 发布暂停期间，不能将上游命令机械替换为 npx hdesign-medical-ui。", code: `${cli} source add button dialog --base base --cwd ../my-app\n${cli} apply --theme hdesign --only theme --cwd ../my-app` },
      { title: "主题与组合规则", body: "使用语义颜色、Tabler 图标和对应样式类。修改官方适配时应改生成规则，再重建源码；不要仅修改会被同步命令覆盖的生成文件。", link: { label: "主题与 Token", href: "/docs/theming/" } },
      { title: "注册表与工具边界", body: "上游技能包含注册表编写、MCP 发现与智能合并说明。HDesign 当前提供本地源码注册表、可机读清单与纯文本索引，未托管独立 MCP 服务。", link: { label: "文档索引", href: "/docs/llms-txt/" } },
    ],
  },
  "/docs/figma": {
    eyebrow: "开始使用", title: "Figma", description: "设计资源、变量与组件源码的对应方式。",
    sections: [
      { title: "HDesign 设计文件", body: "项目设计变量与组件来源文件保留在 Figma。当前阶段以可运行前端源码为交付；此链接用于查看设计，不会自动同步或修改 Figma。", link: { label: "打开 HDesign 设计来源", href: "https://www.figma.com/design/T6HCIJr9Z88EE3SI90lXjg/" } },
      { title: "免费社区资源", body: "以下为上游文档列出的社区贡献资源，由各自维护者维护；内容与许可请以资源页面为准。", links: [{ label: "shadcn/ui components · Sitsiilia Bergmann", href: "https://www.figma.com/community/file/1342715840824755935" }, { label: "shadcn/ui design system · Pietro Schirano", href: "https://www.figma.com/community/file/1203061493325953101" }, { label: "Obra Community Edition", href: "https://www.figma.com/community/file/1514746685758799870/" }] },
      { title: "付费社区资源", body: "上游还收录了付费组件集。HDesign 不分发这些付费资产，使用前请核验授权。", links: [{ label: "shadcn/ui kit", href: "https://shadcndesign.com" }, { label: "shadcncraft", href: "https://shadcncraft.com/figma" }, { label: "shadcn/studio", href: "https://shadcnstudio.com/figma" }, { label: "Shadcnblocks", href: "https://www.shadcnblocks.com" }, { label: "Obra Pro", href: "https://shadcn.obra.studio/products/obra-shadcn-ui-pro" }, { label: "Shadcn Space", href: "https://shadcnspace.com/figma" }, { label: "ShadcnStore", href: "https://shadcnstore.com/" }] },
      { title: "变量到代码", body: "把设计变量对应到 background / foreground、primary / primary-foreground、border、ring 和 radius 等语义 Token。新增 Token 应包含浅深色，避免从图层复制孤立色值。", link: { label: "查看主题映射", href: "/docs/theming/" } },
      { title: "组件交付核对", body: "按实际原语检查组件结构、属性、变体、状态、键盘和焦点行为。Figma 变体不等于运行时逻辑，最终以源码与消费项目验证为准。", link: { label: "打开组件与 API", href: "/docs/components/" } },
    ],
  },
}
