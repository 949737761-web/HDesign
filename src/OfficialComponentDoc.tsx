import * as React from "react"
import catalog from "./official/doc-index.json"
import { Button } from "./components/button"
import { CopyPageMenu } from "./components/copy-page-menu"
import { HDesignIcon } from "./icons"
import { InstallCommand } from "./InstallationPage"
import { markdownTableCells } from "./doc-markdown"
import { siteUrl } from "./site-url"
import { componentSources, sourceLabels, componentSourceFromPath, type ComponentSource } from "./component-source"

type Source = ComponentSource
type Namespace = "components" | "ai-elements"
type Example = { name: string; title: string; description: string; direction: string; style: string; previewClassName: string; align: string; hideCode: boolean; block: boolean; file: string }
type DocBlock = { type: "prose"; text: string } | { type: "code"; index: number } | { type: "example"; name: string }
type Doc = { title: string; description: string; introduction?: string[]; api?: string; apiContent?: string[]; kind: "primitive" | "composition" | "example"; sourceName: string | null; sourceFile: string; installNames: string[]; dependencies: string[]; extraDependencies: string[]; usage: string[]; examples: Example[]; sections: Array<{ id: string; title: string; paragraphs: string[]; code: string[]; examples: string[]; blocks: DocBlock[] }> }
type DocSummary = { title: string; description: string }
const indexes = catalog as Record<Namespace, Record<Source, Record<string, DocSummary>>>
const pages = import.meta.glob<{ default: Doc }>("./official/doc-pages/*/*/*.json")
const pageCache = new Map<string, Doc>()
export const officialComponentNames = Object.keys(indexes.components.base)
const raw = import.meta.glob(["./official/**/*.tsx", "./official/**/*.ts"], { query: "?raw", import: "default" })
function consumerSource(file: string, source: string) {
  return source.replace(/from "(\.[^\"]+)"/g, (original, module: string) => {
    const parts = file.split("/").slice(0, -1)
    for (const part of module.split("/")) { if (part === "..") parts.pop(); else if (part !== ".") parts.push(part) }
    const [, type, ...rest] = parts
    const name = rest.join("/")
    if (type === "ui" || type === "examples") return `from "@/components/${type}/${name}"`
    if (type === "app-components") return `from "@/components/hdesign/${name}"`
    if (type === "lib") return `from "@/lib/hdesign-${name}"`
    if (type === "hooks" || type === "app-hooks") return `from "@/hooks/${type === "app-hooks" ? "hdesign-" : ""}${name}"`
    const shared: Record<string, string> = { "shared/icons": "@/icons/hdesign-official", "shared/lucide-icons": "@/icons/hdesign-glyphs", "shared/language-selector": "@/lib/hdesign-language-selector", "shared/link": "@/components/hdesign/link", "shared/image": "@/components/hdesign/image" }
    return shared[parts.join("/")] ? `from "${shared[parts.join("/")]}"` : original
  })
}
function useSource(file: string) {
  const [code, setCode] = React.useState("")
  React.useEffect(() => {
    let active = true
    setCode("")
    raw[`./official/${file}`]?.().then((value) => { if (active) setCode(consumerSource(file, String(value))) })
    return () => { active = false }
  }, [file])
  return code
}
async function copy(value: string) {
  try { await navigator.clipboard.writeText(value); window.dispatchEvent(new CustomEvent("hdesign:toast", { detail: "源码已复制" })) }
  catch { window.dispatchEvent(new CustomEvent("hdesign:toast", { detail: "复制失败，请手动选择源码复制" })) }
}
function DocInline({ text }: { text: string }) {
  return <>{text.split(/(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, index) => {
    if (part.startsWith("`")) return <code key={index}>{part.slice(1, -1)}</code>
    if (part.startsWith("**")) return <strong key={index}>{part.slice(2, -2)}</strong>
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (link && /^(?:https?:\/\/|\/|#)/.test(link[2])) return <a key={index} href={siteUrl(link[2])} target={link[2].startsWith("http") ? "_blank" : undefined} rel={link[2].startsWith("http") ? "noreferrer" : undefined}>{link[1]}</a>
    return part
  })}</>
}
function DocParagraph({ text }: { text: string }) {
  const lines = text.trim().split("\n").filter(Boolean)
  if (lines.length > 1 && /^\s*\|/.test(lines[0]) && /^\s*\|?[\s|:-]+\|?\s*$/.test(lines[1])) {
    const cells = markdownTableCells
    return <div className="hd-doc-markdown-table"><table><thead><tr>{cells(lines[0]).map((cell, i) => <th key={i}><DocInline text={cell} /></th>)}</tr></thead><tbody>{lines.slice(2).map((line, i) => <tr key={i}>{cells(line).map((cell, j) => <td key={j}><DocInline text={cell} /></td>)}</tr>)}</tbody></table></div>
  }
  if (lines.length && lines.every((line) => /^\s*[-*] /.test(line))) return <ul>{lines.map((line, index) => <li key={index}><DocInline text={line.replace(/^\s*[-*] /, "")} /></li>)}</ul>
  if (lines.length && lines.every((line) => /^\s*\d+\. /.test(line))) return <ol>{lines.map((line, index) => <li key={index}><DocInline text={line.replace(/^\s*\d+\. /, "")} /></li>)}</ol>
  if (/^> /.test(lines[0] ?? "")) return <blockquote><DocInline text={lines.map((line) => line.replace(/^> ?/, "")).join(" ")} /></blockquote>
  if (/^### /.test(lines[0] ?? "")) return <><h3><DocInline text={lines[0].slice(4)} /></h3>{lines.length > 1 && <p><DocInline text={lines.slice(1).join(" ")} /></p>}</>
  return <p><DocInline text={text.replace(/\s+/g, " ")} /></p>
}
export function SourceCode({ code, label = "复制源码", filename }: { code: string; label?: string; filename?: string }) {
  const displayed = code.replace(/^\/\/ Adapted from shadcn\/ui MIT[^\n]*\n/, "")
  return <div className="hd-official-code">{filename && <div className="hd-official-code-filename">{filename}</div>}<button type="button" aria-label={label} disabled={!code} onClick={() => copy(code)}><HDesignIcon name="copy" size={16} /></button><pre tabIndex={0}><code>{displayed.split("\n").map((line, index) => <span className="hd-code-line" key={index}><i aria-hidden="true">{index + 1}</i><span>{line.split(/("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b(?:import|from|export|default|function|return|const|let|type|interface|true|false|null)\b|\/\/.*$)/g).map((part, token) => <span key={token} className={/^["']/.test(part) ? "hd-syntax-string" : /^(import|from|export|default|function|return|const|let|type|interface|true|false|null)$/.test(part) ? "hd-syntax-keyword" : part.startsWith("//") ? "hd-syntax-comment" : undefined}>{part}</span>)}</span></span>)}</code></pre></div>
}
function LivePreview({ source, example, minimumHeight = 288 }: { source: Source | "guide"; example: Example; minimumHeight?: number }) {
  const frame = React.useRef<HTMLIFrameElement>(null)
  const space = React.useRef<HTMLDivElement>(null)
  const [height, setHeight] = React.useState(minimumHeight)
  const [expanded, setExpanded] = React.useState(false)
  const [modal, setModal] = React.useState(false)
  const [clip, setClip] = React.useState<string>()
  const [previewBounds, setPreviewBounds] = React.useState<{ x: number; y: number; width: number; height: number }>()
  const [floatingBounds, setFloatingBounds] = React.useState<Array<{ x: number; y: number; width: number; height: number }>>([])
  const [visible, setVisible] = React.useState(false)
  const [loaded, setLoaded] = React.useState(false)
  React.useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) { setLoaded(true); observer.disconnect() }
    }, { rootMargin: "200px 0px" })
    if (space.current) observer.observe(space.current)
    return () => observer.disconnect()
  }, [])
  const send = React.useCallback((full = expanded) => {
    const bounds = space.current?.getBoundingClientRect()
    frame.current?.contentWindow?.postMessage({ type: "hdesign:example-theme", dark: document.documentElement.dataset.theme === "dark", expanded: full, modal, anchor: bounds ? { x: bounds.x, y: bounds.y, width: bounds.width, height: bounds.height } : null }, window.location.origin)
  }, [expanded, modal])
  React.useEffect(() => {
    const receive = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || event.source !== frame.current?.contentWindow) return
      if (event.data?.type === "hdesign:example-ready") send()
      if (event.data?.type === "hdesign:example-state") {
        if (typeof event.data.modal !== "boolean") return
        const full = event.data.modal || event.data.floating === true
        setModal(event.data.modal)
        setExpanded(full)
        setFloatingBounds(Array.isArray(event.data.floatingBounds) ? event.data.floatingBounds.filter((box: Record<string, unknown>) => [box?.x, box?.y, box?.width, box?.height].every(value => typeof value === "number" && Number.isFinite(value))) : [])
        if (!full && typeof event.data.height === "number") setHeight(Math.min(1200, Math.max(minimumHeight, event.data.height)))
      }
    }
    window.addEventListener("message", receive)
    const observer = new MutationObserver(() => send())
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] })
    const reposition = () => {
      const bounds = space.current?.getBoundingClientRect()
      if (bounds) { setClip(`inset(${bounds.top}px ${window.innerWidth - bounds.right}px ${window.innerHeight - bounds.bottom}px ${bounds.left}px)`); setPreviewBounds({ x: bounds.x, y: bounds.y, width: bounds.width, height: bounds.height }); setVisible(bounds.bottom > 0 && bounds.top < window.innerHeight) }
      send()
    }
    window.addEventListener("resize", reposition)
    window.addEventListener("scroll", reposition, true)
    reposition()
    return () => { window.removeEventListener("message", receive); window.removeEventListener("resize", reposition); window.removeEventListener("scroll", reposition, true); observer.disconnect() }
  }, [send, minimumHeight])
  React.useLayoutEffect(() => {
    const bounds = space.current?.getBoundingClientRect()
    if (bounds) { setClip(`inset(${bounds.top}px ${window.innerWidth - bounds.right}px ${window.innerHeight - bounds.bottom}px ${bounds.left}px)`); setPreviewBounds({ x: bounds.x, y: bounds.y, width: bounds.width, height: bounds.height }); setVisible(bounds.bottom > 0 && bounds.top < window.innerHeight) }
    send(expanded)
  }, [expanded, height, send])
  React.useEffect(() => {
    if (!modal) return
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => { document.body.style.overflow = previous }
  }, [modal])
  React.useEffect(() => {
    if (!expanded || modal) return
    const dismiss = () => frame.current?.contentWindow?.postMessage({ type: "hdesign:example-dismiss" }, window.location.origin)
    document.addEventListener("pointerdown", dismiss, true)
    return () => document.removeEventListener("pointerdown", dismiss, true)
  }, [expanded, modal])
  // The iframe may span the viewport for portals, but non-modal content must
  // only intercept pointers within its preview and the visible floating boxes.
  const floatingClip = previewBounds ? `path("${[previewBounds, ...floatingBounds].map(box => `M${box.x} ${box.y}h${box.width}v${box.height}h${-box.width}Z`).join(" ")}")` : clip
  return <div ref={space} className="hd-official-frame-space" style={{ height, minHeight: minimumHeight }}><iframe ref={frame} title={`${example.title} · ${example.name}`} className={`hd-official-example-frame${expanded ? " is-expanded" : ""}`} src={loaded ? siteUrl(`/doc-example.html?source=${source}&name=${example.name}&dir=${example.direction}&align=${example.align}&style=${example.style}&block=${example.block}&class=${encodeURIComponent(example.previewClassName)}&minHeight=${minimumHeight}`) : undefined} style={{ clipPath: expanded ? modal ? undefined : floatingClip : clip, visibility: loaded && clip && (visible || expanded) ? undefined : "hidden" }} onLoad={() => send()} loading="lazy" /></div>
}

