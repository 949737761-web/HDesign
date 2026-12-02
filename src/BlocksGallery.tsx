import * as React from "react"
import { sitePath } from "./site-url"
import { IconCheck, IconCopy, IconDeviceDesktop, IconDeviceMobile, IconDeviceTablet, IconExternalLink, IconFile, IconFolder, IconRefresh, IconTerminal } from "@tabler/icons-react"
import catalog from "./blocks/catalog.json"
import { Button } from "./components/button"
import "./styles/blocks-gallery.css"

const sources = {
  ...import.meta.glob<string>(["./blocks/**/*.tsx", "./blocks/hooks/*.ts", "./blocks/dashboard-01/data.json"], { query: "?raw", import: "default", eager: true }),
  ...import.meta.glob<string>(["./lib/utils.ts", "./styles/tokens.css", "./styles/upstream.css"], { query: "?raw", import: "default", eager: true }),
}
type Block = (typeof catalog)[number]
const categories = [{ slug: "", label: "精选" }, { slug: "dashboard", label: "仪表盘" }, { slug: "sidebar", label: "侧边栏" }, { slug: "login", label: "登录" }, { slug: "signup", label: "注册" }]

function useTheme() {
  const [theme, setTheme] = React.useState(document.documentElement.dataset.theme || "light")
  React.useEffect(() => {
    const observer = new MutationObserver(() => setTheme(document.documentElement.dataset.theme || "light"))
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] })
    return () => observer.disconnect()
  }, [])
  return theme
}

function BlockViewer({ block, theme }: { block: Block; theme: string }) {
  const [view, setView] = React.useState("preview")
  const [size, setSize] = React.useState("desktop")
  const [activeFile, setActiveFile] = React.useState(block.files[0])
  const [revision, setRevision] = React.useState(0)
  const [copied, setCopied] = React.useState("")
  const files = [...block.files, ...Object.keys(sources).filter(path => path.startsWith("./blocks/ui/") || path.startsWith("./blocks/hooks/")).map(path => `src/${path.slice(2)}`)]
  files.push("src/lib/utils.ts", "src/styles/tokens.css", "src/styles/upstream.css")
  const fileGroups = new Map<string, string[]>()
  for (const file of files) {
    const folder = file.includes(`/blocks/${block.name}/`) ? block.name : file.split("/").slice(1, -1).join("/")
    fileGroups.set(folder, [...(fileGroups.get(folder) ?? []), file])
  }
  const code = sources[`./${activeFile.slice(4)}`] ?? ""
  const url = `/block-preview.html?name=${block.name}&theme=${theme}`
  const installCommand = `node scripts/hdesign-ui.mjs add ${block.name} --cwd ../my-app`
  async function copy(text: string, key: string) {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(key)
    } catch {
      setCopied("failed")
    }
  }
  React.useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(""), 2000)
    return () => window.clearTimeout(timer)
  }, [copied])
  return <article id={block.name} className="hd-block-viewer" aria-label={block.title}>
    <div className="hd-block-toolbar">
      <div className="hd-block-view-tabs" role="group" aria-label={`${block.name} 展示方式`}>
        <button type="button" aria-pressed={view === "preview"} onClick={() => setView("preview")}>预览</button>
        <button type="button" aria-pressed={view === "code"} onClick={() => setView("code")}>代码</button>
      </div>
      <a className="hd-block-title" href={`#${block.name}`}>{block.title}<span>{block.name}</span></a>
      <div className="hd-block-toolbar-actions">
        <div className="hd-block-devices" role="group" aria-label={`${block.name} 预览宽度`}>
          {[{ value: "desktop", label: "桌面", Icon: IconDeviceDesktop }, { value: "tablet", label: "平板", Icon: IconDeviceTablet }, { value: "mobile", label: "手机", Icon: IconDeviceMobile }].map(({ value, label, Icon }) => <button key={value} type="button" title={label} aria-label={label} aria-pressed={size === value} onClick={() => { setSize(value); setView("preview") }}><Icon size={16} /></button>)}
          <a href={url} target="_blank" rel="noreferrer" aria-label={`独立打开 ${block.name}`} title="独立打开"><IconExternalLink size={16} /></a>
          <button type="button" aria-label={`重置 ${block.name} 预览`} title="重置预览" onClick={() => setRevision(value => value + 1)}><IconRefresh size={16} /></button>
        </div>
        <Button variant="outline" size="sm" className="hd-block-install" aria-label={`复制 ${block.name} 安装命令`} onClick={() => void copy(installCommand, "command")}>
          {copied === "command" ? <IconCheck size={16} /> : <IconTerminal size={16} />}<code>add {block.name}</code>
        </Button>
      </div>
    </div>
    {view === "preview" ? <div className="hd-block-preview-shell">
      <iframe key={`${theme}-${revision}`} className={`hd-block-frame hd-block-frame-${size}`} style={{ height: ["dashboard", "sidebar"].includes(block.category) ? 930 : block.category === "signup" ? 900 : 760 }} src={url} title={`${block.title} 交互预览`} loading="lazy" />
    </div> : <div className="hd-block-source">
      <nav aria-label={`${block.name} 源码文件`}>
        <p>文件</p>
        {[...fileGroups].map(([folder, group]) => <details key={folder} open><summary><IconFolder size={14} />{folder}</summary>{group.map(file => <button type="button" key={file} aria-current={activeFile === file ? "true" : undefined} onClick={() => setActiveFile(file)}><IconFile size={14} /><span>{file.split("/").pop()}</span></button>)}</details>)}
      </nav>
      <div className="hd-block-source-file">
        <div><span>{activeFile}</span><button type="button" aria-label={`复制 ${activeFile}`} onClick={() => void copy(code, "source")}>{copied === "source" ? <IconCheck size={16} /> : <IconCopy size={16} />}</button></div>
        <pre tabIndex={0}><code>{code}</code></pre>
      </div>
    </div>}
    <div className="hd-block-caption"><code>{installCommand}</code><span role="status">{copied === "failed" ? "复制失败，请手动复制命令。" : copied ? "已复制" : "在 HDesign 源码目录执行 · npm 发布暂缓"}</span></div>
  </article>
}

