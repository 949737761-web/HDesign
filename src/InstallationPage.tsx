import * as React from "react"
import { Button } from "./components/button"
import { CopyPageMenu } from "./components/copy-page-menu"
import { HDesignIcon } from "./icons"
import { siteUrl } from "./site-url"

type Props = { navigate: (path: string) => void }
type Framework = { id: string; title: string; create: string; config: string; entry: string }
const sourceCli = "node scripts/hdesign-ui.mjs"
const externalSourceCli = 'node "../HDesign/scripts/hdesign-ui.mjs"'

export const installationFrameworks: Framework[] = [
  { id: "next", title: "Next.js", create: "npx create-next-app@latest my-app --typescript --tailwind --eslint --app --src-dir --import-alias '@/*'", config: "next.config.ts", entry: "src/app/layout.tsx" },
  { id: "vite", title: "Vite", create: "npm create vite@latest my-app -- --template react-ts", config: "vite.config.ts", entry: "src/main.tsx" },
  { id: "tanstack", title: "TanStack Start", create: "npx @tanstack/cli create my-app", config: "vite.config.ts", entry: "src/routes/__root.tsx" },
  { id: "laravel", title: "Laravel", create: "laravel new my-app", config: "vite.config.ts", entry: "resources/js/app.tsx" },
  { id: "react-router", title: "React Router", create: "npx create-react-router@latest my-app", config: "vite.config.ts", entry: "app/root.tsx" },
  { id: "astro", title: "Astro", create: "npm create astro@latest my-app", config: "astro.config.mjs", entry: "src/layouts/Layout.astro" },
  { id: "manual", title: "手动安装", create: "npm install react react-dom", config: "tsconfig.json", entry: "src/main.tsx" },
]

async function copy(value: string) {
  try {
    await navigator.clipboard.writeText(value)
    window.dispatchEvent(new CustomEvent("hdesign:toast", { detail: "命令已复制" }))
  } catch {
    window.dispatchEvent(new CustomEvent("hdesign:toast", { detail: "复制未完成，请手动选择命令复制" }))
  }
}

export function InstallCommand({ command, label = "复制命令" }: { command: string; label?: string }) {
  const [manager, setManager] = React.useState("pnpm")
  const convert = (value: string) => {
    return value.split("\n").map((line) => {
      const execPrefix = { pnpm: "pnpm dlx ", npm: "npx ", yarn: "yarn dlx ", bun: "bunx " }[manager] ?? "npx "
      if (line.startsWith("npx ")) return line.replace(/^npx /, execPrefix)
      if (manager === "npm") return line
      if (line.startsWith("npm create ")) return line.replace(/^npm create /, `${manager} create `).replace(" -- --", " --")
      if (line === "npm install") return manager === "yarn" ? "yarn" : `${manager} install`
      if (line.startsWith("npm install ")) return line.replace(/^npm install /, `${manager} add `)
      return line
    }).join("\n")
  }
  const displayed = convert(command)
  return <div className="hd-install-command">
    <div className="hd-install-command-toolbar"><HDesignIcon name="file-copy" size={16} /><div role="tablist" aria-label="包管理器">{["pnpm", "npm", "yarn", "bun"].map((item) => <button type="button" role="tab" aria-selected={manager === item} key={item} className={manager === item ? "is-active" : ""} tabIndex={manager === item ? 0 : -1} onClick={() => setManager(item)} onKeyDown={(event) => {
      const options = ["pnpm", "npm", "yarn", "bun"]
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return
      event.preventDefault()
      const next = event.key === "Home" ? 0 : event.key === "End" ? 3 : (options.indexOf(manager) + (event.key === "ArrowRight" ? 1 : 3)) % 4
      setManager(options[next]); (event.currentTarget.parentElement?.children[next] as HTMLElement)?.focus()
    }}>{item}</button>)}</div><button type="button" aria-label={label} onClick={() => copy(displayed)}><HDesignIcon name="copy" size={16} /></button></div>
    <pre><code>{displayed}</code></pre>
  </div>
}

