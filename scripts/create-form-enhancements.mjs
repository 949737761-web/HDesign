// Stateful form demos layered over the pinned upstream layout. No service calls.
export function enhanceCreateForms(file, source, implementation) {
  if (!file.startsWith("blocks/preview-02/cards/")) return source
  const shared = implementation === "radix" ? "../../../" : "../../../../"
  const replace = (from, to) => {
    if (!source.includes(from)) throw new Error(`Create form drift: ${implementation}/${file}: ${from.slice(0, 60)}`)
    source = source.replace(from, to)
  }
  const state = (name, code) => {
    if (!/^['"]use client['"];?$/m.test(source)) source = '"use client"\n\n' + source
    if (!source.includes('import * as React from "react"')) source = 'import * as React from "react"\n' + source
    replace(`export function ${name}() {`, `export function ${name}() {\n${code}`)
  }
  const wrap = (id, feedback) => {
    replace('<CardContent>', `<CardContent><form id="${id}" noValidate onSubmit={handleSubmit}>`)
    replace('</CardContent>', `${feedback}</form></CardContent>`)
  }
  const message = (id) => `<p id="${id}-error" role="alert" className="mt-3 text-sm text-destructive break-words">{error?.message}</p>`
  const errorState = `  const [error, setError] = React.useState<{ field: string; message: string } | null>(null)
  const invalid = (field: string, message: string) => { setError({ field, message }); document.getElementById(field)?.focus() }
`
  const invalidProps = (id, form) => `aria-invalid={error?.field === "${id}"} aria-describedby={error?.field === "${id}" ? "${form}-error" : undefined}`
  const press = implementation === "aria" ? "onPress" : "onClick"
  const select = implementation === "aria" ? "onChange" : "onValueChange"
  if (file.endsWith('/new-milestone.tsx')) {
    state("NewMilestone", `${errorState}
  const initialDate = React.useMemo(() => (new Date().getFullYear() + 1) + "-12-31", [])
  const [name, setName] = React.useState("")
  const [amount, setAmount] = React.useState("15000")
  const [date, setDate] = React.useState(initialDate)
  const [goals, setGoals] = React.useState<{ name: string; amount: number; date: string }[]>([])
  const [notice, setNotice] = React.useState("")
  const reset = () => { setName(""); setAmount("15000"); setDate(initialDate); setError(null); setNotice("") }
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setNotice(""); setError(null)
    if (!name.trim()) return invalid("goal-name", "请输入目标名称。")
    if (!/^\\d+(?:\\.\\d{1,2})?$/.test(amount) || !(Number(amount) > 0) || Number(amount) > 100000000) return invalid("target-amount", "请输入大于 0 且不超过 100,000,000 的金额，最多两位小数。")
    const today = new Date(); const localDate = today.getFullYear() + "-" + String(today.getMonth() + 1).padStart(2, "0") + "-" + String(today.getDate()).padStart(2, "0")
    if (!/^\\d{4}-\\d{2}-\\d{2}$/.test(date) || date < localDate) return invalid("target-date", "请选择今天或之后的目标日期。")
    setGoals((items) => [...items, { name: name.trim(), amount: Number(amount), date }])
    setNotice("目标已添加到当前演示。刷新页面后清除。")
    setName("")
  }`)
    replace('placeholder="e.g. New Car, Home Downpayment"', `placeholder="例如：购车、首付" value={name} maxLength={60} onChange={(event) => { setName(event.target.value); setError(null); setNotice("") }} ${invalidProps('goal-name', 'milestone-form')}`)
    replace('id="target-amount" defaultValue="$15,000"', `id="target-amount" inputMode="decimal" value={amount} onChange={(event) => { setAmount(event.target.value); setError(null); setNotice("") }} ${invalidProps('target-amount', 'milestone-form')}`)
    replace('id="target-date" defaultValue="Dec 2025"', `id="target-date" type="date" className="min-w-0" value={date} onChange={(event) => { setDate(event.target.value); setError(null); setNotice("") }} ${invalidProps('target-date', 'milestone-form')}`)
    wrap('milestone-form', `{error && ${message('milestone-form')}}{notice && <p role="status" className="mt-3 text-sm text-muted-foreground">{notice}</p>}{goals.length > 0 && <ul aria-label="已创建的目标" className="mt-3 grid gap-2">{goals.map((goal, index) => <li key={index} className="grid min-w-0 gap-1 rounded-md border p-3 text-sm"><span className="font-medium break-words">{goal.name}</span><span className="text-muted-foreground">{goal.amount.toLocaleString("zh-CN", { style: "currency", currency: "USD" })} · {goal.date}</span></li>)}</ul>}`)
    replace('<Button className="w-full">创建目标</Button>', '<Button type="submit" form="milestone-form" className="w-full">创建目标</Button>')
    replace('<Button variant="outline" className="w-full">', `<Button type="button" variant="outline" className="w-full" ${press}={reset}>`)
  }
  if (file.endsWith('/social-links.tsx')) {
    state("SocialLinks", `${errorState}
  const [saved, setSaved] = React.useState({ spotify: "spotify.com/artist/3j...2k", instagram: "@julianduryea_music", soundcloud: "", website: "" })
  const [draft, setDraft] = React.useState(saved)
  const [notice, setNotice] = React.useState("")
  const change = (key: keyof typeof draft, value: string) => { setDraft((current) => ({ ...current, [key]: value })); setError(null); setNotice("") }
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setError(null); setNotice("")
    const next = Object.fromEntries(Object.entries(draft).map(([key, value]) => [key, value.trim()])) as typeof draft
    for (const [key, id] of [["spotify", "spotify-url"], ["soundcloud", "soundcloud-url"], ["website", "website-url"]] as const) {
      if (!next[key]) continue
      try { const parsed = new URL(/^[a-z][a-z0-9+.-]*:/i.test(next[key]) ? next[key] : "https://" + next[key]); if (!["https:", "http:"].includes(parsed.protocol) || !parsed.hostname.includes(".") || parsed.username || parsed.password) throw new Error() }
      catch { return invalid(id, "请输入有效的 HTTP 或 HTTPS 链接。") }
    }
    if (next.instagram && !/^@?[a-zA-Z0-9._]{1,30}$/.test(next.instagram)) return invalid("instagram-handle", "请输入最多 30 位的用户名，仅支持字母、数字、点和下划线。")
    setSaved(next); setDraft(next); setNotice("社交链接已保存到当前演示。放弃修改将恢复这次保存的内容。")
  }`)
    for (const [id, key, existing] of [
      ['spotify-url', 'spotify', 'defaultValue="spotify.com/artist/3j...2k"'],
      ['instagram-handle', 'instagram', 'defaultValue="@julianduryea_music"'],
      ['soundcloud-url', 'soundcloud', 'placeholder="soundcloud.com/username"'],
      ['website-url', 'website', 'placeholder="https://yoursite.com"'],
    ]) replace(existing, `${key === 'soundcloud' || key === 'website' ? existing : ''} value={draft.${key}} maxLength={500} onChange={(event) => change("${key}", event.target.value)} ${invalidProps(id, 'social-form')}`)
    replace('Spotify Artist URL', 'Spotify 艺人链接')
    replace('Instagram Handle', 'Instagram 用户名')
    replace('SoundCloud URL', 'SoundCloud 链接')
    wrap('social-form', `{error && ${message('social-form')}}{notice && <p role="status" className="mt-3 text-sm text-muted-foreground">{notice}</p>}`)
    replace('<Button variant="secondary" className="style-sera:flex-1">', `<Button type="button" variant="secondary" className="style-sera:flex-1" ${press}={() => { setDraft(saved); setError(null); setNotice("已恢复上次保存的链接。") }}>`)
    replace('<Button className="style-sera:flex-1">保存更改</Button>', '<Button type="submit" form="social-form" className="style-sera:flex-1">保存更改</Button>')
  }
  if (file.endsWith('/notification-settings.tsx')) {
    replace('  const allChecked =', '  const [saved, setSaved] = React.useState<string[] | null>(null)\n\n  const allChecked =')
    replace('    setChecked(Object.fromEntries', '    setSaved(null)\n    setChecked(Object.fromEntries')
    replace('    setChecked((prev)', '    setSaved(null)\n    setChecked((prev)')
    for (const [from, to] of Object.entries({
      'Transaction alerts': '交易提醒', 'Deposits, withdrawals, and transfers.': '存款、取款和转账动态。',
      'Security alerts': '安全提醒', 'Login attempts and account changes.': '登录尝试和账户变更。',
      'Goal milestones': '目标里程碑', 'Updates at 25%, 50%, 75%, and 100%.': '进度达到 25%、50%、75% 和 100% 时通知。',
      'Market updates': '市场动态', 'Daily portfolio summary and price alerts.': '每日投资组合摘要和价格提醒。', 'Select all': '全选',
    })) source = source.replaceAll(from, to)
    replace('</CardContent>', '{saved && <p role="status" className="mt-3 text-sm text-muted-foreground break-words">已保存到当前演示：{saved.length ? saved.join("、") : "关闭全部通知"}。刷新页面后恢复默认。</p>}</CardContent>')
    replace('<Button className="w-full">保存偏好</Button>', `<Button type="button" className="w-full" ${press}={() => setSaved(NOTIFICATIONS.filter((item) => checked[item.id]).map((item) => item.label))}>保存偏好</Button>`)
  }
  if (file.endsWith('/transfer-funds.tsx')) {
    source = `import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "${shared}demo-dialog-${implementation}"\n` + source
    state("TransferFunds", `${errorState}
  const [amount, setAmount] = React.useState("1,200.00")
  const [from, setFrom] = React.useState("checking")
  const [to, setTo] = React.useState("savings")
  const [visible, setVisible] = React.useState(true)
  const [balances, setBalances] = React.useState<Record<string, number>>({ checking: 12450, business: 8920, savings: 42100, investment: 18200 })
  const [review, setReview] = React.useState<{ from: string; to: string; amount: number } | null>(null)
  const [receipt, setReceipt] = React.useState(false)
  const names: Record<string, string> = { checking: "主要账户 (··8402)", business: "企业账户 (··7731)", savings: "储蓄账户 (··1192)", investment: "投资账户 (··3349)" }
  const money = (value: number) => value.toLocaleString("en-US", { style: "currency", currency: "USD" })
  const numeric = amount.replaceAll(",", "").trim()
  const valid = /^(?:\\d+|\\d{1,3}(?:,\\d{3})+)(?:\\.\\d{1,2})?$/.test(amount.trim()) && Number(numeric) > 0
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setError(null)
    if (!valid) return invalid("transfer-amount", "请输入大于 0 的有效金额，最多两位小数。")
    if (Number(numeric) > balances[from]) return invalid("transfer-amount", "转账金额超过当前演示账户的可用余额。")
    setReceipt(false); setReview({ from, to, amount: Number(numeric) })
  }
  const confirm = () => {
    if (!review || receipt) return
    setBalances((current) => ({ ...current, [review.from]: Math.round((current[review.from] - review.amount) * 100) / 100, [review.to]: Math.round((current[review.to] + review.amount) * 100) / 100 }))
    setReceipt(true)
  }
  if (!visible) return null`)
    replace('variant="ghost" size="icon-sm" className="bg-muted"', `type="button" variant="ghost" size="icon-sm" className="bg-muted" aria-label="关闭转账" ${press}={() => setVisible(false)}`)
    replace('id="transfer-amount" defaultValue="1,200.00"', `id="transfer-amount" inputMode="decimal" value={amount} onChange={(event) => { setAmount(event.target.value); setError(null) }} ${invalidProps('transfer-amount', 'transfer-form')}`)
    for (const [key, initial, items] of [['from', 'checking', 'FROM_ACCOUNTS'], ['to', 'savings', 'TO_ACCOUNTS']]) {
      const original = implementation === 'base' ? `items={${items}} defaultValue="${initial}"` : `defaultValue="${initial}"`
      const controlled = `${implementation === 'base' ? `items={${items}.map((item) => ({ ...item, label: names[item.value] + " — " + money(balances[item.value]) }))} ` : ''}value={${key}} ${select}={(value) => { if (value != null) { ${key === 'from' ? 'setFrom' : 'setTo'}(String(value)); setError(null) } }}`
      replace(original, controlled)
    }
    if (implementation === 'radix') {
      for (const [name, value, initial] of [['主要账户 (··8402)', 'checking', '12,450.00'], ['企业账户 (··7731)', 'business', '8,920.00'], ['储蓄账户 (··1192)', 'savings', '42,100.00'], ['投资账户 (··3349)', 'investment', '18,200.00']]) replace(`${name} — $${initial}`, `{names.${value}} — {money(balances.${value})}`)
    } else if (implementation === 'aria') source = source.replaceAll('{item.label}', '{names[item.value]} — {money(balances[item.value])}')
    replace('$1,200.00', '{valid ? money(Number(numeric)) : "—"}')
    wrap('transfer-form', `{error && ${message('transfer-form')}}`)
    replace('<Button className="w-full">确认转账</Button>', '<Button type="submit" form="transfer-form" className="w-full">确认转账</Button>')
    replace('    </Card>\n  )', `      <Dialog open={!!review} onOpenChange={(open) => { if (!open) setReview(null) }}><DialogContent><DialogHeader><DialogTitle>{receipt ? "演示转账已完成" : "核对演示转账"}</DialogTitle><DialogDescription>仅更新当前画布的样例余额，不连接银行或执行真实转账。</DialogDescription></DialogHeader>{review && <dl className="grid min-w-0 gap-3 text-sm"><div className="flex justify-between gap-3"><dt>转出账户</dt><dd className="text-right">{names[review.from]}</dd></div><div className="flex justify-between gap-3"><dt>转入账户</dt><dd className="text-right">{names[review.to]}</dd></div><div className="flex justify-between gap-3"><dt>金额</dt><dd>{money(review.amount)}</dd></div>{receipt && <><div className="flex justify-between gap-3"><dt>转出余额</dt><dd>{money(balances[review.from])}</dd></div><div className="flex justify-between gap-3"><dt>转入余额</dt><dd>{money(balances[review.to])}</dd></div></>}</dl>}<DialogFooter><Button type="button" variant="outline" ${press}={() => setReview(null)}>{receipt ? "关闭" : "取消"}</Button>{!receipt && <Button type="button" ${press}={confirm}>确认演示转账</Button>}</DialogFooter></DialogContent></Dialog>
    </Card>\n  )`)
  }
  return source
}
