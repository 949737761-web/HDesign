import * as React from "react"
import { IconChartAreaLine, IconChartBar, IconChartDonut, IconChartLine, IconChartPie, IconCheck, IconCode, IconCopy, IconHexagon, IconPointer, IconArrowRight } from "@tabler/icons-react"
import { Drawer, DrawerContent, DrawerDescription, DrawerTitle, DrawerTrigger } from "./components/drawer"
import { sitePath, siteUrl } from "./site-url"
import catalog from "./charts/catalog.json"
import "./styles/chart-gallery.css"

const groups = {
  area: { title: "面积图", icon: IconChartAreaLine },
  bar: { title: "柱状图", icon: IconChartBar },
  line: { title: "折线图", icon: IconChartLine },
  pie: { title: "饼图", icon: IconChartPie },
  radar: { title: "雷达图", icon: IconHexagon },
  radial: { title: "径向图", icon: IconChartDonut },
  tooltip: { title: "图表提示", icon: IconPointer },
}
type Category = keyof typeof groups
type Chart = (typeof catalog)[Category][number]
const sources = import.meta.glob<string>("./charts/examples/*.tsx", { query: "?raw", import: "default" })
const desktopMedia = "(min-width: 768px)"
const subscribe = (callback: () => void) => {
  const media = window.matchMedia(desktopMedia)
  media.addEventListener("change", callback)
  return () => media.removeEventListener("change", callback)
}

function ChartSource({ chart, theme, url }: { chart: Chart; theme: string; url: string }) {
  const desktop = React.useSyncExternalStore(subscribe, () => window.matchMedia(desktopMedia).matches)
  const [open, setOpen] = React.useState(false)
  const [source, setSource] = React.useState("")
  const [highlight, setHighlight] = React.useState("")
  const [status, setStatus] = React.useState("")
  const load = sources[`./charts/examples/${chart.name}.tsx`]

  React.useEffect(() => {
    if (!open) return
    let active = true
    void load().then(code => {
      if (active) setSource(code)
    }, () => {
      if (active) setStatus("源码加载失败")
    })
    return () => { active = false }
  }, [load, open])

  React.useEffect(() => {
    if (!open || !source) return
    let active = true
    void import("./charts/highlight").then(({ highlightChart }) => highlightChart(source, theme)).then(html => {
      if (active) setHighlight(html)
    }, () => {})
    return () => { active = false }
  }, [open, source, theme])

  React.useEffect(() => {
    if (!status) return
    const timer = window.setTimeout(() => setStatus(""), 2600)
    return () => window.clearTimeout(timer)
  }, [status])

  async function copy() {
    try {
      // Start the clipboard write within the user gesture even when the raw source is still loading.
      if (window.ClipboardItem && navigator.clipboard?.write) {
        await navigator.clipboard.write([new ClipboardItem({ "text/plain": load().then(code => new Blob([code], { type: "text/plain" })) })])
      } else {
        await navigator.clipboard.writeText(source || await load())
      }
      setStatus("已复制源码")
    } catch {
      setStatus("复制失败，可打开源码面板手动复制")
    }
  }

  return <Drawer open={open} onOpenChange={setOpen}>
    <button type="button" className="hd-chart-copy" aria-label="复制源码" title="复制源码" onClick={() => void copy()}>
      {status === "已复制源码" ? <IconCheck size={14} /> : <IconCopy size={14} />}
    </button>
    <span className="hd-chart-toolbar-separator" aria-hidden="true" />
    <DrawerTrigger asChild><button type="button" className="hd-chart-view-code">查看源码</button></DrawerTrigger>
    <span className="hd-chart-feedback" role="status">{open ? "" : status}</span>
    <DrawerContent side={desktop ? "right" : "bottom"} className="hd-chart-source-drawer">
      <DrawerTitle className="abc-visually-hidden">{chart.title}源码</DrawerTitle>
      <DrawerDescription className="abc-visually-hidden">查看并复制此图表的 React 源码。</DrawerDescription>
      {desktop && <iframe className="hd-chart-source-preview" src={url} title={chart.title + "源码面板预览"} />}
      <div className="hd-chart-source-body">
        <header><IconCode size={16} /><span>{chart.name}.tsx</span>
          <button type="button" className="hd-chart-copy" aria-label="复制当前源码" onClick={() => void copy()}><IconCopy size={14} /></button>
        </header>
        <div className="hd-chart-source-code" tabIndex={0} aria-label="React 源码">
          {highlight ? <div dangerouslySetInnerHTML={{ __html: highlight }} /> : <pre><code>{source || "正在加载源码…"}</code></pre>}
        </div>
        <footer><code>node scripts/hdesign-ui.mjs add {chart.name} --cwd ../my-app</code><span role="status">{status}</span></footer>
      </div>
    </DrawerContent>
  </Drawer>
}

