// Complete the upstream example's local interactions without changing its
// composition or styling. These edits run before localization.
function replace(source, from, to) {
  if (!source.includes(from)) throw new Error(`Upstream example changed; missing enhancement anchor: ${from.slice(0, 80)}`)
  return source.replace(from, to)
}

export function enhanceWorkspace(source, relative) {
  if (relative.endsWith("dashboard-01/components/data-table.tsx")) {
    source = replace(source, "// Create a separate component for the drag handle", `type DataItem = z.infer<typeof schema>
const DataActionsContext = React.createContext<{
  update: (id: number, patch: Partial<DataItem>) => void
  remove: (id: number) => void
  duplicate: (item: DataItem) => void
  edit: (item: DataItem) => void
} | null>(null)

function RowActions({ item }: { item: DataItem }) {
  const actions = React.useContext(DataActionsContext)!
  return <DropdownMenu><DropdownMenuTrigger asChild><Button variant="ghost" className="flex size-8 text-muted-foreground data-[state=open]:bg-muted" size="icon" aria-label={"打开菜单：" + item.header}><IconDotsVertical /></Button></DropdownMenuTrigger><DropdownMenuContent align="end" className="w-32"><DropdownMenuItem onSelect={() => actions.edit(item)}>Edit</DropdownMenuItem><DropdownMenuItem onSelect={() => actions.duplicate(item)}>Make a copy</DropdownMenuItem><DropdownMenuItem onSelect={() => toast.success("已收藏「" + item.header + "」")}>Favorite</DropdownMenuItem><DropdownMenuSeparator /><DropdownMenuItem variant="destructive" onSelect={() => actions.remove(item.id)}>Delete</DropdownMenuItem></DropdownMenuContent></DropdownMenu>
}

// Create a separate component for the drag handle`)
    const start = source.indexOf('  columnHelper.display({\n    id: "actions",')
    const end = source.indexOf("\n])", start)
    if (start < 0 || end < 0) throw new Error("Missing dashboard action column")
    source = source.slice(0, start) + '  columnHelper.display({ id: "actions", cell: ({ row }) => <RowActions item={row.original} /> }),' + source.slice(end)
    source = replace(source, "  const [data, setData] = React.useState(() => initialData)", `  const [data, setData] = React.useState(() => initialData)
  const [view, setView] = React.useState("outline")
  const [editing, setEditing] = React.useState<DataItem | null>(null)
  const actions = {
    update: (id: number, patch: Partial<DataItem>) => { setData(rows => rows.map(row => row.id === id ? { ...row, ...patch } : row)); toast.success("已更新当前示例数据") },
    remove: (id: number) => { setData(rows => rows.filter(row => row.id !== id)); setRowSelection({}); toast.success("已删除当前示例行") },
    duplicate: (item: DataItem) => { setData(rows => [...rows, { ...item, id: Math.max(0, ...rows.map(row => row.id)) + 1, header: item.header + "（副本）" }]); toast.success("已创建副本") },
    edit: setEditing,
  }`)
    source = replace(source, '    <Tabs\n      defaultValue="outline"', '    <DataActionsContext.Provider value={actions}><Tabs\n      value={view} onValueChange={setView}')
    source = replace(source, '<Select defaultValue="outline">', '<Select value={view} onValueChange={setView}>')
    source = replace(source, '<Button variant="outline" size="sm">\n            <IconPlus />', `<Button variant="outline" size="sm" onClick={() => {
            const item: DataItem = { id: Math.max(0, ...data.map(row => row.id)) + 1, header: "新章节", type: "Narrative", status: "Not Started", target: "0", limit: "0", reviewer: "Assign reviewer" }
            setData(rows => [...rows, item]); setEditing(item)
          }}>
            <IconPlus />`)
    source = replace(source, "    </Tabs>\n  )\n}", "    </Tabs>{editing && <TableCellViewer key={editing.id} item={editing} defaultOpen onClose={() => setEditing(null)} />}</DataActionsContext.Provider>\n  )\n}")
    source = replace(source, 'function TableCellViewer({ item }: { item: z.infer<typeof schema> }) {\n  const isMobile = useIsMobile()', `function TableCellViewer({ item, defaultOpen = false, onClose }: { item: DataItem; defaultOpen?: boolean; onClose?: () => void }) {
  const isMobile = useIsMobile()
  const actions = React.useContext(DataActionsContext)!
  const [open, setOpen] = React.useState(defaultOpen)
  const formId = React.useId()`)
    source = replace(source, '<Drawer direction={isMobile ? "bottom" : "right"}>', '<Drawer open={open} onOpenChange={value => { setOpen(value); if (!value) onClose?.() }} direction={isMobile ? "bottom" : "right"}>')
    source = replace(source, '<DrawerTrigger asChild>\n        <Button variant="link"', '{!defaultOpen && <DrawerTrigger asChild>\n        <Button variant="link"')
    source = replace(source, '      </DrawerTrigger>\n      <DrawerContent>', '      </DrawerTrigger>}\n      <DrawerContent>')
    source = replace(source, '<form className="flex flex-col gap-4">', `<form id={formId} className="flex flex-col gap-4" onSubmit={event => {
            event.preventDefault()
            const values = new FormData(event.currentTarget)
            actions.update(item.id, Object.fromEntries(values.entries()) as Partial<DataItem>)
            setOpen(false); onClose?.()
          }}>`)
    for (const name of ["header", "target", "limit"]) source = source.replace(`id="${name}" defaultValue={item.${name}}`, `id="${name}" name="${name}" required defaultValue={item.${name}}`)
    for (const name of ["type", "status", "reviewer"]) source = replace(source, `<Select defaultValue={item.${name}}>`, `<Select name="${name}" defaultValue={item.${name}}>`)
    source = replace(source, "<Button>Submit</Button>", '<Button type="submit" form={formId}>Submit</Button>')
    // Replace the original fake delayed saving toast with actual local edits.
    source = source.replace(/toast\.promise\(new Promise\(\(resolve\) => setTimeout\(resolve, 1000\)\), \{[\s\S]*?\}\)/g, 'const field = e.currentTarget.querySelector("input")!\n          field.defaultValue = field.value\n          toast.success("已更新当前示例数值")')
    source = replace(source, '                      {column.id}', '                      {({ header: "标题", type: "类型", status: "状态", target: "目标", limit: "上限", reviewer: "审核人" } as Record<string, string>)[column.id] ?? column.id}')
    // Keep the single-column content placeholders of the upstream tab examples.
    // They remain structural demonstrations, not remote data services.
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
  }
  return source
}
