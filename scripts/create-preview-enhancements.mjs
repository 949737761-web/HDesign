import { enhanceCreateForms } from "./create-form-enhancements.mjs"
import { enhanceCreateWorkflows } from "./create-workflow-enhancements.mjs"
import { enhanceAccountInvoice } from "./create-account-invoice-enhancements.mjs"
import { enhanceStaticForms } from "./create-static-form-enhancements.mjs"

// Local interactions added without changing the upstream card composition.
export function enhanceCreatePreview(file, source, implementation = "radix") {
  const shared = implementation === "radix" ? "../../../" : "../../../../"
  if (implementation === "base") source = source.replace('<Select items={CURRENCIES} defaultValue="usd">', '<Select defaultValue="usd">')
  if (implementation === "aria" && file.endsWith('/preferences.tsx')) source = source.replaceAll('defaultSelected', 'defaultChecked')
  const add = (line) => { source = line + "\n" + source }
  const replace = (from, to) => {
    if (!source.includes(from)) throw new Error(`Create enhancement drift: ${file}: ${from.slice(0, 60)}`)
    source = source.replace(from, to)
  }
  if (file === "ui/progress.tsx" && implementation === "radix") {
    replace('data-slot="progress"', 'data-slot="progress"\n      value={value}')
  }
  if (file === "blocks/preview-02/cards/payout-threshold.tsx") {
    add('import { previewNotice } from "../../../notice"')
    replace('const [amount, setAmount] = React.useState([2500])', 'const [amount, setAmount] = React.useState([2500])\n  const [currency, setCurrency] = React.useState("usd")\n  const [visible, setVisible] = React.useState(true)\n  const symbol = ({ usd: "$", eur: "€", gbp: "£", jpy: "¥" })[currency] ?? "$"\n  if (!visible) return null')
    replace('<Select defaultValue="usd">', '<Select value={currency} onValueChange={setCurrency}>')
    replace('variant="ghost" size="icon-sm" className="bg-muted"', 'variant="ghost" size="icon-sm" className="bg-muted" aria-label="关闭支付阈值" onClick={() => setVisible(false)}')
    replace('${amount[0].toFixed(2)}', '{symbol}{amount[0].toFixed(2)}')
    replace('<Button className="w-full">保存阈值</Button>', '<Button className="w-full" onClick={() => previewNotice("支付阈值已保存", `${symbol}${amount[0].toFixed(2)} · 仅更新当前演示，不发起真实支付。`)}>保存阈值</Button>')
  }
  if (file === "blocks/preview-02/cards/contribution-history.tsx") {
    add('import { previewNotice } from "../../../notice"')
    replace('<Button className="w-full">查看完整报告</Button>', '<Button className="w-full" onClick={() => previewNotice("贡献报告", "最近 6 个月合计 $6,250；最高月份为 5 月，$1,400。此处展示当前图表的示例数据。")}>查看完整报告</Button>')
  }
  if (file === "blocks/preview-02/cards/savings-targets.tsx") {
    add('import * as React from "react"\nimport { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "../../../ui/dialog"\nimport { Input } from "../../../ui/input"')
    replace('export function SavingsTargets() {', `export function SavingsTargets() {
  const [open, setOpen] = React.useState(false)
  const [goals, setGoals] = React.useState<{ name: string; amount: number }[]>([])
  const [name, setName] = React.useState("")
  const [target, setTarget] = React.useState("")
  const [amount, setAmount] = React.useState("1000.00")
  const [order, setOrder] = React.useState("market")
  const [review, setReview] = React.useState(false)
  const [confirmed, setConfirmed] = React.useState(false)
  const valid = Number(amount) > 0 && Number(amount) <= 12450
`)
    replace('<Button variant="outline" size="sm">', '<Button variant="outline" size="sm" onClick={() => setOpen(true)}>')
    replace('</ItemGroup>', `{goals.map((goal, index) => <Item key={index} variant="muted" className="flex-col items-stretch"><ItemContent><ItemDescription>{goal.name}</ItemDescription><span className="text-3xl font-semibold">{goal.amount.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })}</span><Progress value={0} aria-label={goal.name} /><span className="text-sm text-muted-foreground">0% 已完成</span></ItemContent></Item>)}</ItemGroup>`)
    replace('id="invest-amount" defaultValue="1,000.00"', 'id="invest-amount" inputMode="decimal" value={amount} onChange={(event) => setAmount(event.target.value.replaceAll(",", ""))} aria-invalid={!valid}')
    replace('<NativeSelect id="invest-type" defaultValue="market">', '<NativeSelect id="invest-type" value={order} onChange={(event) => setOrder(event.target.value)}>')
    replace('市价单按当前市场价格执行。', '{order === "market" ? "市价单按当前市场价格执行。" : order === "limit" ? "限价单在达到指定价格时执行。" : "止损单在达到触发价格后执行。"}')
    replace('>1.95</span>', '>{valid ? (Number(amount) / 512.82).toFixed(2) : "—"}</span>')
    replace('<Button className="w-full">检查订单</Button>', '<Button className="w-full" disabled={!valid} onClick={() => { setConfirmed(false); setReview(true) }}>检查订单</Button>')
    replace('    </div>\n  )\n}', `
      <Dialog open={open} onOpenChange={setOpen}><DialogContent><DialogHeader><DialogTitle>新建储蓄目标</DialogTitle><DialogDescription>只添加到当前预览，不写入服务端。</DialogDescription></DialogHeader><form onSubmit={(event) => { event.preventDefault(); if (!name.trim() || !(Number(target) > 0)) return; setGoals((items) => [...items, { name: name.trim(), amount: Number(target) }]); setOpen(false); setName(""); setTarget("") }} className="grid gap-4"><label className="grid gap-2">目标名称<Input value={name} onChange={(event) => setName(event.target.value)} maxLength={40} required /></label><label className="grid gap-2">目标金额<Input type="number" min="1" step="1" value={target} onChange={(event) => setTarget(event.target.value)} required /></label><DialogFooter><Button type="button" variant="outline" onClick={() => setOpen(false)}>取消</Button><Button type="submit" disabled={!name.trim()}>添加目标</Button></DialogFooter></form></DialogContent></Dialog>
      <Dialog open={review} onOpenChange={setReview}><DialogContent><DialogHeader><DialogTitle>{confirmed ? "演示订单已确认" : "检查投资订单"}</DialogTitle><DialogDescription>{confirmed ? "仅更新本地演示，不执行真实交易。" : "核对金额与订单类型，此演示不会发起投资交易。"}</DialogDescription></DialogHeader><dl className="grid gap-3"><div className="flex justify-between"><dt>金额</dt><dd>{"$" + Number(amount).toFixed(2)}</dd></div><div className="flex justify-between"><dt>类型</dt><dd>{({ market: "市价单", limit: "限价单", stop: "止损单" })[order as "market" | "limit" | "stop"]}</dd></div></dl><DialogFooter><Button variant="outline" onClick={() => setReview(false)}>关闭</Button>{!confirmed && <Button onClick={() => setConfirmed(true)}>确认演示订单</Button>}</DialogFooter></DialogContent></Dialog>
    </div>
  )
}`)
  }
  if (file === "blocks/preview-02/cards/qr-connect.tsx") {
    add('import { previewNotice } from "../../../notice"')
    replace('<Button variant="secondary" className="w-full">', '<Button variant="secondary" className="w-full" onClick={() => previewNotice("二维码样式预览", "当前为装饰图案，不配对真实设备，也不发送账户信息。")}>')
  }
  if (file === "blocks/preview-02/cards/recent-transactions.tsx") {
    add('import { previewNotice } from "../../../notice"')
    replace('<Button variant="outline" size="sm">', '<Button variant="outline" size="sm" onClick={() => previewNotice("全部交易", "当前预览展示 5 条样例交易，无更多服务端记录。")}>')
    source = source.replaceAll('<DropdownMenuItem>查看详情</DropdownMenuItem>', '<DropdownMenuItem onSelect={() => previewNotice("交易详情", "当前行是样例交易，可查看商户、类别、日期和金额；不会读取银行数据。")}>查看详情</DropdownMenuItem>')
  }
  if (file === "blocks/preview-02/cards/preferences.tsx") {
    add('import * as React from "react"\nimport { previewNotice } from "../../../notice"')
    replace('export function Preferences() {', 'export function Preferences() {\n  const [statistics, setStatistics] = React.useState(true)\n  const [email, setEmail] = React.useState(true)\n  const [currency, setCurrency] = React.useState("usd")\n  const [visible, setVisible] = React.useState(true)\n  if (!visible) return null')
    replace('<Select defaultValue="usd">', '<Select value={currency} onValueChange={setCurrency}>')
    replace('variant="ghost" size="icon-sm" className="bg-muted"', 'variant="ghost" size="icon-sm" className="bg-muted" aria-label="关闭偏好设置" onClick={() => setVisible(false)}')
    replace('id="public-statistics" defaultChecked', 'id="public-statistics" checked={statistics} onCheckedChange={setStatistics}')
    replace('id="email-notifications" defaultChecked', 'id="email-notifications" checked={email} onCheckedChange={setEmail}')
    replace('<Button variant="outline">重置</Button>', '<Button variant="outline" onClick={() => { setStatistics(true); setEmail(true); setCurrency("usd") }}>重置</Button>')
    replace('<Button className="ml-auto">保存偏好</Button>', '<Button className="ml-auto" onClick={() => previewNotice("偏好已保存", "当前预览已应用你的选择，不写入真实账户。")}>保存偏好</Button>')
  }
  // Added demo actions use each implementation's public state contract.
  if (implementation === "base") source = source.replaceAll('<Select value={currency} onValueChange={setCurrency}>', '<Select items={CURRENCIES} value={currency} onValueChange={(value) => { if (value) setCurrency(value) }}>')
  if (implementation === "aria" && file.startsWith("blocks/")) {
    if (file.endsWith('/recent-transactions.tsx')) source = source.replace('<Table>', '<Table aria-label="最近交易">')
    if (file.endsWith('/invoice.tsx')) source = source.replace('<Table>', '<Table aria-label="发票明细">')
    source = source.replaceAll('<Select value={currency} onValueChange={setCurrency}>', '<Select value={currency} onChange={(value) => { if (value != null) setCurrency(String(value)) }}>')
      .replaceAll('checked={statistics} onCheckedChange={setStatistics}', 'isSelected={statistics} onChange={setStatistics}')
      .replaceAll('checked={email} onCheckedChange={setEmail}', 'isSelected={email} onChange={setEmail}')
      .replaceAll('onSelect={() => previewNotice(', 'onAction={() => previewNotice(')
    // Only the locally added investment action uses this DOM disabled prop.
    if (file.endsWith('/savings-targets.tsx')) source = source.replaceAll('disabled={!valid}', 'isDisabled={!valid}').replaceAll('disabled={!name.trim()}', 'isDisabled={!name.trim()}')
  }
  if (implementation !== "radix") source = source.replaceAll('from "../../../notice"', `from "${shared}notice"`)
  if (file.endsWith('/savings-targets.tsx')) source = source.replace('from "../../../ui/dialog"', `from "${shared}demo-dialog-${implementation}"`)
  if (file.endsWith('/invite-team.tsx')) {
    // Labels are translated; stable option IDs must remain language-neutral.
    replace('role: "编辑者"', 'role: "editor"')
    replace('role: "查看者"', 'role: "viewer"')
    replace('defaultValue={invite.role.toLowerCase()}', 'defaultValue={invite.role}')
  }
  return enhanceStaticForms(file, enhanceAccountInvoice(file, enhanceCreateWorkflows(file, enhanceCreateForms(file, source, implementation), implementation), implementation), implementation)
}
