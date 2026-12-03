import * as React from "react"
import { IconArrowsHorizontal, IconCheck, IconCopy, IconDice, IconExternalLink, IconLineHeight, IconLock, IconLockOpen, IconMenu2, IconSpacingVertical, IconTypography } from "@tabler/icons-react"
import { Button } from "../components/button"
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "../components/drawer"
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuTrigger } from "../components/dropdown-menu"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/tabs"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../components/tooltip"
import { siteUrl } from "../site-url"
import { controls, defaults, fixtures, fontGroups, fonts, frameworks, readSettings, settingOptions, shortcut, shuffleSettings, typesetExport, typesetPreviewHref, writeSettings, type Framework, type SettingKey, type Settings } from "./settings"
import stylesheet from "../../vendor/shadcn-ui/apps/v4/app/(app)/(typeset)/typeset.css?raw"
import "@fontsource-variable/noto-sans-sc"
import "./font-assets"
import "./workbench.css"

const fieldLabels = {
  measure: "行宽", heading: "标题字体", body: "正文字体", mono: "等宽字体",
  scale: "字号", leading: "行高", flow: "段距",
}
const fieldIcons = {
  measure: IconArrowsHorizontal, scale: IconTypography, leading: IconLineHeight, flow: IconSpacingVertical,
}