function PageLayout({ title, description, navigate, sections, children }: Props & { title: string; description: string; sections: Array<[string, string]>; children: React.ReactNode }) {
  return <main className="hd-docs-page hd-docs-article hd-installation-page"><article className="hd-doc-article">
    <div className="hd-doc-title-row"><div><h1>{title}</h1><p className="hd-lead">{description}</p></div><div className="hd-doc-actions"><CopyPageMenu title={title} /><Button variant="outline" size="icon" aria-label="上一页" onClick={() => navigate("/docs/installation")}><HDesignIcon name="arrow-left" size={16} /></Button><Button variant="outline" size="icon" aria-label="下一页" onClick={() => navigate("/docs/components")}><HDesignIcon name="arrow-right" size={16} /></Button></div></div>
    {children}
    <nav className="hd-doc-pagination" aria-label="文档分页"><button onClick={() => navigate("/docs/installation")}><small>上一页</small><strong>安装</strong></button><button onClick={() => navigate("/docs/components")}><small>下一页</small><strong>组件</strong></button></nav>
  </article><aside className="hd-doc-aside"><div className="hd-on-this-page"><p>本页内容</p>{sections.map(([id, name]) => <a href={`#${id}`} key={id}>{name}</a>)}</div><section className="hd-deploy-card"><h2>构建你的 HDesign 应用</h2><p>组合组件、配置主题，并把源码保留在自己的项目中。</p><p>从设计系统基础开始，为后续业务扩展建立统一入口。</p><Button size="sm" variant="outline" onClick={() => navigate("/create")}>创建项目</Button></section></aside></main>
}

function SetupPaths() {
  return <><p className="hd-install-intro">选择与你当前项目状态匹配的安装方式。</p><div className="hd-install-paths">
    <a href="#use-create"><strong>使用 HDesign Create</strong><span>可视化配置预设，生成项目设置命令。</span></a>
    <a href="#use-cli"><strong>使用 CLI</strong><span>从终端初始化组件源码、变量和路径配置。</span></a>
    <a href="#existing-project"><strong>现有项目</strong><span>将 HDesign 添加到已经创建的应用中。</span></a>
  </div></>
}

export function InstallationPage({ navigate }: Props) {
  return <PageLayout title="安装" description="安装依赖，并组织你的应用结构。" navigate={navigate} sections={[["use-create", "使用 HDesign Create"], ["use-cli", "使用 CLI"], ["existing-project", "现有项目"], ["choose-framework", "选择你的框架"]]}>
    <div className="hd-doc-callout"><p><strong>新项目推荐：</strong>使用 <a href={siteUrl("/create/")} onClick={(event) => { event.preventDefault(); navigate("/create") }}>HDesign Create</a> 可视化配置预设，并生成对应的初始化命令。</p></div>
    <SetupPaths />
    <section id="use-create" className="hd-doc-section"><h2>使用 HDesign Create</h2><p>可视化配置主题、预览你的选择，并生成项目初始化命令。</p><Button size="sm" onClick={() => navigate("/create")}>打开 HDesign Create</Button><p className="hd-install-availability">适用于 Next.js、Vite、Laravel、React Router、Astro 和 TanStack Start。</p></section>
    <section id="use-cli" className="hd-doc-section"><h2>使用 CLI</h2><p>克隆 HDesign 源码仓库后，在仓库根目录创建一个 Vite 项目。</p><InstallCommand command={`git clone https://github.com/949737761-web/HDesign.git\ncd HDesign\n${sourceCli} create my-app --template vite --library base --cwd ..\ncd ../my-app\nnpm install`} label="复制安装命令" /><p>依赖安装完成后运行对应包管理器的 dev 脚本。公共 npm 包发布前，从 Git 仓库使用源码 CLI。</p></section>
    <section id="existing-project" className="hd-doc-section"><h2>现有项目</h2><p>从 HDesign 仓库运行以下命令。将 <code>../my-app</code> 换成你的 React 项目目录。</p><InstallCommand command={`${sourceCli} init --library base --cwd ../my-app\n${sourceCli} source add button dialog --cwd ../my-app`} /><p>在目标项目安装新增的依赖，并按 CLI 输出引入全局样式和根节点样式类。</p></section>
    <section id="choose-framework" className="hd-doc-section"><h2>选择你的框架</h2><p>Laravel 项目先运行 <code>laravel new</code>，再配置组件与样式入口。</p><div className="hd-framework-grid">{installationFrameworks.map((framework) => <a key={framework.id} href={siteUrl(`/docs/installation/${framework.id}/`)} onClick={(event) => { if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return; event.preventDefault(); navigate(`/docs/installation/${framework.id}`) }}><img src={siteUrl(`/assets/frameworks/${framework.id}.svg`)} alt="" width={40} height={40} /><strong>{framework.title}</strong></a>)}</div></section>
  </PageLayout>
}