export default function ChartGallery({ navigate, theme }: { navigate: (path: string) => void; theme: string }) {
  const slug = sitePath(window.location.pathname).split("/")[2]
  const category = (Object.hasOwn(groups, slug) ? slug : "area") as Category
  const { title, icon: Icon } = groups[category]
  const cards = catalog[category]
  const hash = window.location.hash
  const nav = React.useRef<HTMLElement>(null)
  React.useLayoutEffect(() => {
    const current = nav.current?.querySelector('[aria-current="page"]')
    if (nav.current && current) {
      const parent = nav.current.getBoundingClientRect()
      const link = current.getBoundingClientRect()
      if (link.right > parent.right) nav.current.scrollLeft += link.right - parent.right
      else if (link.left < parent.left) nav.current.scrollLeft += link.left - parent.left
    }
    if (hash === "#charts") nav.current?.scrollIntoView()
  }, [category, hash])

  function follow(event: React.MouseEvent<HTMLAnchorElement>, path: string) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    if (path === `/charts/${category}#charts` && location.hash === "#charts") {
      document.getElementById("charts")?.scrollIntoView()
      return
    }
    navigate(path)
  }

  return <main className="hd-charts-page">
    <section className="hd-charts-hero">
      <a className="hd-charts-announcement" href={siteUrl("/docs/changelog")} onClick={event => follow(event, "/docs/changelog")}>
        Trace、Code Block 与 AI Elements <IconArrowRight size={12} />
      </a>
      <h1>图表与数据可视化</h1>
      <p>基于 Recharts 的即用型图表组件。从基础图表到交互式数据展示，源码可直接接入你的应用。</p>
      <div className="hd-charts-hero-actions">
        <a href="#charts">浏览图表</a>
        <a href={siteUrl("/docs/components/base/chart")} onClick={event => follow(event, "/docs/components/base/chart")}>图表文档</a>
      </div>
    </section>
    <div className="hd-charts-container">
      <nav ref={nav} id="charts" className="hd-charts-nav" aria-label="图表分类">
        {Object.entries(groups).map(([key, group]) => {
          const path = `/charts/${key}#charts`
          return <a key={key} href={siteUrl(path)} aria-current={category === key ? "page" : undefined} onClick={event => follow(event, path)}>{group.title}</a>
        })}
      </nav>
      <section aria-labelledby="hd-chart-category">
        <h2 id="hd-chart-category" className="abc-visually-hidden">{title}</h2>
        <div className="hd-charts-grid">
          {cards.map(chart => {
            const url = `/block-preview.html?name=${chart.name}&theme=${theme}`
            return <article key={chart.name} id={chart.name} className={chart.wide ? "is-wide" : ""} aria-label={chart.title}>
              <div className="hd-chart-toolbar">
                <span className="hd-chart-toolbar-title"><Icon size={14} />{title}</span>
                <ChartSource chart={chart} theme={theme} url={url} />
              </div>
              <iframe className="hd-chart-frame" src={url} title={chart.name} loading={chart === cards[0] ? "eager" : "lazy"} />
            </article>
          })}
          {Array.from({ length: Math.max(0, 12 - cards.length) }, (_, index) => <div key={index} className="hd-chart-placeholder" aria-hidden="true" />)}
        </div>
      </section>
    </div>
  </main>
}
