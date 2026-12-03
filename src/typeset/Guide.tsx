import * as React from "react"
import { IconCheck, IconChevronLeft, IconChevronRight, IconCopy } from "@tabler/icons-react"
import { Button } from "../components/button"
import { CopyPageMenu } from "../components/copy-page-menu"
import { markdownTableCells } from "../doc-markdown"
import { siteUrl } from "../site-url"
import rawMarkdown from "./guide.md?raw"
import "@fontsource-variable/noto-sans-sc"
import "./guide.css"

const markdown = rawMarkdown.replace(/\r\n/g, "\n").trim()
const blocks = markdown.split(/(^\x60\x60\x60[^\n]*\n[\s\S]*?^\x60\x60\x60$)/m).flatMap(block =>
  block.startsWith("\x60\x60\x60") ? [block] : block.trim().split(/\n\n+/).filter(Boolean)
)
const headingPattern = /^## (.+) \{#([a-z-]+)\}$/
const headings = blocks.flatMap(block => {
  const heading = block.match(headingPattern)
  return heading ? [{ title: heading[1], id: heading[2] }] : []
})
const title = blocks[0].replace(/^# /, "")
const lead = blocks[1]

function Inline({ value }: { value: string }) {
  return <>{value.split(/(\x60[^\x60]+\x60|\*\*[^*]+\*\*|\[[^\]]+\]\(\/[^)]+\))/g).map((part, index) => {
    if (part.startsWith("\x60")) return <code key={index}>{part.slice(1, -1)}</code>
    if (part.startsWith("**")) return <strong key={index}>{part.slice(2, -2)}</strong>
    const link = part.match(/^\[([^\]]+)\]\((\/[^)]+)\)$/)
    if (link) return <a key={index} href={link[2]}>{link[1]}</a>
    return part
  })}</>
}

function Code({ value }: { value: string }) {
  const [copied, setCopied] = React.useState(false)
  const [language, ...lines] = value.slice(3).split("\n")
  const code = lines.slice(0, -1).join("\n")
  React.useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1800)
    return () => window.clearTimeout(timer)
  }, [copied])

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
    } catch {
      window.dispatchEvent(new CustomEvent("hdesign:toast", { detail: "复制失败，请手动选择代码复制。" }))
    }
  }

  return <div className="hd-official-code hd-ts-guide-code">
    <button type="button" aria-label={copied ? "已复制代码" : "复制代码"} onClick={copy}>
      {copied ? <IconCheck size={16} aria-hidden /> : <IconCopy size={16} aria-hidden />}
    </button>
    <pre tabIndex={0} aria-label={language + " 代码示例"}><code>{code}</code></pre>
  </div>
}

function BodyBlock({ block }: { block: string }) {
  const heading = block.match(headingPattern)
  if (heading) return <h2 id={heading[2]}><a href={"#" + heading[2]}>{heading[1]}</a></h2>
  if (block.startsWith("\x60\x60\x60")) return <Code value={block} />
  if (block === "[打开字样工作台](/typeset)") return <a href="/typeset" className="hd-ts-guide-cta">打开字样工作台</a>
  const lines = block.split("\n")
  if (lines.every(line => line.startsWith("- "))) return <ul>{lines.map(line => <li key={line}><Inline value={line.slice(2)} /></li>)}</ul>
  if (lines.length > 2 && lines.every(line => line.startsWith("|"))) {
    return <div className="hd-doc-markdown-table" tabIndex={0} role="region" aria-label="排版方案对照">
      <table>
        <thead><tr>{markdownTableCells(lines[0]).map(cell => <th scope="col" key={cell}><Inline value={cell} /></th>)}</tr></thead>
        <tbody>{lines.slice(2).map(line => <tr key={line}>{markdownTableCells(line).map((cell, index) => <td key={index}><Inline value={cell} /></td>)}</tr>)}</tbody>
      </table>
    </div>
  }
  return <p><Inline value={block} /></p>
}

export default function TypesetGuide({ navigate }: { navigate: (href: string) => void }) {
  const [active, setActive] = React.useState("")
  React.useEffect(() => {
    const currentHash = location.hash.slice(1)
    const frame = requestAnimationFrame(() => {
      if (currentHash) document.getElementById(currentHash)?.scrollIntoView()
    })
    const update = () => {
      const current = headings.filter(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 120).at(-1)
      setActive(current?.id ?? "")
    }
    window.addEventListener("scroll", update, { passive: true })
    update()
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", update)
    }
  }, [])

  return (
    <main className="hd-docs-page hd-docs-article hd-ts-guide">
      <article className="hd-doc-article">
        <div className="hd-doc-title-row">
          <div><h1>{title}</h1><p className="hd-lead">{lead}</p></div>
          <div className="hd-doc-actions">
            <CopyPageMenu title={title} markdown={markdown.replace(/ \{#[a-z-]+\}/g, "")} url={new URL(siteUrl("/docs/typeset/"), location.origin).href} />
            <Button size="icon" variant="outline" aria-label="上一篇，主题" onClick={() => navigate("/docs/theming")}><IconChevronLeft size={16} aria-hidden /></Button>
            <Button size="icon" variant="outline" aria-label="下一篇，深色模式" onClick={() => navigate("/docs/dark-mode")}><IconChevronRight size={16} aria-hidden /></Button>
          </div>
        </div>
        <div className="hd-ts-guide-body">{blocks.slice(2).map((block, index) => <BodyBlock block={block} key={index} />)}</div>
        <nav className="hd-doc-pagination" aria-label="文档分页">
          <button onClick={() => navigate("/docs/theming")}><small>上一篇</small><strong>主题</strong></button>
          <button onClick={() => navigate("/docs/dark-mode")}><small>下一篇</small><strong>深色模式</strong></button>
        </nav>
      </article>
      <aside className="hd-doc-aside">
        <nav className="hd-on-this-page" aria-label="本页内容">
          <p>本页内容</p>
          {headings.map(({ id, title }) => <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined}>{title}</a>)}
        </nav>
      </aside>
    </main>
  )
}