export function FrameworkGuide({ framework, navigate }: Props & { framework: Framework }) {
  if (framework.id === "react-router") return <ReactRouterGuide navigate={navigate} />
  const isLaravel = framework.id === "laravel"
  const isAstro = framework.id === "astro"
  const sourceDir = isLaravel ? "resources/js" : framework.id === "react-router" ? "app" : "src"
  const init = `${externalSourceCli} init --library base --cwd .`
  return <PageLayout title={framework.title} description={`为 ${framework.title} 安装和配置 HDesign。`} navigate={navigate} sections={[["use-create", "使用 HDesign Create"], ["use-cli", "使用 CLI"], ["existing-project", "现有项目"], ["add-components", "添加组件"]]}>
    <SetupPaths />
    <section id="use-create" className="hd-doc-section"><h2>使用 HDesign Create</h2><p>在可视化页面选择主题、字体、圆角与图标。生成的命令用于初始化已经创建的项目。</p><Button size="sm" onClick={() => navigate("/create")}>打开 HDesign Create</Button></section>
    <section id="use-cli" className="hd-doc-section"><h2>使用 CLI</h2><h3>1. 创建项目</h3><p>{isLaravel ? "选择 React Starter Kit（TypeScript + Inertia）。Laravel 需要本机 PHP、Composer 和 Laravel Installer。" : `使用 ${framework.title} 官方脚手架创建应用。`}</p><InstallCommand command={framework.create} /><p>{framework.id === "manual" ? "在现有项目根目录安装依赖，无需新建项目。" : "进入项目目录并安装依赖："}</p>{framework.id !== "manual" ? <InstallCommand command={"cd my-app\nnpm install"} /> : null}{isAstro ? <><p>添加 React 集成和 Tailwind：</p><InstallCommand command={"npx astro add react\nnpm install tailwindcss @tailwindcss/vite"} /><p>在 astro.config.mjs 的 vite.plugins 中加入 @tailwindcss/vite 插件，并在全局 CSS 中添加 <code>@import "tailwindcss";</code>。</p></> : null}<h3>2. 初始化 HDesign</h3><p>以下命令假设目标项目与 HDesign 仓库相邻。请先克隆 HDesign，随后在目标项目根目录运行。</p><InstallCommand command={init} /></section>
    <section id="existing-project" className="hd-doc-section"><h2>现有项目</h2><h3>1. 配置路径别名</h3><p>将 TypeScript 的 <code>@/*</code> 指向源码目录，并让构建工具使用相同的映射。</p><div className="hd-doc-code-snippet"><pre><code>{JSON.stringify({ compilerOptions: { baseUrl: ".", paths: { "@/*": [`./${sourceDir}/*`] } } }, null, 2)}</code></pre></div><p>{framework.id === "next" ? "Next.js 会读取 tsconfig.json 的路径别名。" : `在 ${framework.config} 中配置 resolve.alias，使 @ 指向 ${sourceDir} 目录。`}</p>{framework.id !== "next" && !isAstro ? <div className="hd-doc-code-snippet"><pre><code>{`import { fileURLToPath, URL } from "node:url"\n\n// 合并到 ${framework.config} 已有配置\nresolve: {\n  alias: { "@": fileURLToPath(new URL("./${sourceDir}", import.meta.url)) }\n}`}</code></pre></div> : null}<p>CLI 默认写入 <code>src/components</code>。{sourceDir !== "src" ? `此框架使用 ${sourceDir}，请将生成的 src/components、src/styles、src/icons 和 src/lib 合并到对应目录，保留现有配置。` : "保留现有应用文件，合并生成的配置。"}</p><h3>2. 引入样式</h3><p>在 <code>{framework.entry}</code> 的全局入口中引入：</p><div className="hd-doc-code-snippet"><pre><code>{'import "@/styles/tokens.css"\nimport "@/styles/components.css"'}</code></pre></div><p>安装上游源码时还需在全局 CSS 中加载 Tailwind，并设置 shadcn 的语义变量。{framework.id === "next" ? '使用状态、事件或浏览器 API 的文件需要添加 "use client"。' : isAstro ? "交互组件需要 client:load 或 client:visible 指令。" : ""}</p></section>
    <section id="add-components" className="hd-doc-section"><h2>添加组件</h2><InstallCommand command={`${externalSourceCli} add button --cwd .`} /><div className="hd-doc-code-snippet"><pre><code>{`${framework.id === "next" ? '"use client"\n\n' : ""}import { Button } from "@/components/button"\n\nexport default function Example() {\n  return <Button onClick={() => console.log("clicked")}>开始使用</Button>\n}`}</code></pre></div><p>也可以直接复制官方上游源码：</p><InstallCommand command={`${externalSourceCli} source add card --base base --cwd .`} /><p>源码、依赖和组件更新方式请参阅<a href={siteUrl("/docs/cli/")} onClick={(event) => { event.preventDefault(); navigate("/docs/cli") }}> CLI 文档</a>。</p></section>
  </PageLayout>
}

function ReactRouterGuide({ navigate }: Props) {
  const card = `import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/components/ui/card"\n\nexport default function Home() {\n  return (\n    <Card className="max-w-sm">\n      <CardHeader>\n        <CardTitle>项目概览</CardTitle>\n        <CardDescription>跟踪 React Router 应用的项目进展。</CardDescription>\n      </CardHeader>\n      <CardContent>组件源码已就绪，开始构建你的界面。</CardContent>\n    </Card>\n  )\n}`
  return <PageLayout title="React Router" description="为 React Router 安装与配置 HDesign。" navigate={navigate} sections={[["use-create", "使用 HDesign Create"], ["use-cli", "使用 CLI"], ["existing-project", "现有项目"]]}>
    <SetupPaths />
    <section id="use-create" className="hd-doc-section"><h2>使用 HDesign Create</h2><div className="hd-install-steps">
      <section><h3>配置你的预设</h3><p>打开 Create，可视化选择样式、颜色、字体和圆角。</p><Button size="sm" onClick={() => navigate("/create")}>打开 HDesign Create</Button></section>
      <section><h3>创建项目</h3><p>先使用 React Router 官方脚手架创建项目。你也可以通过 HDesign Create 直接生成已配置的 React Router 项目。</p><InstallCommand command="npx create-react-router@latest my-app" /><InstallCommand command={"cd my-app\nnpm install"} /><p>保留脚手架提供的 Tailwind CSS 与 <code>~/*</code> 路径别名。</p></section>
      <section><h3>添加组件</h3><p>本地使用 HDesign 源码中的 CLI 安装。该命令识别 <code>react-router.config.ts</code>，把组件放入 <code>app/components/ui</code>，并使用现有的 <code>~/*</code> 别名。</p><InstallCommand command={'node "<HDesign 源码目录>/scripts/hdesign-ui.mjs" source add card --base base --cwd .'} /><p>在 <code>app/root.tsx</code> 引入一次样式：</p><div className="hd-doc-code-snippet"><pre><code>{'import "~/styles/hdesign-official.css"\n\n// 将 className="style-nova" 合并到根 <html> 元素。'}</code></pre></div><p>将下面的示例放入 <code>app/routes/home.tsx</code>：</p><div className="hd-doc-code-snippet"><pre><code>{card}</code></pre></div></section>
    </div></section>
    <section id="use-cli" className="hd-doc-section"><h2>使用 CLI</h2><div className="hd-install-steps"><section><h3>创建项目</h3><p>运行官方脚手架，并选择需要的 React Router 配置。</p><InstallCommand command="npx create-react-router@latest my-app" /><p>将 HDesign 仓库放在目标项目旁，从目标项目运行源码命令：</p><InstallCommand command={`${externalSourceCli} source add card --base base --cwd .`} /></section><section><h3>添加组件</h3><p>使用与预览一致的 Base UI 源码，或通过 <code>--base radix</code> 选择 Radix 实现，或使用 --base aria。不同实现的组合 API 不同，应按对应页复制代码。</p><InstallCommand command={`${externalSourceCli} source add button dialog --base base --cwd .`} /><p>单体仓库中可以从应用目录运行，或通过 <code>--cwd apps/web</code> 指定应用目录。</p></section></div></section>
    <section id="existing-project" className="hd-doc-section"><h2>现有项目</h2><div className="hd-install-steps"><section><h3>检查项目基础</h3><p>现有 React Router 项目应已配置 Tailwind CSS、React 与 <code>~/* → ./app/*</code>。CLI 保留现有配置，不自动覆盖。</p></section><section><h3>安装源码</h3><InstallCommand command={'node "<HDesign 源码目录>/scripts/hdesign-ui.mjs" source add button --base base --cwd .'} /><p>安装器会补充依赖清单、组件、工具函数、Tabler 图标、Nova 样式与许可证。随后运行包管理器安装依赖。</p><InstallCommand command="npm install" /></section><section><h3>使用组件</h3><div className="hd-doc-code-snippet"><pre><code>{'import { Button } from "~/components/ui/button"\n\nexport default function Home() {\n  return <Button>开始使用</Button>\n}'}</code></pre></div><p>引入样式并为根元素加入 <code>style-nova</code>。本地安装、类型检查与样式编译通过后，再接入你的业务逻辑。</p></section></div></section>
  </PageLayout>
}