export function BlocksGallery({ navigate }: { navigate: (path: string) => void }) {
  const theme = useTheme()
  const category = sitePath(location.pathname).split("/")[2] ?? ""
  const blocks = catalog.filter(block => category ? block.category === category : block.featured)
  return <main className="hd-blocks-page">
    <header className="hd-blocks-heading">
      <h1>为 Web 构建的页面区块</h1>
      <p>简洁、现代的页面区块。复制到你的应用，适用于 React 项目。源码开放，自由定制。</p>
      <div className="hd-blocks-heading-actions"><Button asChild><a href="#blocks">浏览区块</a></Button><Button variant="secondary" onClick={() => navigate("/docs/components")}>查看组件</Button></div>
    </header>
    <nav id="blocks" className="hd-blocks-categories" aria-label="区块分类">
      {categories.map(item => <a key={item.slug} href={`/blocks${item.slug ? `/${item.slug}` : ""}`} aria-current={category === item.slug ? "page" : undefined} onClick={event => { if (!event.ctrlKey && !event.metaKey && !event.shiftKey && event.button === 0) { event.preventDefault(); navigate(`/blocks${item.slug ? `/${item.slug}` : ""}`) } }}>{item.label}</a>)}
      <span>{blocks.length} 个区块</span>
    </nav>
    <div className="hd-blocks-list">{blocks.map(block => <BlockViewer key={block.name} block={block} theme={theme} />)}</div>
    {!blocks.length && <p className="hd-blocks-empty">此分类尚未接入区块，请查看登录或注册分类。</p>}
    {!category && <div className="hd-blocks-more"><Button variant="outline" onClick={() => navigate("/blocks/login")}>浏览更多区块</Button></div>}
  </main>
}