export function GuideExample({ name, title }: { name: string; title: string }) {
  const [show, setShow] = React.useState(false)
  const [code, setCode] = React.useState("")
  React.useEffect(() => {
    if (!show) return
    let active = true
    const files = import.meta.glob<string>("./guide-examples/*.tsx", { query: "?raw", import: "default" })
    files[`./guide-examples/${name}.tsx`]?.().then(source => {
      if (active) setCode(source.replaceAll("../official/base/ui/", "@/components/ui/").replaceAll("../foundation/", "@/components/").replaceAll('storageKey="hdesign-guide-theme"', 'storageKey="hdesign-theme"'))
    })
    return () => { active = false }
  }, [name, show])
  return <div className="hd-component-doc-preview" role="region" aria-label={title}>
    <LivePreview source="guide" example={{ name, title, description: "", direction: "ltr", align: "center", style: "nova", previewClassName: "", block: false, hideCode: false, file: "" }} />
    <div className="hd-official-source-preview is-expanded">
      <Button className="hd-official-expand-code" variant="outline" size="sm" onClick={() => setShow(value => !value)} aria-expanded={show}>{show ? "隐藏代码" : "查看代码"}</Button>
      {show && <SourceCode code={code} filename={`${name}.tsx`} />}
    </div>
  </div>
}
function ExampleBlock({ source, example, main = false, heading = true, minimumHeight = 288 }: { source: Source; example: Example; main?: boolean; heading?: boolean; minimumHeight?: number }) {
  const code = useSource(example.file)
  const [show, setShow] = React.useState(false)
  return <section id={main ? "preview" : example.name} className={main ? "hd-official-main-preview" : "hd-doc-section hd-official-example"}>
    {!main && heading && <><h2>{example.title}</h2>{example.description && <DocParagraph text={example.description} />}</>}
    {show && example.style === "rhea" && <p className="hd-official-local-install">此示例使用官方 Rhea 样式；在示例容器上添加 <code>className="style-rhea"</code>。安装器已包含对应样式文件。</p>}
    <div className="hd-component-doc-preview" role="region" aria-label={`${example.title} 示例`}><LivePreview source={source} example={example} minimumHeight={minimumHeight} />{!example.hideCode && <div className={`hd-official-source-preview${show ? " is-expanded" : ""}`}>{show && <InstallCommand command={`node scripts/hdesign-ui.mjs source add ${example.name} --base ${source} --cwd ../my-app`} />}<SourceCode code={code} label={`复制${example.title}示例源码`} filename={`components/examples/${example.name}.tsx`} /><Button size="sm" variant="outline" className="hd-official-expand-code" onClick={() => setShow((value) => !value)} aria-expanded={show}>{show ? "隐藏代码" : "查看代码"}</Button></div>}</div>
  </section>
}
export function OfficialComponentDoc({ name, navigate, namespace = "components" }: { name: string; navigate: (path: string) => void; namespace?: Namespace }) {
  const source = componentSourceFromPath(window.location.pathname)
  const docs = indexes[namespace]
  const key = `./official/doc-pages/${namespace}/${source}/${name}.json`
  const [loaded, setLoaded] = React.useState<{ key: string; doc: Doc } | null>(() => pageCache.has(key) ? { key, doc: pageCache.get(key)! } : null)
  const [error, setError] = React.useState(false)
  const [attempt, setAttempt] = React.useState(0)
  React.useEffect(() => {
    let active = true
    setError(false)
    if (!docs[source]?.[name]) return
    const cached = pageCache.get(key)
    if (cached) { setLoaded({ key, doc: cached }); return }
    pages[key]?.().then(module => {
      pageCache.set(key, module.default)
      if (active) setLoaded({ key, doc: module.default })
    }).catch(() => { if (active) setError(true) })
    return () => { active = false }
  }, [key, docs, source, name, attempt])
  if (!docs[source]?.[name]) return <main className="hd-docs-page hd-docs-article"><article className="hd-doc-article"><h1>{docs.base[name]?.title ?? name}</h1><p className="hd-lead">官方当前没有提供此组件的 {sourceLabels[source]} 实现。请选择下方已有的实现。</p><SourceTabs name={name} source={source} navigate={navigate} namespace={namespace} /></article></main>
  if (error) return <main className="hd-docs-page hd-docs-article"><article className="hd-doc-article"><h1>{docs[source][name].title}</h1><p role="alert">文档加载失败，请重试。</p><Button variant="outline" onClick={() => setAttempt(value => value + 1)}>重新加载</Button></article></main>
  if (loaded?.key !== key) return <main className="hd-docs-page hd-docs-article"><article className="hd-doc-article"><p role="status">正在加载{docs[source][name].title}文档…</p></article></main>
  return <ComponentDocContent key={key} name={name} source={source} doc={loaded.doc} navigate={navigate} namespace={namespace} />
}
function SourceTabs({ name, source, navigate, namespace = "components" }: { name: string; source: Source; navigate: (path: string) => void; namespace?: Namespace }) {
  const docs = indexes[namespace]
  const available = componentSources.filter(item => !!docs[item]?.[name])
  const focusable = available.includes(source) ? source : available[0]
  return <div className="hd-component-source-tabs" role="tablist" aria-label="组件实现">{componentSources.map(item => <button key={item} type="button" role="tab" disabled={!available.includes(item)} title={!available.includes(item) ? "官方未提供此实现" : undefined} tabIndex={focusable === item ? 0 : -1} aria-selected={source === item} className={source === item ? "is-active" : ""} onClick={() => navigate(`/docs/${namespace}/${item}/${name}`)} onKeyDown={event => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return
    event.preventDefault()
    const current = available.indexOf(item)
    const next = event.key === "Home" ? available[0] : event.key === "End" ? available.at(-1)! : available[(current + (event.key === "ArrowLeft" ? -1 : 1) + available.length) % available.length]
    navigate(`/docs/${namespace}/${next}/${name}`)
    window.requestAnimationFrame(() => document.querySelector<HTMLButtonElement>('.hd-component-source-tabs [aria-selected="true"]')?.focus())
  }}>{sourceLabels[item]}</button>)}</div>
}
function ComponentDocContent({ name, source, navigate, doc, namespace }: { name: string; source: Source; navigate: (path: string) => void; doc: Doc; namespace: Namespace }) {
  const docs = indexes[namespace]
  const componentSource = useSource(doc.sourceFile)
  const installNames = doc.installNames.join(" ")
  const sourceFilename = doc.sourceName ? `components/ui/${doc.sourceName}.tsx` : `components/examples/${doc.examples[0]?.name}.tsx`
  const [manual, setManual] = React.useState(false)
  const sourceComponents = Object.keys(docs.base).filter(item => !!docs[source][item])
  const index = sourceComponents.indexOf(name)
  const previous = sourceComponents[index - 1], next = sourceComponents[index + 1]
  return <main className="hd-docs-page hd-docs-article hd-component-doc hd-official-component-doc"><article className="hd-doc-article">
    <div className="hd-doc-title-row"><div><h1>{doc.title}</h1><p className="hd-lead">{doc.description}</p></div><div className="hd-doc-actions"><CopyPageMenu title={doc.title} /><Button variant="outline" size="icon" aria-label="上一个组件" disabled={!previous} onClick={() => navigate(`/docs/${namespace}/${source}/${previous}`)}><HDesignIcon name="chevron-left" size={16} /></Button><Button variant="outline" size="icon" aria-label="下一个组件" disabled={!next} onClick={() => navigate(`/docs/${namespace}/${source}/${next}`)}><HDesignIcon name="chevron-right" size={16} /></Button></div></div>
    <SourceTabs name={name} source={source} navigate={navigate} namespace={namespace} />
    {doc.examples[0] && <ExampleBlock key={`${source}-${doc.examples[0].name}`} source={source} example={doc.examples[0]} main minimumHeight={namespace === "ai-elements" ? 240 : 288} />}
    {!!doc.introduction?.length && <div className="hd-doc-section hd-official-introduction">{doc.introduction.map((text, index) => <DocParagraph key={index} text={text} />)}</div>}
    <section id="installation" className="hd-doc-section"><h2>安装</h2>
      {doc.kind === "composition" && <p>此组件由 {doc.installNames.map((primitive, index) => <React.Fragment key={primitive}>{index > 0 && "、"}<a href={`/docs/components/${source}/${primitive}`}>{primitive}</a></React.Fragment>)} 组合而成。先安装这些基础组件，再复制示例源码。</p>}
      {doc.kind === "example" && <p>{namespace === "ai-elements" ? "此模式由现有组件组合而成。下面的命令会同时安装完整示例、所需组件、工具函数和依赖。" : "此页面展示工具类的组合用法，没有独立的根组件。安装下方完整示例，或复制源码到项目。"}</p>}
      <div className="hd-install-method-tabs" role="tablist" aria-label="安装方式">{[false, true].map((item) => <button type="button" key={String(item)} role="tab" aria-selected={manual === item} tabIndex={manual === item ? 0 : -1} className={manual === item ? "is-active" : ""} onClick={() => setManual(item)} onKeyDown={(event) => { if (["ArrowLeft", "ArrowRight"].includes(event.key)) { event.preventDefault(); setManual(!manual); (event.currentTarget.parentElement?.children[item ? 0 : 1] as HTMLElement)?.focus() } }}>{item ? "手动" : "命令"}</button>)}</div>
      {manual ? <><p>安装依赖后，将源码和 {namespace === "ai-elements" ? "Rhea" : "Nova"} 样式添加到项目；下方代码对应当前实现。组合示例需要的工具函数可用命令模式一并安装。</p><InstallCommand command={`npm install ${doc.dependencies.join(" ")}`} /><SourceCode code={componentSource} filename={sourceFilename} /></> : <InstallCommand command={`node scripts/hdesign-ui.mjs source add ${installNames} --base ${source} --cwd ../my-app`} />}
      <p className="hd-official-local-install">当前可在本地运行 <code>node scripts/hdesign-ui.mjs source add {installNames} --base {source} --cwd &lt;项目目录&gt;</code>。{namespace === "ai-elements" && <>在示例容器上添加 <code>style-rhea</code>，并导入生成的 <code>hdesign-official.css</code>。示例使用本地演示数据，工具、终端和模型由消费项目接入。</>}公共 npm 发布仍待配置。</p>
    </section>
    {!manual && doc.extraDependencies.length > 0 && <div className="hd-doc-section hd-official-extra-dependencies"><p>此组合示例还需要以下依赖：</p><InstallCommand command={`npm install ${doc.extraDependencies.join(" ")}`} /></div>}
    {doc.usage.length > 0 && <section id="usage" className="hd-doc-section"><h2>用法</h2>{doc.usage.map((code, part) => <SourceCode key={part} code={code} label={`复制用法 ${part + 1}`} />)}</section>}
    {doc.sections.map((section) => <section key={section.id} id={section.id} className="hd-doc-section"><h2>{section.title}</h2>{section.blocks.map((block, index) => {
      if (block.type === "prose") return <DocParagraph key={index} text={block.text} />
      if (block.type === "code") return <SourceCode key={index} code={section.code[block.index]} />
      const example = doc.examples.find((item) => item.name === block.name)
      return example ? <ExampleBlock key={`${source}-${example.name}`} source={source} example={example} heading={false} minimumHeight={namespace === "ai-elements" ? 240 : 288} /> : null
    })}</section>)}
<section id="api-reference" className="hd-doc-section"><h2>API 参考</h2><p>源码、属性类型与上方安装命令保持一致。当前选择 <strong>{sourceLabels[source]}</strong> 版本，具体依赖以此页面安装说明为准。</p><p>{doc.api && <a href={doc.api} target="_blank" rel="noreferrer">查看官方 API 参考 ↗</a>}{doc.kind === "composition" && <>组合示例使用以下组件的属性：{doc.installNames.map((primitive, index) => <React.Fragment key={primitive}>{index > 0 && "、"}<a href={`/docs/components/${source}/${primitive}#api-reference`}>{primitive}</a></React.Fragment>)}。</>}</p>{doc.apiContent?.map((text, index) => <DocParagraph key={index} text={text} />)}<details className="hd-official-component-source"><summary>{doc.sourceName ? "查看完整组件源码与 TypeScript 属性类型" : "查看完整组合示例源码"}</summary><SourceCode code={componentSource} filename={sourceFilename} /></details></section>
    <nav className="hd-doc-pagination" aria-label="组件分页"><button onClick={() => navigate(previous ? `/docs/${namespace}/${source}/${previous}` : `/docs/${namespace}`)}><small>上一个组件</small><strong>{previous ? docs[source][previous].title : "全部组件"}</strong></button><button disabled={!next} onClick={() => navigate(`/docs/${namespace}/${source}/${next}`)}><small>下一个组件</small><strong>{next ? docs[source][next].title : "没有更多组件"}</strong></button></nav>
  </article><aside className="hd-doc-aside"><div className="hd-on-this-page"><p>本页内容</p><a href="#installation">安装</a><a href="#usage">用法</a>{doc.sections.map((section) => <a key={section.id} href={`#${section.id}`}>{section.title}</a>)}<a href="#api-reference">API 参考</a></div><section className="hd-deploy-card"><h2>构建 HDesign 应用</h2><p>使用可编辑源码组合你的界面。</p><Button variant="outline" size="sm" onClick={() => navigate("/create")}>创建项目</Button></section></aside></main>
}
