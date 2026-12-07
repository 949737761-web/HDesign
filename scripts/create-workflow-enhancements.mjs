// Keep the pinned card composition; expose inspectable, explicitly local states.
export function enhanceCreateWorkflows(file, source, implementation) {
  if (!file.startsWith('blocks/preview')) return source
  const shared = implementation === 'radix' ? '../../../' : '../../../../'
  const press = implementation === 'aria' ? 'onPress' : 'onClick'
  const disabled = implementation === 'aria' ? 'isDisabled' : 'disabled'
  const select = implementation === 'aria' ? 'onChange' : 'onValueChange'
  const replace = (from, to) => {
    if (!source.includes(from)) throw new Error(`Create workflow drift: ${implementation}/${file}: ${from.slice(0, 60)}`)
    source = source.replace(from, to)
  }
  const state = (name, imports, code) => {
    source = `import * as React from "react"\nimport { ${imports} } from "${shared}workflow-state"\n` + source
    replace(`export function ${name}() {`, `export function ${name}() {\n${code}`)
  }
  if (file.endsWith('/file-upload.tsx')) {
    state('FileUpload', 'mergeLocalFiles, localFileKey, type LocalFileInfo', `
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [files, setFiles] = React.useState<LocalFileInfo[]>([])
  const [errors, setErrors] = React.useState<string[]>([])
  const [notice, setNotice] = React.useState("")
  const [dragging, setDragging] = React.useState(false)
  const accept = (incoming: File[]) => {
    const result = mergeLocalFiles(files, incoming)
    setFiles(result.files); setErrors(result.errors)
    setNotice(result.added ? "新增 " + result.added + " 个文件；共选择 " + result.files.length + " 个。仅保留本地元数据，尚未上传。" : "未添加新文件。")
  }
  const remove = (file: LocalFileInfo) => {
    const next = files.filter(item => localFileKey(item) !== localFileKey(file))
    setFiles(next); setErrors([]); setNotice("已移除文件；剩余 " + next.length + " 个。")
  }`)
    replace('<Empty className="border">', `<input ref={inputRef} type="file" hidden multiple accept=".png,.jpg,.jpeg,.pdf" aria-label="选择本地文件" onChange={(event) => { const selected = Array.from(event.currentTarget.files ?? []); event.currentTarget.value = ""; accept(selected) }} />
        <Empty className={dragging ? "border border-primary bg-primary/5" : "border"} onDragOver={(event) => { event.preventDefault(); event.dataTransfer.dropEffect = "copy"; setDragging(true) }} onDragLeave={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDragging(false) }} onDrop={(event) => { event.preventDefault(); setDragging(false); accept(Array.from(event.dataTransfer.files)) }}>`)
    replace('<Button>浏览文件</Button>', `<Button type="button" ${press}={() => inputRef.current?.click()}>浏览文件</Button>`)
    replace('</Empty>\n      </CardContent>', `</Empty>
        {errors.length > 0 && <ul role="alert" aria-label="文件选择错误" tabIndex={0} className="mt-3 grid max-h-32 gap-1 overflow-y-auto text-sm text-destructive break-words">{errors.map((error, index) => <li key={index}>{error}</li>)}</ul>}
        {notice && <p role="status" className="mt-3 text-sm text-muted-foreground break-words">{notice}</p>}
        {files.length > 0 && <ul aria-label="已选择的本地文件" tabIndex={0} className="mt-3 grid max-h-64 min-w-0 gap-2 overflow-y-auto">{files.map(file => <li key={localFileKey(file)} className="flex min-w-0 items-center gap-2 rounded-md border p-2 text-sm"><div className="min-w-0 flex-1"><p className="truncate" title={file.name}>{file.name}</p><p className="text-xs text-muted-foreground">{file.size < 1024 ? file.size + " B" : (file.size / 1024).toFixed(1) + " KB"} · 未上传</p></div><Button type="button" variant="ghost" size="sm" aria-label={"移除文件 " + file.name} ${press}={() => remove(file)}>移除</Button></li>)}</ul>}
      </CardContent>`)
  }
  if (file.endsWith('/invite-team.tsx')) {
    state('InviteTeam', 'validateInvitations, invitationRoles, type InvitationDraft', `
  const [invites, setInvites] = React.useState<InvitationDraft[]>([{ id: 1, email: "alex@example.com", role: "editor" }, { id: 2, email: "sam@example.com", role: "viewer" }])
  const nextId = React.useRef(3)
  const [error, setError] = React.useState<{ index: number; message: string } | null>(null)
  const [notice, setNotice] = React.useState("")
  const [records, setRecords] = React.useState<InvitationDraft[]>([])
  const [copyError, setCopyError] = React.useState("")
  const [copying, setCopying] = React.useState(false)
  const link = new URL("./create?demo=invite", window.location.href).href
  const update = (id: number, patch: Partial<InvitationDraft>) => { setInvites(items => items.map(item => item.id === id ? { ...item, ...patch } : item)); setError(null); setNotice(""); setCopyError("") }
  const add = () => {
    if (invites.length >= 6) return
    const id = nextId.current++
    setInvites(items => [...items, { id, email: "", role: "viewer" }]); setError(null); setNotice(""); setCopyError("")
    requestAnimationFrame(() => document.getElementById("invite-email-" + id)?.focus())
  }
  const remove = (id: number) => { setInvites(items => items.filter(item => item.id !== id)); setError(null); setNotice(""); setCopyError(""); requestAnimationFrame(() => document.getElementById("add-invite")?.focus()) }
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setNotice(""); setCopyError("")
    const invalid = validateInvitations(invites); setError(invalid)
    if (invalid) { document.getElementById("invite-email-" + invites[invalid.index]?.id)?.focus(); return }
    const normalized = invites.map(item => ({ ...item, email: item.email.trim().toLowerCase() }))
    setInvites(normalized); setRecords(normalized)
    setNotice("已生成 " + normalized.length + " 条本地邀请记录，未发送邮件，也未授予工作空间权限。")
  }
  const copy = async () => {
    setCopying(true); setCopyError(""); setNotice("")
    try { await navigator.clipboard.writeText(link); setNotice("演示链接已复制；此链接不授予工作空间权限。") }
    catch { setCopyError("无法访问剪贴板，请手动选中并复制演示链接。") }
    finally { setCopying(false) }
  }`)
    replace('<CardContent className="flex flex-col gap-4">', '<CardContent><form id="invite-form" noValidate onSubmit={handleSubmit} className="flex flex-col gap-4">')
    replace(`{[
            { email: "alex@example.com", role: "editor" },
            { email: "sam@example.com", role: "viewer" },
          ].map((invite) => (`, '{invites.map((invite, index) => (')
    replace('key={invite.email}', 'key={invite.id}')
    replace('<Input defaultValue={invite.email} className="flex-1" />', '<Input id={"invite-email-" + invite.id} type="email" aria-label={"成员邮箱 " + (index + 1)} value={invite.email} maxLength={254} aria-invalid={error?.index === index} aria-describedby={error?.index === index ? "invite-error" : undefined} onChange={(event) => update(invite.id, { email: event.target.value })} className="min-w-0 flex-1" />')
    replace('defaultValue={invite.role}', `value={invite.role} ${select}={(value) => { if (value != null) update(invite.id, { role: String(value) }) }}`)
    replace('<SelectTrigger className="w-24">', '<SelectTrigger aria-label={"成员角色 " + (index + 1)} className="w-24 shrink-0">')
    replace('</Select>\n            </div>', `</Select>{invite.id > 2 && <Button type="button" variant="ghost" size="icon-sm" aria-label={"移除邀请 " + (index + 1)} ${press}={() => remove(invite.id)}><IconPlaceholder tabler="IconX" /></Button>}
            </div>`)
    replace('<Button variant="outline">', `<Button id="add-invite" type="button" variant="outline" ${disabled}={invites.length >= 6} ${press}={add}>`)
    replace('或分享邀请链接', '或复制演示链接（不授予权限）')
    replace('defaultValue="https://app.co/invite/x8f2k"', 'value={link}')
    replace('size="icon-xs" aria-label="Copy link"', `type="button" size="icon-xs" aria-label="复制演示邀请链接" ${disabled}={copying} ${press}={copy}`)
    replace('</CardContent>', `{error && <p id="invite-error" role="alert" className="text-sm text-destructive break-words">{error.message}</p>}
        {copyError && <p role="alert" className="text-sm text-destructive">{copyError}</p>}
        {notice && <p role="status" className="text-sm text-muted-foreground break-words">{notice}</p>}
        {records.length > 0 && <ul aria-label="本地邀请记录" className="grid min-w-0 gap-2 text-sm">{records.map(item => <li key={item.id} className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-md border p-2"><span className="truncate" title={item.email}>{item.email}</span><span className="text-muted-foreground">{invitationRoles[item.role]}</span></li>)}</ul>}
        </form></CardContent>`)
    replace('<Button className="w-full">发送邀请</Button>', '<Button type="submit" form="invite-form" className="w-full">发送邀请</Button>')
  }
  if (file.endsWith('/receiving-method.tsx')) {
    state('ReceivingMethod', 'validatePayout, normalizeBankAccount, type PayoutDraft', `
  const [draft, setDraft] = React.useState<PayoutDraft>({ holder: "HDesign 演示工作室", method: "bank", bank: "", paypal: "" })
  const [saved, setSaved] = React.useState<PayoutDraft | null>(null)
  const [error, setError] = React.useState<{ field: string; message: string } | null>(null)
  const [notice, setNotice] = React.useState("")
  const [visible, setVisible] = React.useState(true)
  const update = (patch: Partial<PayoutDraft>) => { setDraft(value => ({ ...value, ...patch })); setError(null); setNotice("") }
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setNotice("")
    const invalid = validatePayout(draft); setError(invalid)
    if (invalid) { document.getElementById(invalid.field)?.focus(); return }
    const next = { ...draft, holder: draft.holder.trim(), bank: normalizeBankAccount(draft.bank), paypal: draft.paypal.trim() }
    setDraft(next); setSaved(next); setNotice("已保存到本地演示，未绑定真实收款账户。刷新页面后清除。")
  }
  const dirty = saved && JSON.stringify(saved) !== JSON.stringify(draft)
  if (!visible) return null`)
    replace('variant="ghost" size="icon-sm" className="bg-muted"', `type="button" variant="ghost" size="icon-sm" className="bg-muted" aria-label="关闭收款方式" ${press}={() => setVisible(false)}`)
    replace('defaultValue="Synthetic Horizons Music LLC"', 'value={draft.holder} maxLength={80} onChange={(event) => update({ holder: event.target.value })} aria-invalid={error?.field === "account-holder"} aria-describedby={error?.field === "account-holder" ? "payout-error" : undefined}')
    replace('defaultValue="bank"', `aria-label="选择收款方式" value={draft.method} ${select}={(value) => { if (value === "bank" || value === "paypal") update({ method: value }) }}`)
    replace('<FieldLabel htmlFor="iban">IBAN / 账户号码</FieldLabel>', '<FieldLabel htmlFor="iban">{draft.method === "bank" ? "IBAN / 账户号码" : "PayPal 邮箱"}</FieldLabel>')
    replace('<Input id="iban" placeholder="DE89 3704 0044 ...." />', '<Input id="iban" type={draft.method === "paypal" ? "email" : "text"} placeholder={draft.method === "bank" ? "DE89 3704 0044 ...." : "name@example.com"} value={draft.method === "bank" ? draft.bank : draft.paypal} maxLength={draft.method === "bank" ? 60 : 254} onChange={(event) => update(draft.method === "bank" ? { bank: event.target.value } : { paypal: event.target.value })} aria-invalid={error?.field === "iban"} aria-describedby={error?.field === "iban" ? "payout-error" : undefined} />')
    replace('<CardContent>', '<CardContent><form id="payout-form" noValidate onSubmit={handleSubmit}>')
    replace('</CardContent>', `{error && <p id="payout-error" role="alert" className="mt-3 text-sm text-destructive break-words">{error.message}</p>}
        {notice && <p role="status" className="mt-3 text-sm text-muted-foreground break-words">{notice}</p>}
        {saved && <dl aria-label="已保存的演示收款设置" className="mt-3 grid min-w-0 gap-2 rounded-md border p-3 text-sm"><div className="grid grid-cols-[auto_minmax(0,1fr)] gap-3"><dt>持有人</dt><dd className="text-right break-words">{saved.holder}</dd></div><div className="flex justify-between gap-3"><dt>方式</dt><dd>{saved.method === "bank" ? "银行转账" : "PayPal"}</dd></div><div className="grid grid-cols-[auto_minmax(0,1fr)] gap-3"><dt>账户</dt><dd className="text-right break-words">{saved.method === "bank" ? "•••• " + saved.bank.slice(-4) : saved.paypal.replace(/^(.{1,2})[^@]*@/, "$1•••@")}</dd></div></dl>}
        </form></CardContent>`)
    replace('<CardFooter>', '<CardFooter className="flex-col gap-2">')
    replace(`<Button className="w-full" ${disabled}>`, '<Button type="submit" form="payout-form" className="w-full">')
    replace('</Button>\n      </CardFooter>', `</Button>{dirty && <Button type="button" variant="outline" className="w-full" ${press}={() => { if (saved) setDraft(saved); setError(null); setNotice("已恢复最近保存的演示收款设置。") }}>恢复已保存设置</Button>}
      </CardFooter>`)
  }
  return source
}
