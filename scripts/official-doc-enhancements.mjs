// Local demo state only. Library primitives retain their official contracts.
export function enhanceOfficialDoc(file, source) {
  if (file.endsWith('/examples/message-scroller-visibility.tsx')) {
    source = source
      .replace('className="absolute top-1/2 -right-12 -translate-y-1/2"', 'className="absolute end-2 top-2 sm:top-1/2 sm:-end-12 sm:-translate-y-1/2"')
      .replace('<CardHeader className="gap-1 border-b">', '<CardHeader className="gap-1 border-b max-sm:pe-12">')
      .replace('aria-label="Open transcript outline"', 'aria-label="打开对话目录"')
      .replace('Transcript Outline', '对话目录')
      .replace('Track the current anchored turn.', '跟踪当前显示的对话轮次。')
      .replace('Open the outline to jump between anchored turns as you read.', '打开目录即可跳转到对应对话。')
  }
  if (file.startsWith('aria/')) return enhanceAriaDoc(file, source)
  if (file.includes('/examples/trace-')) source = source.replace(/(\{sources.length\}) sources/g, '$1 条来源')
  if (file.includes('/examples/navigation-menu-')) source = source.replaceAll('/docs/primitives/', `/docs/components/${file.split('/')[0]}/`)
  if (file.includes('/examples/menubar-')) source = source.replaceAll('<MenubarCheckboxItem checked>', '<MenubarCheckboxItem defaultChecked>')
  if (file.endsWith('/examples/menubar-demo.tsx')) source = source.replace('<MenubarRadioGroup value="benoit">', '<MenubarRadioGroup defaultValue="benoit">')
  if (file.endsWith('/examples/command-basic.tsx')) {
    source = 'import { toast } from "sonner"\n' + source
    source = source.replace(/<CommandItem>([^<]+)<\/CommandItem>/g, (_, label) => `<CommandItem onSelect={() => { setOpen(false); toast(${JSON.stringify('已选择：' + label)}) }}>${label}</CommandItem>`)
  }
  if (file.includes('/examples/date-picker-')) {
    source = source.replaceAll('toLocaleDateString("en-US"', 'toLocaleDateString("zh-CN"')
    if (/\bformat\([^,\n]+, "[^\"]+"\)/.test(source)) {
      source = 'import { zhCN } from "date-fns/locale"\n' + source
      source = source.replace(/\bformat\(([^,\n]+), ("[^\"]+")\)/g, 'format($1, $2, { locale: zhCN })')
    }
  }
  if (file.endsWith('/examples/date-picker-natural-language.tsx')) {
    source = source.replace('placeholder="Tomorrow or next week"', 'placeholder="英文日期：Tomorrow 或 next week"')
    source = source.replace('if (date) {\n              setDate(date)\n            }', 'setDate(date || undefined)')
  }
  if (file.endsWith('/examples/context-menu-demo.tsx')) {
    source = source.replace('<ContextMenuCheckboxItem checked>', '<ContextMenuCheckboxItem defaultChecked>')
    source = source.replace('<ContextMenuRadioGroup value="pedro">', '<ContextMenuRadioGroup defaultValue="pedro">')
  }
  if (file.endsWith('/examples/sheet-demo.tsx')) {
    source = 'import * as React from "react"\n' + source
    source = source.replace('export default function SheetDemo() {', `export default function SheetDemo() {
  const [open, setOpen] = React.useState(false)
  const [profile, setProfile] = React.useState({ name: "Pedro Duarte", username: "@peduarte" })
  const [draft, setDraft] = React.useState(profile)
  const [saved, setSaved] = React.useState(false)
  const changeOpen = (next: boolean) => { if (next) setDraft(profile); setOpen(next) }
  const save = () => { if (!draft.name.trim() || !draft.username.trim()) return; setProfile(draft); setSaved(true); setOpen(false) }
`)
    source = source.replace('<Sheet>', '<div className="flex flex-col items-center gap-3"><Sheet open={open} onOpenChange={changeOpen}>').replace('</Sheet>', '</Sheet></div>')
    source = source.replace('defaultValue="Pedro Duarte"', 'value={draft.name} onChange={(event) => setDraft((value) => ({ ...value, name: event.target.value }))} required')
    source = source.replace('defaultValue="@peduarte"', 'value={draft.username} onChange={(event) => setDraft((value) => ({ ...value, username: event.target.value }))} required')
    source = source.replace('<Button type="submit">保存更改</Button>', '<Button type="button" onClick={save} disabled={!draft.name.trim() || !draft.username.trim()}>保存更改</Button>')
    source = source.replace('</SheetContent>', '</SheetContent>\n      {saved && <p role="status" className="text-center text-sm text-muted-foreground">已保存 {profile.name} 的演示资料，仅用于当前示例。</p>}')
  }
  if (file === 'radix/examples/drawer-demo.tsx') {
    source = 'import { toast } from "sonner"\n' + source
    source = source.replace('const [goal, setGoal] = React.useState(350)', 'const [goal, setGoal] = React.useState(350)\n  const [open, setOpen] = React.useState(false)')
    source = source.replace('<Drawer>', '<Drawer open={open} onOpenChange={setOpen}>')
    source = source.replace('<ResponsiveContainer width="100%" height="100%">', '<ResponsiveContainer width="100%" height="100%" minWidth={0} initialDimension={{ width: 320, height: 120 }}>')
    source = source.replace('<Button>提交</Button>', '<Button onClick={() => { setOpen(false); toast("目标已保存", { description: `${goal} 千卡/天，仅用于当前演示。` }) }}>提交</Button>')
  }
  if (file.endsWith('/examples/calendar-hijri.tsx')) {
    source = source.replace('import { Vazirmatn } from "next/font/google"\n', '').replace('const vazirmatn = Vazirmatn({ subsets: ["arabic"] })', 'const vazirmatn = { className: "font-sans" }')
  }
  if (file.endsWith('/ui/calendar.tsx')) {
    source = 'import { zhCN } from "react-day-picker/locale"\n' + source
    source = source.replace('  locale,', '  locale = zhCN,')
  }
  if (file === 'base/ui/tooltip.tsx') {
    source = 'import * as React from "react"\n' + source
    source = source.replace('function Tooltip({ ...props }: TooltipPrimitive.Root.Props) {\n  return <TooltipPrimitive.Root data-slot="tooltip" {...props} />\n}', 'const DescriptionContext = React.createContext<string | undefined>(undefined)\nfunction Tooltip({ children, ...props }: TooltipPrimitive.Root.Props) {\n  const id = React.useId()\n  return <DescriptionContext.Provider value={id}><TooltipPrimitive.Root data-slot="tooltip" {...props}>{children}</TooltipPrimitive.Root></DescriptionContext.Provider>\n}')
    source = source.replace('return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />', 'const id = React.useContext(DescriptionContext)\n  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" aria-describedby={id} {...props} />')
    source = source.replace('        <TooltipPrimitive.Popup\n          data-slot="tooltip-content"', '        <TooltipPrimitive.Popup\n          id={React.useContext(DescriptionContext)}\n          role="tooltip"\n          data-slot="tooltip-content"')
  }
  if (file.endsWith('/examples/dialog-demo.tsx')) {
    source = 'import * as React from "react"\n' + source
    source = source.replace('export function DialogDemo() {', `export function DialogDemo() {
  const [open, setOpen] = React.useState(false)
  const [profile, setProfile] = React.useState({ name: "Pedro Duarte", username: "@peduarte" })
  const [draft, setDraft] = React.useState(profile)
  const [saved, setSaved] = React.useState(false)
  const changeOpen = (next: boolean) => { if (next) setDraft(profile); setOpen(next) }
  const save = () => { if (!draft.name.trim() || !draft.username.trim()) return; setProfile(draft); setSaved(true); setOpen(false) }
`)
    source = source.replace('<Dialog>', '<Dialog open={open} onOpenChange={changeOpen}>')
    source = source.replace('<form>', '<form className="flex flex-col items-center gap-3" onSubmit={(event) => { event.preventDefault(); save() }}>')
    source = source.replace('defaultValue="Pedro Duarte"', 'value={draft.name} onChange={(event) => setDraft((value) => ({ ...value, name: event.target.value }))} required')
    source = source.replace('defaultValue="@peduarte"', 'value={draft.username} onChange={(event) => setDraft((value) => ({ ...value, username: event.target.value }))} required')
    source = source.replace('<Button type="submit">保存更改</Button>', '<Button type="button" onClick={save} disabled={!draft.name.trim() || !draft.username.trim()}>保存更改</Button>')
    source = source.replace('</DialogContent>', '</DialogContent>\n        {saved && <p role="status" className="text-center text-sm text-muted-foreground">已保存 {profile.name} 的演示资料，仅用于当前示例。</p>}')
  }
  // Menu content unmounts on close. Keep selection state in the example root,
  // so both implementations retain choices without changing primitive APIs.
  if (file.includes('/examples/')) {
    let checkIndex = 0, radioIndex = 0
    source = source.replace(/<(MenubarCheckboxItem|ContextMenuCheckboxItem|DropdownMenuCheckboxItem)(\s[^>]*?)?>/g, (opening, component, attributes = '') => {
      if (/\bchecked=|\bonCheckedChange=/.test(attributes)) return opening
      const key = `check-${checkIndex++}`, initial = /\b(?:defaultChecked|checked)\b/.test(attributes)
      return `<${component}${attributes.replace(/\s(?:defaultChecked|checked)\b/g, '')} checked={menuChecks[${JSON.stringify(key)}] ?? ${initial}} onCheckedChange={(next) => setMenuChecks((values) => ({ ...values, ${JSON.stringify(key)}: !!next }))}>`
    })
    source = source.replace(/<(MenubarRadioGroup|ContextMenuRadioGroup) defaultValue="([^"]+)">/g, (_, component, initial) => {
      const key = `radio-${radioIndex++}`
      return `<${component} value={menuRadios[${JSON.stringify(key)}] ?? ${JSON.stringify(initial)}} onValueChange={(next) => setMenuRadios((values) => ({ ...values, ${JSON.stringify(key)}: next }))}>`
    })
    if (checkIndex || radioIndex) {
      if (!source.includes('import * as React from "react"')) source = 'import * as React from "react"\n' + source
      const state = (checkIndex ? '\n  const [menuChecks, setMenuChecks] = React.useState<Record<string, boolean>>({})' : '') + (radioIndex ? '\n  const [menuRadios, setMenuRadios] = React.useState<Record<string, string>>({})' : '')
      source = source.replace(/(export (?:default )?function [A-Z]\w*\([^)]*\) \{)/, '$1' + state)
    }
  }
  return source
}

