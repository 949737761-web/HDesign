import * as React from "react"
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "./components/dialog"
import { HDesignIcon } from "./icons"
import { IconBrandNextjs, IconBrandVite, IconBrandLaravel, IconBrandReact, IconBrandAstro, IconLayersIntersect, IconHandFinger, IconWorld, IconRoute } from "@tabler/icons-react"
import { createConfig } from "./create-command"
import { parseCreateQuery } from "./create-state"
import { projectTemplates } from "../registry/project-options.mjs"
import { createThemeCss } from "../registry/create-theme.mjs"
import { buildProjectCommand, packageManagers, projectOptionsFromQuery, type ApplyMode, type PackageManager, type ProjectMode } from "./create-project"

const templateIcons = [IconBrandNextjs, IconBrandVite, IconRoute, IconBrandLaravel, IconBrandReact, IconBrandAstro]
const modes = [{ value: "new-project", label: "新项目" }, { value: "existing-project", label: "现有项目" }, { value: "theme", label: "主题" }] as const
const applyModes = [{ value: "full", label: "完整预设", description: "应用组件样式、主题与字体，保留已有组件源码。" }, { value: "theme", label: "仅主题", description: "应用颜色、圆角与图表变量，保留组件和字体。" }, { value: "font", label: "仅字体", description: "只更新正文和标题字体，保留组件与颜色。" }] as const
export function CreateCodeDialog({ query }: { query: string }) {
  const [open, setOpen] = React.useState(false)
  const [mode, setMode] = React.useState<ProjectMode>("new-project")
  const [manager, setManager] = React.useState<PackageManager>(() => { try { const value = localStorage.getItem("hdesign-package-manager") as PackageManager; return packageManagers.includes(value) ? value : "pnpm" } catch { return "pnpm" } })
  const [apply, setApply] = React.useState<ApplyMode>("full")
  const [copied, setCopied] = React.useState(false)
  const [local, setLocal] = React.useState(true)
  const [copyError, setCopyError] = React.useState("")
  const trigger = React.useRef<HTMLElement | null>(null)
  const options = parseCreateQuery(query).options
  const project = projectOptionsFromQuery(query)
  React.useEffect(() => { const show = () => { trigger.current = document.activeElement as HTMLElement; setOpen(true) }; window.addEventListener("hdesign:open-create-code", show); return () => window.removeEventListener("hdesign:open-create-code", show) }, [])
  React.useEffect(() => { if (!copied) return; const timer = window.setTimeout(() => setCopied(false), 2000); return () => window.clearTimeout(timer) }, [copied])
  React.useEffect(() => { setCopied(false); setCopyError("") }, [mode, query, manager, apply, local])
  const updateProject = (next: Partial<typeof project>) => window.dispatchEvent(new CustomEvent("hdesign:create-project-options", { detail: { ...project, ...next } }))
  const command = buildProjectCommand(options, project, mode, apply, manager, local)
  const theme = createThemeCss(createConfig(options))
  const commandNote = !local
    ? "包命令在公共 npm 发布后可用。"
    : mode === "existing-project"
      ? "在已初始化的应用目录执行。将 HDesign 源码仓库放在应用旁，或调整命令中的路径。"
      : project.template === "laravel"
        ? "在新项目的上一级目录执行。Laravel 需要 PHP 和 Composer，并选择 React Starter Kit。"
        : project.monorepo
          ? "在新项目的上一级目录执行。Monorepo 使用 pnpm 安装依赖。"
          : "在新项目的上一级目录执行。已有 HDesign 源码时可跳过克隆。"
  const copy = async () => { try { await navigator.clipboard.writeText(mode === "theme" ? theme : command); setCopied(true); setCopyError("") } catch { setCopyError("复制失败，请手动选择代码复制。") } }
  const chooseManager = (next: PackageManager) => { setManager(next); try { localStorage.setItem("hdesign-package-manager", next) } catch { /* Preference storage is optional. */ } }
  const optionToggle = (key: "pointer" | "monorepo" | "rtl", label: string, Icon: typeof IconWorld) => <label className={`hd-project-option${key === "monorepo" && project.template === "laravel" ? " is-disabled" : ""}`}><span><Icon size={16} stroke={1.5} />{label}</span><input type="checkbox" role="switch" aria-label={label} checked={project[key]} disabled={key === "monorepo" && project.template === "laravel"} onChange={event => updateProject({ [key]: event.target.checked })} /></label>
  return <Dialog open={open} onOpenChange={setOpen}><DialogContent className="hd-project-dialog" aria-describedby="hd-project-description" onCloseAutoFocus={event => { event.preventDefault(); trigger.current?.focus() }}>
    <DialogTitle className="hd-sr-only">获取 HDesign 代码</DialogTitle><DialogDescription id="hd-project-description" className="hd-sr-only">选择项目类型、框架和组件实现，复制命令或主题变量。</DialogDescription>
    <header className="hd-project-header"><div className="hd-project-modes" role="tablist" aria-label="项目类型">{modes.map((item, index) => <button key={item.value} type="button" role="tab" id={`hd-project-tab-${item.value}`} aria-selected={mode === item.value} aria-controls={`hd-project-panel-${mode}`} tabIndex={mode === item.value ? 0 : -1} onClick={() => setMode(item.value)} onKeyDown={event => { if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return; event.preventDefault(); const next = event.key === "Home" ? 0 : event.key === "End" ? 2 : (index + (event.key === "ArrowLeft" ? 2 : 1)) % 3; setMode(modes[next].value); document.getElementById(`hd-project-tab-${modes[next].value}`)?.focus() }}>{item.label}</button>)}</div></header>
    <div className="hd-project-scroll" role="tabpanel" id={`hd-project-panel-${mode}`} aria-labelledby={`hd-project-tab-${mode}`}>
      {mode === "new-project" && <div className="hd-project-fields"><fieldset><legend>模板</legend><div className="hd-project-template-grid">{projectTemplates.map((item, index) => { const Icon = templateIcons[index]; return <label key={item.value} className="hd-project-choice"><Icon size={16} stroke={1.5} /><span>{item.title}</span><input type="radio" name="hd-project-template" value={item.value} checked={project.template === item.value} onChange={() => updateProject({ template: item.value, monorepo: item.value === "laravel" ? false : project.monorepo })} /></label> })}</div></fieldset>
      <fieldset><legend>组件库</legend><div className="hd-project-library-grid">{[["Base UI", "base"], ["React Aria", "aria"], ["Radix UI", "radix"]].map(([label, value]) => <label className="hd-project-choice" key={value}><span>{label}</span><input type="radio" name="hd-project-library" checked={createConfig(options).library === value} onChange={() => window.dispatchEvent(new CustomEvent("hdesign:create-library", { detail: label }))} /></label>)}</div></fieldset>
      <fieldset className="hd-project-switches"><legend className="hd-sr-only">项目选项</legend>{optionToggle("pointer", "按钮使用手型光标", IconHandFinger)}{optionToggle("monorepo", "创建 Monorepo", IconLayersIntersect)}{optionToggle("rtl", "启用 RTL 支持", IconWorld)}</fieldset></div>}
      {mode === "existing-project" && <div className="hd-project-fields"><fieldset><legend>应用预设</legend><p className="hd-project-description">选择要应用的预设内容。</p><div className="hd-project-apply-grid">{applyModes.map(item => <label className="hd-project-choice" key={item.value}><span><strong>{item.label}</strong><small>{item.description}</small></span><input type="radio" name="hd-project-apply" checked={apply === item.value} onChange={() => setApply(item.value)} /></label>)}</div></fieldset></div>}
      {mode === "theme" ? <><div className="hd-project-fields"><fieldset><legend>主题变量</legend><p className="hd-project-description">复制当前预设的浅色与深色 CSS 变量。</p><div className="hd-project-code"><div className="hd-project-code-toolbar"><span>globals.css</span><button type="button" aria-label="复制主题" onClick={copy}><HDesignIcon name={copied ? "check" : "copy"} size={16} /></button></div><pre className="hd-project-theme-code" tabIndex={0}><code>{theme}</code></pre></div></fieldset></div><footer className="hd-project-footer"><button type="button" className="hd-project-copy" onClick={copy}>{copied ? "已复制" : "复制主题"}</button></footer></> : <footer className="hd-project-footer"><div className="hd-project-code"><div className="hd-project-code-toolbar"><div role="tablist" aria-label="包管理器">{packageManagers.map((value, index) => <button type="button" key={value} role="tab" aria-selected={manager === value} tabIndex={manager === value ? 0 : -1} onClick={() => chooseManager(value)} onKeyDown={event => { if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return; event.preventDefault(); const next = packageManagers[(index + (event.key === "ArrowLeft" ? 3 : 1)) % 4]; chooseManager(next); (event.currentTarget.parentElement?.children[packageManagers.indexOf(next)] as HTMLElement)?.focus() }}>{value}</button>)}</div><button type="button" aria-label="复制命令" onClick={copy}><HDesignIcon name={copied ? "check" : "copy"} size={16} /></button></div><pre tabIndex={0}><code>{command}</code></pre></div><button type="button" className="hd-project-copy" onClick={copy}>{copied ? "已复制" : "复制命令"}</button><button type="button" className="hd-project-local" onClick={() => setLocal(value => !value)}>{local ? "查看发布后命令" : "查看本地源码命令"}</button><p className="hd-project-install-note">{commandNote}</p></footer>}
      {copyError && <p className="hd-project-error" role="alert">{copyError}</p>}
    </div>
  </DialogContent></Dialog>
}
