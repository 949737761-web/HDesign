// Complete the upstream example's local interactions without changing its
// composition or styling. These edits run before localization.
function replace(source, from, to) {
  if (!source.includes(from)) throw new Error(`Upstream example changed; missing enhancement anchor: ${from.slice(0, 80)}`)
  return source.replace(from, to)
}

export function enhanceWorkspace(source, relative) {
  if (relative === "src/blocks/ui/sonner.tsx") {
    // Keep passive status messages below menus and modal surfaces (z-50).
    source = replace(source, '          "--border-radius": "var(--radius)",', '          "--border-radius": "var(--radius)",\n          zIndex: 40,')
  }
  if (relative === "src/blocks/ui/sidebar.tsx") {
    source = replace(source, '  toggleSidebar: () => void', '  toggleSidebar: () => void\n  mobileTrigger: React.RefObject<HTMLElement | null>')
    source = replace(source, '  const [openMobile, setOpenMobile] = React.useState(false)', '  const [openMobile, setOpenMobile] = React.useState(false)\n  const mobileTrigger = React.useRef<HTMLElement | null>(null)')
    source = replace(source, '    return isMobile ? setOpenMobile((open) => !open) : setOpen((open) => !open)\n  }, [isMobile, setOpen, setOpenMobile])', `    if (isMobile) {
      if (!openMobile) mobileTrigger.current = document.activeElement as HTMLElement
      setOpenMobile(open => !open)
    } else setOpen(open => !open)
  }, [isMobile, openMobile, setOpen, setOpenMobile])`)
    source = replace(source, '      openMobile,\n      setOpenMobile,', '      openMobile,\n      setOpenMobile,\n      mobileTrigger,')
    source = replace(source, 'const { isMobile, state, openMobile, setOpenMobile } = useSidebar()', 'const { isMobile, state, openMobile, setOpenMobile, mobileTrigger } = useSidebar()')
    source = replace(source, '          data-mobile="true"', '          data-mobile="true"\n          onCloseAutoFocus={event => { if (mobileTrigger.current?.isConnected) { event.preventDefault(); mobileTrigger.current.focus() } }}')
    // Hidden tooltip layers must not consume Escape before the mobile sheet.
    source = replace(source, '  if (!tooltip) {', '  if (!tooltip || isMobile || (state !== "collapsed" && (typeof tooltip === "string" || tooltip.hidden !== false))) {')
  }
  if (relative.endsWith("dashboard-01/components/data-table.tsx")) {
    source = replace(source, "// Create a separate component for the drag handle", `type DataItem = z.infer<typeof schema>
const DataActionsContext = React.createContext<{
  update: (id: number, patch: Partial<DataItem>) => void
  remove: (id: number) => void
  duplicate: (item: DataItem) => void
  edit: (item: DataItem, trigger?: HTMLElement | null) => void
  add: (item: DataItem) => void
  favorites: Set<number>
  toggleFavorite: (item: DataItem) => void
} | null>(null)

function InlineValue({ item, field, label }: { item: DataItem; field: "target" | "limit"; label: string }) {
  const actions = React.useContext(DataActionsContext)!
  const [value, setValue] = React.useState(item[field])
  React.useEffect(() => setValue(item[field]), [item[field]])
  function save() {
    if (value !== item[field]) actions.update(item.id, { [field]: value })
  }
  return <form onSubmit={event => { event.preventDefault(); save() }}>
    <Label htmlFor={item.id + "-" + field} className="sr-only">{label}</Label>
    <Input className="h-8 w-16 border-transparent bg-transparent text-right shadow-none hover:bg-input/30 focus-visible:border focus-visible:bg-background dark:bg-transparent dark:hover:bg-input/30 dark:focus-visible:bg-input/30" value={value} onChange={event => setValue(event.target.value)} onBlur={save} onKeyDown={event => { if (event.key === "Escape") { event.preventDefault(); setValue(item[field]) } }} id={item.id + "-" + field} />
  </form>
}

function ReviewerCell({ item }: { item: DataItem }) {
  const actions = React.useContext(DataActionsContext)!
  if (item.reviewer !== "Assign reviewer") return item.reviewer
  return <><Label htmlFor={item.id + "-reviewer"} className="sr-only">Reviewer</Label>
    <Select value="" onValueChange={reviewer => actions.update(item.id, { reviewer })}>
      <SelectTrigger className="w-38 **:data-[slot=select-value]:block **:data-[slot=select-value]:truncate" size="sm" id={item.id + "-reviewer"}><SelectValue placeholder="Assign reviewer" /></SelectTrigger>
      <SelectContent align="end"><SelectItem value="Eddie Lake">Eddie Lake</SelectItem><SelectItem value="Jamik Tashpulatov">Jamik Tashpulatov</SelectItem></SelectContent>
    </Select>
  </>
}

function RowActions({ item }: { item: DataItem }) {
  const actions = React.useContext(DataActionsContext)!
  const trigger = React.useRef<HTMLButtonElement>(null)
  return <DropdownMenu modal={false}><DropdownMenuTrigger asChild><Button ref={trigger} variant="ghost" className="flex size-8 text-muted-foreground data-[state=open]:bg-muted" size="icon" aria-label={"打开菜单：" + item.header}><IconDotsVertical /></Button></DropdownMenuTrigger><DropdownMenuContent align="end" className="w-32"><DropdownMenuItem onSelect={() => actions.edit(item, trigger.current)}>Edit</DropdownMenuItem><DropdownMenuItem onSelect={() => actions.duplicate(item)}>Make a copy</DropdownMenuItem><DropdownMenuItem onSelect={() => actions.toggleFavorite(item)}>{actions.favorites.has(item.id) ? "Remove from Favorites" : "Favorite"}</DropdownMenuItem><DropdownMenuSeparator /><DropdownMenuItem variant="destructive" onSelect={() => actions.remove(item.id)}>Delete</DropdownMenuItem></DropdownMenuContent></DropdownMenu>
}

// Create a separate component for the drag handle`)
    const start = source.indexOf('  columnHelper.display({\n    id: "actions",')
    const end = source.indexOf("\n])", start)
    if (start < 0 || end < 0) throw new Error("Missing dashboard action column")
    source = source.slice(0, start) + '  columnHelper.display({ id: "actions", cell: ({ row }) => <RowActions item={row.original} /> }),' + source.slice(end)
    const inlineStart = source.indexOf('  columnHelper.accessor("target", {')
    const inlineEnd = source.indexOf('  columnHelper.display({ id: "actions",', inlineStart)
    if (inlineStart < 0 || inlineEnd < 0) throw new Error("Missing dashboard editable columns")
    source = source.slice(0, inlineStart) + `  columnHelper.accessor("target", {
    header: () => <div className="w-full text-right">Target</div>,
    cell: ({ row }) => <InlineValue item={row.original} field="target" label="Target" />,
  }),
  columnHelper.accessor("limit", {
    header: () => <div className="w-full text-right">Limit</div>,
    cell: ({ row }) => <InlineValue item={row.original} field="limit" label="Limit" />,
  }),
  columnHelper.accessor("reviewer", {
    header: "Reviewer",
    cell: ({ row }) => <ReviewerCell item={row.original} />,
  }),
` + source.slice(inlineEnd)
    source = replace(source, "  const [data, setData] = React.useState(() => initialData)", `  const [data, setData] = React.useState(() => initialData)
  const [view, setView] = React.useState("outline")
  const [editing, setEditing] = React.useState<{ item: DataItem; isNew: boolean; trigger?: HTMLElement | null } | null>(null)
  const [favorites, setFavorites] = React.useState<Set<number>>(() => new Set())
  const actions = {
    update: (id: number, patch: Partial<DataItem>) => { setData(rows => rows.map(row => row.id === id ? { ...row, ...patch } : row)); toast.success("已更新当前示例数据") },
    remove: (id: number) => { setData(rows => rows.filter(row => row.id !== id)); setRowSelection(selected => Object.fromEntries(Object.entries(selected).filter(([key]) => key !== String(id)))); setFavorites(current => new Set([...current].filter(key => key !== id))); toast.success("已删除当前示例行") },
    duplicate: (item: DataItem) => { setData(rows => [...rows, { ...item, id: Math.max(0, ...rows.map(row => row.id)) + 1, header: item.header + "（副本）" }]); toast.success("已创建副本") },
    edit: (item: DataItem, trigger?: HTMLElement | null) => setEditing({ item, isNew: false, trigger }),
    add: (item: DataItem) => { setData(rows => [...rows, item]); toast.success("已添加当前示例章节") },
    favorites,
    toggleFavorite: (item: DataItem) => setFavorites(current => { const next = new Set(current); if (next.has(item.id)) next.delete(item.id); else next.add(item.id); return next }),
  }`)
    source = replace(source, '    <Tabs\n      defaultValue="outline"', '    <DataActionsContext.Provider value={actions}><Tabs\n      value={view} onValueChange={setView}')
    source = replace(source, '<Select defaultValue="outline">', '<Select value={view} onValueChange={setView}>')
    source = replace(source, '<Button variant="outline" size="sm">\n            <IconPlus />', `<Button variant="outline" size="sm" onClick={event => {
            const item: DataItem = { id: Math.max(0, ...data.map(row => row.id)) + 1, header: "新章节", type: "Narrative", status: "Not Started", target: "0", limit: "0", reviewer: "Assign reviewer" }
            setEditing({ item, isNew: true, trigger: event.currentTarget })
          }}>
            <IconPlus />`)
    source = replace(source, "    </Tabs>\n  )\n}", "    </Tabs>{editing && <TableCellViewer key={editing.item.id} item={editing.item} isNew={editing.isNew} returnFocus={editing.trigger} defaultOpen onClose={() => setEditing(null)} />}</DataActionsContext.Provider>\n  )\n}")
    source = replace(source, 'function TableCellViewer({ item }: { item: z.infer<typeof schema> }) {\n  const isMobile = useIsMobile()', `function TableCellViewer({ item, isNew = false, defaultOpen = false, onClose, returnFocus }: { item: DataItem; isNew?: boolean; defaultOpen?: boolean; onClose?: () => void; returnFocus?: HTMLElement | null }) {
  const isMobile = useIsMobile()
  const actions = React.useContext(DataActionsContext)!
  const [open, setOpen] = React.useState(defaultOpen)
  const formId = React.useId()`)
    source = replace(source, '<Drawer direction={isMobile ? "bottom" : "right"}>', '<Drawer open={open} onOpenChange={value => { setOpen(value); if (!value) onClose?.() }} direction={isMobile ? "bottom" : "right"}>')
    source = replace(source, '<DrawerTrigger asChild>\n        <Button variant="link"', '{!defaultOpen && <DrawerTrigger asChild>\n        <Button variant="link"')
    source = replace(source, '      </DrawerTrigger>\n      <DrawerContent>', '      </DrawerTrigger>}\n      <DrawerContent>')
    source = replace(source, '<DrawerContent>', '<DrawerContent onCloseAutoFocus={event => { if (returnFocus?.isConnected) { event.preventDefault(); returnFocus.focus() } }}>')
    source = replace(source, '<form className="flex flex-col gap-4">', `<form id={formId} className="flex flex-col gap-4" onSubmit={event => {
            event.preventDefault()
            const values = new FormData(event.currentTarget)
            const patch = Object.fromEntries(values.entries()) as Partial<DataItem>
            if (isNew) actions.add({ ...item, ...patch }); else actions.update(item.id, patch)
            setOpen(false); onClose?.()
          }}>`)
    for (const name of ["header", "target", "limit"]) source = source.replace(`id="${name}" defaultValue={item.${name}}`, `id="${name}" name="${name}" required defaultValue={item.${name}}`)
    for (const name of ["type", "status", "reviewer"]) source = replace(source, `<Select defaultValue={item.${name}}>`, `<Select name="${name}" defaultValue={item.${name}}>`)
    source = replace(source, "<Button>Submit</Button>", '<Button type="submit" form={formId}>Submit</Button>')
    source = replace(source, "  arrayMove,", "  arrayMove,\n  sortableKeyboardCoordinates,")
    source = replace(source, "useSensor(KeyboardSensor, {})", "useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })")
    source = replace(source, '{table.getFilteredSelectedRowModel().rows.length} of{" "}\n            {table.getFilteredRowModel().rows.length} row(s) selected.', '{table.getFilteredSelectedRowModel().rows.length} / {table.getFilteredRowModel().rows.length} 行已选中。')
    source = replace(source, 'Page {table.state.pagination.pageIndex + 1} of{" "}\n              {table.getPageCount()}', '第 {table.state.pagination.pageIndex + 1} / {table.getPageCount()} 页')
    source = replace(source, 'Showing total visitors for the last 6 months. This is just\n                  some random text to test the layout. It spans multiple lines\n                  and should wrap around.', '展示最近 6 个月的访问总量。这是一段用于验证布局的说明文字，会在较窄宽度下自动换行。')
    source = replace(source, '                      {column.id}', '                      {({ header: "标题", type: "类型", status: "状态", target: "目标", limit: "上限", reviewer: "审核人" } as Record<string, string>)[column.id] ?? column.id}')
    // Keep the single-column content placeholders of the upstream tab examples.
    // They remain structural demonstrations, not remote data services.
  }
  if (relative.endsWith("sidebar-09/components/app-sidebar.tsx")) {
    source = replace(source, '  ],\n}\n\nexport function AppSidebar', '  ].map((mail, index) => ({ ...mail, unread: index % 3 === 0 })),\n}\n\nexport function AppSidebar')
    source = replace(source, '  const [mails, setMails] = React.useState(data.mails)', `  const [mails, setMails] = React.useState(data.mails)
  const [query, setQuery] = React.useState("")
  const [unreadOnly, setUnreadOnly] = React.useState(false)
  const visibleMails = mails.filter(mail => (!unreadOnly || mail.unread) && [mail.name, mail.email, mail.subject, mail.teaser].some(text => text.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())))`)
    source = replace(source, 'data.mails.sort(', '[...data.mails].sort(')
    source = replace(source, '<Switch className="shadow-none" />', '<Switch className="shadow-none" checked={unreadOnly} onCheckedChange={setUnreadOnly} />')
    source = replace(source, '<SidebarInput placeholder="Type to search..." />', '<SidebarInput placeholder="搜索邮件…" aria-label="搜索邮件" value={query} onChange={event => setQuery(event.target.value)} />')
    source = replace(source, '{mails.map((mail) => (', '{visibleMails.map((mail) => (')
    source = replace(source, '              {visibleMails.map', '              {visibleMails.length === 0 && <p role="status" className="p-4 text-sm text-muted-foreground">没有匹配的邮件。</p>}\n              {visibleMails.map')
  }
  if (relative.endsWith("sidebar-12/components/calendars.tsx")) {
    source = replace(source, '}) {\n  return (', `}) {
  const [enabled, setEnabled] = React.useState(() => new Set(calendars.flatMap(calendar => calendar.items.slice(0, 2).map(item => calendar.name + "/" + item))))
  return (`)
    source = replace(source, 'calendar.items.map((item, index)', 'calendar.items.map((item)')
    source = replace(source, '<SidebarMenuButton>', `<SidebarMenuButton aria-pressed={enabled.has(calendar.name + "/" + item)} onClick={() => setEnabled(current => { const next = new Set(current); const key = calendar.name + "/" + item; if (next.has(key)) next.delete(key); else next.add(key); return next })}>`)
    source = replace(source, 'data-active={index < 2}', 'data-active={enabled.has(calendar.name + "/" + item)}')
  }
  if (relative.endsWith("sidebar-12/components/date-picker.tsx")) {
    source = '"use client"\n\nimport * as React from "react"\n' + source
    source = replace(source, 'export function DatePicker() {', 'export function DatePicker() {\n  const [date, setDate] = React.useState<Date>()')
    source = replace(source, '<Calendar className=', '<Calendar mode="single" selected={date} onSelect={setDate} className=')
  }
  if (relative.endsWith("sidebar-13/components/settings-dialog.tsx")) {
    source = replace(source, 'const [open, setOpen] = React.useState(true)', 'const [open, setOpen] = React.useState(true)\n  const [active, setActive] = React.useState("Messages & media")')
    source = replace(source, 'isActive={item.name === "Messages & media"}', 'isActive={item.name === active}')
    source = replace(source, '<a href="#">', '<a href="#" onClick={event => { event.preventDefault(); setActive(item.name) }}>')
    source = source.replace('<BreadcrumbPage>Messages & media</BreadcrumbPage>', '<BreadcrumbPage>{active}</BreadcrumbPage>')
  }
  if (relative.endsWith("dashboard-01/components/data-table.tsx")) {
    source = source
      .replaceAll("Section Type", "类型")
      .replaceAll("Showing total visitors for the last 6 months", "展示最近 6 个月的访问总量")
      .replaceAll("Trending up by 5.2% this month", "本月增长 5.2%")
      .replaceAll("January", "一月")
      .replaceAll("February", "二月")
      .replaceAll("March", "三月")
      .replaceAll("April", "四月")
      .replaceAll("May", "五月")
      .replaceAll("June", "六月")
      .replaceAll("row(s) selected.", "行已选中。")
  }
  if (relative.endsWith("dashboard-01/components/chart-area-interactive.tsx")) {
    source = source.replaceAll('toLocaleDateString("en-US"', 'toLocaleDateString("zh-CN"')
    source = replace(source, 'onValueChange={setTimeRange}', 'onValueChange={value => { if (value) setTimeRange(value) }}')
    source = replace(source, '            Total for the last 3 months', '            {{ "90d": "最近 3 个月合计", "30d": "最近 30 天合计", "7d": "最近 7 天合计" }[timeRange]}')
    source = replace(source, '<span className="@[540px]/card:hidden">Last 3 months</span>', '<span className="@[540px]/card:hidden">{{ "90d": "最近 3 个月", "30d": "最近 30 天", "7d": "最近 7 天" }[timeRange]}</span>')
  }
  return source
}