function enhanceAriaDoc(file, source) {
  if (/\/examples\/date-picker-(?:demo|basic|dob|time|range)\.tsx$/.test(file)) {
    source = source.replaceAll('toLocaleDateString(undefined', 'toLocaleDateString("zh-CN"').replaceAll('toLocaleDateString()', 'toLocaleDateString("zh-CN")').replaceAll('Intl.DateTimeFormat(undefined', 'Intl.DateTimeFormat("zh-CN"')
  }
  if (file.endsWith('/examples/date-picker-natural-language.tsx')) {
    source = source.replaceAll('toLocaleDateString("en-US"', 'toLocaleDateString("zh-CN"').replace('placeholder="Tomorrow or next week"', 'placeholder="英文日期：Tomorrow 或 next week"').replace('if (date) {\n              setDate(date)\n            }', 'setDate(date || undefined)')
  }
  if (file.endsWith('/examples/calendar-hijri.tsx')) source = source.replace('import { Vazirmatn } from "next/font/google"\n', '').replace('const vazirmatn = Vazirmatn({ subsets: ["arabic"] })', 'const vazirmatn = { className: "font-sans" }')
  if (file.includes('/examples/trace-')) source = source.replace(/(\{sources.length\}) sources/g, '$1 条来源')
  if (file.endsWith('/examples/command-basic.tsx')) {
    source = 'import { toast } from "sonner"\n' + source
    source = source.replace(/<CommandItem>([^<]+)<\/CommandItem>/g, (_, label) => `<CommandItem onAction={() => { setOpen(false); toast(${JSON.stringify('已选择：' + label)}) }}>${label}</CommandItem>`)
  }
  const dialog = file.endsWith('/examples/dialog-demo.tsx')
  const sheet = file.endsWith('/examples/sheet-demo.tsx')
  if (dialog || sheet) {
    if (!source.includes('import * as React from "react"')) source = 'import * as React from "react"\n' + source
    const root = dialog ? 'DialogTrigger' : 'SheetTrigger'
    source = source.replace(/(export (?:default )?function \w+\(\) \{)/, `$1
  const [open, setOpen] = React.useState(false)
  const [profile, setProfile] = React.useState({ name: "Pedro Duarte", username: "@peduarte" })
  const [draft, setDraft] = React.useState(profile)
  const [saved, setSaved] = React.useState(false)
  const changeOpen = (next: boolean) => { if (next) setDraft(profile); setOpen(next) }
  const save = () => { if (!draft.name.trim() || !draft.username.trim()) return; setProfile(draft); setSaved(true); setOpen(false) }
`)
    source = source.replace(`<${root}>`, `<div className="flex flex-col items-center gap-3"><${root} isOpen={open} onOpenChange={changeOpen}>`)
    source = source.replace(`</${root}>`, `</${root}>{saved && <p role="status" className="text-center text-sm text-muted-foreground">已保存 {profile.name} 的演示资料，仅用于当前示例。</p>}</div>`)
    source = source.replace('<form>', '<form onSubmit={(event) => { event.preventDefault(); save() }}>')
    source = source.replace('defaultValue="Pedro Duarte"', 'value={draft.name} onChange={(event) => setDraft((value) => ({ ...value, name: event.target.value }))} required')
    source = source.replace('defaultValue="@peduarte"', 'value={draft.username} onChange={(event) => setDraft((value) => ({ ...value, username: event.target.value }))} required')
    source = source.replace('<Button type="submit">保存更改</Button>', '<Button type="button" onPress={save} isDisabled={!draft.name.trim() || !draft.username.trim()}>保存更改</Button>')
  }
  return source
}
