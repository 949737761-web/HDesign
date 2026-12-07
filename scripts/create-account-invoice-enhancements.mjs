// Preserve the pinned card composition; behavior remains local to the preview.
export function enhanceAccountInvoice(file, source, implementation) {
  if (!file.endsWith('/account-access.tsx') && !file.endsWith('/invoice.tsx')) return source
  const shared = implementation === 'radix' ? '../../../' : '../../../../'
  const press = implementation === 'aria' ? 'onPress' : 'onClick'
  const disabled = implementation === 'aria' ? 'isDisabled' : 'disabled'
  const replace = (from, to) => {
    if (!source.includes(from)) throw new Error(`Account/invoice source drift: ${implementation}/${file}: ${from.slice(0, 60)}`)
    source = source.replace(from, to)
  }
  source = `import * as React from "react"\nimport { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "${shared}demo-dialog-${implementation}"\n` + source
  if (file.endsWith('/account-access.tsx')) {
    source = `import { validateAccess, type AccessError } from "${shared}account-invoice-state"\n` + source
    replace('export function AccountAccess() {', `export function AccountAccess() {
  const [email, setEmail] = React.useState("artist@example.com")
  const [password, setPassword] = React.useState("password123")
  const [error, setError] = React.useState<AccessError | null>(null)
  const [notice, setNotice] = React.useState("")
  const [savedEmail, setSavedEmail] = React.useState("")
  const [archived, setArchived] = React.useState(false)
  const [dialog, setDialog] = React.useState<"recovery" | "archive" | null>(null)
  const check = (withPassword: boolean) => {
    const invalid = validateAccess(email, withPassword ? password : undefined)
    setError(invalid); setNotice("")
    if (invalid) document.getElementById(invalid.field)?.focus()
    return !invalid
  }
  const closeDialog = () => {
    const target = dialog === "recovery" ? "account-recovery-demo" : "account-archive-demo"
    setDialog(null)
    window.setTimeout(() => document.getElementById(target)?.focus(), 0)
  }
  const save = (event: React.FormEvent) => {
    event.preventDefault()
    if (archived || !check(true)) return
    setSavedEmail(email.trim()); setEmail(email.trim()); setPassword("")
    setNotice("已保存本地安全设置演示；未修改真实登录信息，也未验证身份。")
  }`)
    replace('<FieldGroup>', '<form id="account-access-form" noValidate onSubmit={save}><FieldGroup>')
    replace('</FieldGroup>', `</FieldGroup></form>
        {error && <p id="account-access-error" role="alert" className="mt-3 text-sm text-destructive break-words">{error.message}</p>}
        {notice && <p role="status" className="mt-3 text-sm text-muted-foreground break-words">{notice}</p>}
        {savedEmail && <p className="mt-2 text-sm break-all">本地保存邮箱：{savedEmail}</p>}`)
    replace(implementation === 'aria' ? 'defaultValue="artist@example.com"' : 'defaultValue="artist@studio.inc"', `autoComplete="email" value={email} disabled={archived} onChange={(event) => { setEmail(event.target.value); setError(null); setNotice("") }} aria-invalid={error?.field === "email-address"} aria-describedby={error?.field === "email-address" ? "account-access-error" : undefined}`)
    replace('defaultValue="password123"', `autoComplete="current-password" value={password} disabled={archived} onChange={(event) => { setPassword(event.target.value); setError(null); setNotice("") }} aria-invalid={error?.field === "current-password"} aria-describedby={error?.field === "current-password" ? "account-access-error" : undefined}`)
    replace('<a\n                href="#"', `<button\n                type="button" id="account-recovery-demo" disabled={archived} onClick={() => { if (check(false)) setDialog("recovery") }}`)
    replace('忘记密码？\n              </a>', '忘记密码？\n              </button>')
    replace('<Button className="w-full">', `<Button type="submit" form="account-access-form" className="w-full" ${disabled}={archived}>`)
    replace('          更新安全设置', '          {archived ? "账户已归档（演示）" : "更新安全设置"}')
    // Keep an actual keyboard-operable item across three different Item contracts.
    if (implementation === 'radix') {
      replace('<Item asChild variant="muted">\n          <a href="#">', '<Item variant="muted">')
      replace('          </a>\n        </Item>', '        </Item>')
    } else replace(implementation === 'base' ? '<Item variant="muted" render={<a href="#" />}>' : '<Item variant="muted" href="#">', '<Item variant="muted">')
    replace('<Item variant="muted">', `<Item variant="muted" id="account-archive-demo" role="button" tabIndex={0} aria-haspopup="dialog" className="cursor-pointer text-left" onClick={() => { if (archived) { setArchived(false); setNotice("已恢复本地账户演示，真实账户未受影响。"); setError(null) } else { setNotice(""); setDialog("archive") } }} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); event.currentTarget.click() } }}>`)
    replace('<ItemTitle>危险操作</ItemTitle>', '<ItemTitle>{archived ? "恢复账户演示" : "危险操作"}</ItemTitle>')
    replace('归档账户并移除目录', '{archived ? "恢复本地卡片编辑状态" : "归档账户并移除目录"}')
    replace('      </CardFooter>\n    </Card>', `      </CardFooter>
      <Dialog open={dialog !== null} onOpenChange={(open) => { if (!open) closeDialog() }}>
        <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{dialog === "recovery" ? "重置密码演示" : "归档账户演示"}</DialogTitle>
            <DialogDescription>{dialog === "recovery" ? "仅创建本地重置请求记录，未连接邮件或身份服务。" : "归档后，当前卡片将暂停编辑。真实账户、目录和数据均不会被删除；可以恢复本地演示。"}</DialogDescription>
          </DialogHeader>
          <p className="text-sm break-all">{dialog === "recovery" ? email.trim() : savedEmail || email.trim()}</p>
          <DialogFooter>
            <Button type="button" variant="outline" ${press}={closeDialog}>取消</Button>
            <Button type="button" variant={dialog === "archive" ? "destructive" : "default"} ${press}={() => {
              if (dialog === "recovery") setNotice("已创建本地密码重置请求：" + email.trim() + "；未发送邮件。")
              else { setArchived(true); setPassword(""); setError(null); setNotice("已归档当前卡片的本地演示；真实账户与数据未更改，可点击恢复。") }
              closeDialog()
            }}>{dialog === "recovery" ? "创建重置请求" : "确认本地归档"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>`)
  } else {
    source = `import { demoInvoice, invoiceSubtotal as subtotal, invoiceTotal as totalDue, invoiceCurrency as formatCurrency, downloadInvoicePdf } from "${shared}account-invoice-state"\n` + source
    const start = source.indexOf('const INVOICE_ITEMS = [')
    const end = source.indexOf('export function Invoice()')
    if (start < 0 || end < start) throw new Error('Invoice data source drift')
    source = source.slice(0, start) + 'const INVOICE_ITEMS = demoInvoice.items\n\n' + source.slice(end)
    replace('export function Invoice() {', `export function Invoice() {
  const [open, setOpen] = React.useState(false)
  const [paid, setPaid] = React.useState(false)
  const [exporting, setExporting] = React.useState(false)
  const [notice, setNotice] = React.useState("")
  const [error, setError] = React.useState("")
  const payRef = React.useRef<HTMLButtonElement>(null)
  const close = () => { setOpen(false); window.setTimeout(() => payRef.current?.focus(), 0) }
  const exportPdf = async () => {
    if (exporting) return
    setExporting(true); setError(""); setNotice("")
    try { await downloadInvoicePdf(paid); setNotice("已生成 PDF 并发起浏览器下载；此文件为前端演示明细，不是正式财税票据。") }
    catch { setError("PDF 生成失败，请重试。") }
    finally { setExporting(false) }
  }`)
    replace('Invoice #INV-2847', '发票 #INV-2847')
    replace('Due March 30, 2026', '到期日期：2026 年 3 月 30 日（示例）')
    replace('<Badge variant="secondary">待处理</Badge>', '<Badge variant="secondary">{paid ? "已支付（演示）" : "待处理"}</Badge>')
    replace('                待付总额', '                {paid ? "已付总额（演示）" : "待付总额"}')
    replace('      </CardContent>', `        {error && <p role="alert" className="mt-3 text-sm text-destructive">{error}</p>}
        {notice && <p role="status" className="mt-3 text-sm text-muted-foreground break-words">{notice}</p>}
        {paid && <p className="mt-2 text-sm">本地演示回执：DEMO-INV-2847 · {formatCurrency(totalDue)} · 未扣款</p>}
      </CardContent>`)
    replace('<Button variant="outline" size="sm">', `<Button type="button" variant="outline" size="sm" ${disabled}={exporting} ${press}={() => { void exportPdf() }}>`)
    replace('          下载 PDF', '          {exporting ? "正在生成…" : "下载 PDF"}')
    replace('<Button size="sm" className="ml-auto">', `<Button ref={payRef} type="button" size="sm" className="ml-auto" ${press}={() => { setError(""); setOpen(true) }}>`)
    replace('          立即支付', '          {paid ? "查看回执" : "立即支付"}')
    replace('      </CardFooter>\n    </Card>', `      </CardFooter>
      <Dialog open={open} onOpenChange={(next) => { if (!next) close() }}>
        <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto">
          <DialogHeader><DialogTitle>{paid ? "本地演示回执" : "确认支付演示"}</DialogTitle><DialogDescription>这是本地状态演示，不会扣款或创建真实交易。刷新页面后清除。</DialogDescription></DialogHeader>
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm"><dt>发票编号</dt><dd className="text-right">{demoInvoice.id}</dd><dt>总额</dt><dd className="text-right tabular-nums">{formatCurrency(totalDue)}</dd>{paid && <><dt>回执</dt><dd className="text-right break-all">DEMO-INV-2847</dd></>}</dl>
          <DialogFooter>
            <Button type="button" variant="outline" ${press}={close}>{paid ? "关闭回执" : "取消"}</Button>
            {!paid && <Button type="button" ${press}={() => { setPaid(true); setNotice("本地支付演示已完成；未扣款，未连接支付服务。"); close() }}>确认本地支付</Button>}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>`)
  }
  return source
}