function SettingPicker({ name, settings, mobile, locked, onChange, onPreview, onLock }: {
  name: SettingKey
  settings: Settings
  mobile: boolean
  locked: boolean
  onChange: (value: string) => void
  onPreview: (value?: string) => void
  onLock: () => void
}) {
  const selected = settings[name]
  const isFont = name === "heading" || name === "body" || name === "mono"
  const font = isFont ? fonts[settings[name] === "inherit" ? settings.body : settings[name]] : null
  const options = isFont ? [] : settingOptions(name)
  const Icon = isFont ? null : fieldIcons[name]
  const label = fieldLabels[name]
  const selectedLabel = font?.label ?? options.find((option) => option.value === selected)?.label
  const timer = React.useRef<number | undefined>(undefined)
  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  function preview(value?: string) {
    window.clearTimeout(timer.current)
    if (!value || mobile) onPreview()
    else timer.current = window.setTimeout(() => onPreview(value), 50)
  }

  function radio(value: string, text: string) {
    return (
      <DropdownMenuRadioItem
        key={value}
        value={value}
        onFocus={() => preview(value)}
        onPointerMove={(event) => { if (event.pointerType === "mouse") preview(value) }}
      >{text}</DropdownMenuRadioItem>
    )
  }

  return (
    <div className="hd-ts-field" data-field={name}>
      <DropdownMenu onOpenChange={(open) => { if (!open) preview() }}>
        <DropdownMenuTrigger className="hd-ts-picker" aria-label={label + "：" + selectedLabel} title={selectedLabel}>
          <span><small>{label}</small><strong>{selectedLabel}</strong></span>
          {font && <span className="hd-ts-font-specimen" style={{ fontFamily: font.family }} aria-hidden>Aa</span>}
          {Icon && <Icon size={18} aria-hidden />}
        </DropdownMenuTrigger>
        <DropdownMenuContent className={`hd-ts-menu hd-ts-setting-menu${isFont ? " hd-ts-font-menu" : ""}`}
          side={mobile ? "top" : "right"} align={mobile ? "center" : "start"}
          alignOffset={mobile ? 0 : 8} collisionPadding={mobile ? 16 : 12} sideOffset={mobile ? 20 : 19} onPointerLeave={() => preview()}>
          <DropdownMenuRadioGroup value={selected} onValueChange={onChange}>
            {name === "heading" && <>
              {radio("inherit", fonts[settings.body].label + "（跟随正文）")}
              <DropdownMenuSeparator />
            </>}
            {isFont ? fontGroups.map((group) => (
              <DropdownMenuGroup key={group.label} aria-label={group.label}>
                <DropdownMenuLabel>{group.label}</DropdownMenuLabel>
                {group.ids.map((id) => radio(id, fonts[id].label))}
              </DropdownMenuGroup>
            )) : options.map((option) => radio(option.value, option.label))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <button type="button" className="hd-ts-lock" aria-label={"锁定" + label} aria-pressed={locked} onClick={onLock}>
        {locked ? <IconLock size={14} aria-hidden /> : <IconLockOpen size={14} aria-hidden />}
      </button>
    </div>
  )
}

function CopyButton({ label, value }: { label: string; value: string }) {
  const [result, setResult] = React.useState<"copied" | "error">()
  React.useEffect(() => {
    if (!result) return
    const timeout = window.setTimeout(() => setResult(undefined), 2200)
    return () => window.clearTimeout(timeout)
  }, [result])
  return (
    <Button size="sm" variant="outline" onClick={async () => {
      try {
        await navigator.clipboard.writeText(value)
        setResult("copied")
      } catch {
        setResult("error")
      }
    }}>
      {result === "copied" ? <IconCheck size={14} aria-hidden /> : <IconCopy size={14} aria-hidden />}
      <span aria-live="polite">{result === "copied" ? "已复制" : result === "error" ? "复制失败，请手动选取" : label}</span>
    </Button>
  )
}

function ExportPanel({ settings }: { settings: Settings }) {
  const [framework, setFramework] = React.useState<Framework>("Next.js")
  const [manager, setManager] = React.useState<"pnpm" | "npm" | "yarn" | "bun">("pnpm")
  const output = typesetExport(settings, framework)
  const command = output.install
    ? manager + (manager === "npm" ? " install " : " add ") + output.install
    : "当前预设使用系统等宽字体，无需安装依赖。"
  const cssUrl = new URL(siteUrl("/typeset.css"), location.origin).href
  const guideUrl = new URL(siteUrl("/docs/typeset/"), location.origin).href
  const fontSetup = framework === "Next.js" ? output.nextFontCode : command
  const prompt = [
    "将 HDesign 字样预设接入项目。",
    "1. 下载 " + cssUrl + "，保存为 typeset.css。",
    "2. 配置字体。\n" + fontSetup,
    "3. 在全局 CSS 中导入样式并加入以下预设。\n" + output.css,
    "4. 将目标 Markdown 或富文本内容包在下方容器中。\n" + output.usage,
    "对子树使用 not-typeset 或 data-not-typeset 可以排除排版样式。",
    "接入文档 " + guideUrl,
  ].join("\n\n")
  return (
    <Tabs defaultValue="docs" className="hd-ts-export">
      <div className="hd-ts-export-head">
        <TabsList aria-label="导出方式">
          <TabsTrigger value="docs">文档</TabsTrigger>
          <TabsTrigger value="prompt">提示词</TabsTrigger>
        </TabsList>
        <select aria-label="项目框架" value={framework} onChange={(event) => setFramework(event.target.value as Framework)}>
          {frameworks.map((name) => <option key={name}>{name}</option>)}
        </select>
      </div>
      <div className="hd-ts-export-scroll">
        <TabsContent value="docs" className="hd-ts-steps">
          <section>
            <h2>1. 创建 typeset.css</h2>
            <p>将排版样式保存到全局 CSS 同级目录，并导入样式。使用 Tailwind 时，把此导入放在 Tailwind 之后。</p>
            <CopyButton label="复制 typeset.css" value={stylesheet} />
            <pre><code>{'@import "./typeset.css";'}</code></pre>
          </section>
          <section>
            <h2>2. 配置字体</h2>
            {framework === "Next.js" && <p>在根布局中使用 <code>next/font</code> 加载字体。</p>}
            {framework !== "Next.js" && output.install && <div className="hd-ts-managers" aria-label="包管理器">
              {(["pnpm", "npm", "yarn", "bun"] as const).map((name) => (
                <button key={name} type="button" aria-pressed={name === manager} onClick={() => setManager(name)}>{name}</button>
              ))}
            </div>}
            <pre><code>{fontSetup}</code></pre>
            {framework !== "Next.js" && <><p>在全局样式中配置字体。所有 <code>@import</code> 位于普通 CSS 规则之前。</p><pre><code>{output.fontCss}</code></pre></>}
          </section>
          <section>
            <h2>3. 添加字样预设</h2>
            {framework === "Next.js" && output.fontCss && <pre><code>{output.fontCss}</code></pre>}
            <pre><code>{output.preset}</code></pre>
            <CopyButton label="复制预设 CSS" value={output.css} />
          </section>
          <section>
            <h2>4. 包裹内容</h2>
            <pre><code>{output.usage}</code></pre>
          </section>
        </TabsContent>
        <TabsContent value="prompt" className="hd-ts-steps">
          <p>复制包含当前设置的接入提示词。</p>
          <pre className="hd-ts-prompt"><code>{prompt}</code></pre>
          <CopyButton label="复制提示词" value={prompt} />
        </TabsContent>
      </div>
    </Tabs>
  )
}

export default function Workbench({ theme, onToggleTheme }: { theme: string; onToggleTheme: () => void }) {
  const [settings, setSettings] = React.useState(() => readSettings(new URLSearchParams(location.search)))
  const [locks, setLocks] = React.useState<Set<SettingKey>>(() => new Set())
  const [history, setHistory] = React.useState<{ undo: Settings[]; redo: Settings[] }>({ undo: [], redo: [] })
  const [hovered, setHovered] = React.useState<Partial<Settings>>({})
  const frame = React.useRef<HTMLIFrameElement>(null)
  const [source] = React.useState(() => siteUrl(typesetPreviewHref(settings)))
  const sendPreview = () => frame.current?.contentWindow?.postMessage(
    { type: "hdesign:typeset-preview", settings: writeSettings({ ...settings, ...hovered }).toString(), theme },
    location.origin,
  )

  function apply(next: Settings) {
    setSettings(next)
    setHovered({})
    const params = writeSettings(next, new URLSearchParams(location.search)).toString()
    window.history.replaceState(window.history.state, "", location.pathname + (params ? "?" + params : "") + location.hash)
  }

  function commit(next: Settings) {
    setHovered({})
    if (writeSettings(settings).toString() === writeSettings(next).toString()) return
    setHistory({ undo: [...history.undo.slice(-49), settings], redo: [] })
    apply(next)
  }

  function restore(direction: "undo" | "redo") {
    const next = history[direction].at(-1)
    if (!next) return
    const other = direction === "undo" ? "redo" : "undo"
    setHistory({ ...history, [direction]: history[direction].slice(0, -1), [other]: [...history[other], settings] })
    apply(next)
  }

  function runAction(action: string) {
    if (action === "shuffle") commit(shuffleSettings(settings, locks))
    if (action === "reset") commit(defaults)
    if (action === "undo" || action === "redo") restore(action)
    if (action === "theme") onToggleTheme()
  }

  // Only this workbench's frame can forward keyboard commands.
  React.useEffect(() => {
    sendPreview()
    function receive(event: MessageEvent) {
      if (event.origin !== location.origin || event.source !== frame.current?.contentWindow) return
      if (event.data?.type === "hdesign:typeset-ready") sendPreview()
      if (event.data?.type === "hdesign:typeset-action" && typeof event.data.action === "string") runAction(event.data.action)
    }
    function handleKey(event: KeyboardEvent) {
      const action = shortcut(event)
      if (!action) return
      event.preventDefault()
      runAction(action)
    }
    window.addEventListener("message", receive)
    window.addEventListener("keydown", handleKey)
    return () => {
      window.removeEventListener("message", receive)
      window.removeEventListener("keydown", handleKey)
    }
  })

  const [mobile, setMobile] = React.useState(() => matchMedia("(max-width: 767px)").matches)
  React.useEffect(() => {
    const breakpoint = matchMedia("(max-width: 767px)")
    const change = () => setMobile(breakpoint.matches)
    breakpoint.addEventListener("change", change)
    return () => breakpoint.removeEventListener("change", change)
  }, [])

  return (
    <main className="hd-typeset-workbench" aria-label="字样工作台">
      <aside className="hd-ts-controls" aria-label="排版设置">
        <header>
          <DropdownMenu>
            <DropdownMenuTrigger className="hd-ts-menu-trigger">菜单<IconMenu2 size={18} aria-hidden /></DropdownMenuTrigger>
            <DropdownMenuContent className="hd-ts-menu" side="right" sideOffset={16}>
              <DropdownMenuItem onSelect={() => runAction("shuffle")}>随机组合<DropdownMenuShortcut>R</DropdownMenuShortcut></DropdownMenuItem>
              <DropdownMenuItem onSelect={() => runAction("theme")}>切换明暗主题<DropdownMenuShortcut>D</DropdownMenuShortcut></DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem disabled={!history.undo.length} onSelect={() => restore("undo")}>撤销<DropdownMenuShortcut>Ctrl/⌘ Z</DropdownMenuShortcut></DropdownMenuItem>
              <DropdownMenuItem disabled={!history.redo.length} onSelect={() => restore("redo")}>重做<DropdownMenuShortcut>Ctrl+Y / ⇧⌘Z</DropdownMenuShortcut></DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onSelect={() => runAction("reset")}>重置<DropdownMenuShortcut>⇧ R</DropdownMenuShortcut></DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>
        <div className="hd-ts-fields">
          {controls.map((name) => (
            <React.Fragment key={name}>
              {(name === "heading" || name === "scale") && <hr />}
              <SettingPicker name={name} settings={settings} mobile={mobile} locked={locks.has(name)}
                onChange={(value) => commit({ ...settings, [name]: value })}
                onPreview={(value) => setHovered(value ? { [name]: value } : {})}
                onLock={() => setLocks((current) => {
                  const next = new Set(current)
                  if (next.has(name)) next.delete(name)
                  else next.add(name)
                  return next
                })}
              />
            </React.Fragment>
          ))}
        </div>
        <footer>
          <Drawer>
            <DrawerTrigger asChild><button type="button" className="hd-ts-get-code">获取代码</button></DrawerTrigger>
            <DrawerContent side={mobile ? "bottom" : "right"} className="hd-ts-code-drawer">
              <DrawerHeader><DrawerTitle>获取代码</DrawerTitle><DrawerDescription>使用当前参数配置字样样式。</DrawerDescription></DrawerHeader>
              <ExportPanel settings={settings} />
              <DrawerFooter>
                <a className="hd-ts-guide-link" href="/docs/typeset/">阅读字样文档</a>
                <DrawerClose asChild><Button variant="outline">完成</Button></DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
          <button type="button" className="hd-ts-shuffle" onClick={() => runAction("shuffle")}>
            <IconDice size={16} aria-hidden /><span>随机组合</span>
          </button>
        </footer>
      </aside>
      <section className="hd-ts-preview" aria-label="实时排版预览">
        <iframe ref={frame} title="字样预览" src={source} onLoad={sendPreview} />
        <div className="hd-ts-toolbar">
          <div role="group" aria-label="预览样例">
            <TooltipProvider delayDuration={250}>
              {fixtures.map((fixture, index) => (
                <Tooltip key={fixture.value}>
                  <TooltipTrigger asChild>
                    <button
                      type="button"
                      aria-label={fixture.label}
                      aria-pressed={settings.item === fixture.value}
                      onClick={() => commit({ ...settings, item: fixture.value })}
                    >{String(index + 1).padStart(2, "0")}</button>
                  </TooltipTrigger>
                  <TooltipContent className="hd-ts-toolbar-tooltip" side="top" sideOffset={10}>{fixture.label}</TooltipContent>
                </Tooltip>
              ))}
            </TooltipProvider>
          </div>
          <a href={typesetPreviewHref(settings)} target="_blank" rel="noreferrer" aria-label="在新标签页打开预览">
            <IconExternalLink size={14} aria-hidden /><span>在新标签页打开</span>
          </a>
        </div>
      </section>
      <aside className="hd-ts-docs" aria-label="字样接入">
        <ExportPanel settings={settings} />
        <a href="/docs/typeset/">阅读字样文档</a>
      </aside>
    </main>
  )
}
