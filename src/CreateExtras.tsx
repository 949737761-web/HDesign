import * as React from "react"
import { IconCoffee, IconShoppingCart, IconWallet, IconCar, IconDeviceTv } from "@tabler/icons-react"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "./components/dialog"
import { Button } from "./components/button"
import { Input } from "./components/input"
import { HDesignIcon } from "./icons"

const money = (value: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value)

export function SavingsTargetsCard() {
  const [goals, setGoals] = React.useState([{ name: "退休", target: 420000, saved: 273000 }, { name: "房产", target: 85000, saved: 27200 }])
  const [open, setOpen] = React.useState(false)
  const [name, setName] = React.useState("")
  const [amount, setAmount] = React.useState("")
  return <article className="hd-create-sample-card hd-create-savings-card">
    <div className="hd-create-card-heading"><div><strong>储蓄目标</strong><span>2024 年的活跃里程碑</span></div>
      <Dialog open={open} onOpenChange={setOpen}><DialogTrigger asChild><button className="hd-create-small-outline">新目标</button></DialogTrigger><DialogContent><DialogHeader><DialogTitle>新建储蓄目标</DialogTitle><DialogDescription>向当前预览添加一个目标。数据仅保存在本次页面会话中。</DialogDescription></DialogHeader>
        <form onSubmit={(event) => { event.preventDefault(); setGoals((current) => [...current, { name: name.trim(), target: Number(amount), saved: 0 }]); setOpen(false); setName(""); setAmount("") }}>
          <label className="hd-create-dialog-field">目标名称<Input value={name} onChange={(event) => setName(event.target.value)} required maxLength={40} /></label>
          <label className="hd-create-dialog-field">目标金额<Input type="number" min="1" step="1" value={amount} onChange={(event) => setAmount(event.target.value)} required /></label>
          <DialogFooter><Button variant="outline" type="button" onClick={() => setOpen(false)}>取消</Button><Button type="submit" disabled={!name.trim()}>添加目标</Button></DialogFooter>
        </form></DialogContent></Dialog>
    </div>
    <div className="hd-create-goal-list">{goals.map((goal, index) => {
      const percent = Math.min(100, Math.round(goal.saved / goal.target * 100))
      return <div className="hd-create-saving-item" key={`${goal.name}-${index}`}><small>{goal.name}</small><strong>{money(goal.target)}</strong><div className="hd-create-goal-progress" role="progressbar" aria-label={goal.name} aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}><i style={{ width: `${percent}%` }} /></div><div className="hd-create-goal-meta"><span>{percent}% 已完成</span><b>{money(goal.saved)}</b></div></div>
    })}</div>
    <footer className="hd-create-card-footer">你尚未完成本年度的目标。</footer>
  </article>
}

export function InvestmentCard() {
  const [amount, setAmount] = React.useState("1000")
  const [order, setOrder] = React.useState("market")
  const [open, setOpen] = React.useState(false)
  const [submitted, setSubmitted] = React.useState(false)
  const numericAmount = Number(amount)
  const valid = Number.isFinite(numericAmount) && numericAmount > 0 && numericAmount <= 12500
  return <article className="hd-create-sample-card hd-create-investment-card"><strong>购买投资</strong>
    <form onSubmit={(event) => { event.preventDefault(); if (valid) { setSubmitted(false); setOpen(true) } }}>
      <label htmlFor="create-investment-amount">投资金额</label><div className="hd-create-money-input"><span>$</span><input id="create-investment-amount" type="number" min="0.01" max="12500" step="0.01" value={amount} onChange={(event) => setAmount(event.target.value)} required /></div>
      <label htmlFor="create-order-type">订单类型</label><select id="create-order-type" value={order} onChange={(event) => setOrder(event.target.value)}><option value="market">市价单</option><option value="limit">限价单</option></select>
      <p>{order === "market" ? "市价单按当前市场价格执行。" : "限价单在达到指定价格时执行。"}</p>
      <div className="hd-create-investment-info"><span>预估份额 <b>{valid ? (numericAmount / 125).toFixed(2) : "—"}</b></span><span>购买力 <b>$12,500.00</b></span></div>
      <footer className="hd-create-card-footer"><button className="hd-create-wide-action" type="submit" disabled={!valid}>检查订单</button><p>交易通常在市场开放时间的几分钟内执行。</p></footer>
    </form>
    <Dialog open={open} onOpenChange={setOpen}><DialogContent><DialogHeader><DialogTitle>{submitted ? "演示订单已确认" : "检查投资订单"}</DialogTitle><DialogDescription>{submitted ? "已更新当前预览状态。此示例不会执行真实交易。" : "核对当前预览的订单信息。确认仅更新本地演示状态。"}</DialogDescription></DialogHeader><dl className="hd-create-order-summary"><div><dt>金额</dt><dd>{money(numericAmount)}</dd></div><div><dt>类型</dt><dd>{order === "market" ? "市价单" : "限价单"}</dd></div><div><dt>预估份额</dt><dd>{(numericAmount / 125).toFixed(2)}</dd></div></dl><DialogFooter><Button variant="outline" onClick={() => setOpen(false)}>{submitted ? "关闭" : "取消"}</Button>{!submitted && <Button onClick={() => setSubmitted(true)}>确认演示订单</Button>}</DialogFooter></DialogContent></Dialog>
  </article>
}

const transactions = [
  { name: "Blue Bottle Coffee", category: "餐饮", date: "今天，上午 10:24", amount: "-$6.50", icon: IconCoffee },
  { name: "Whole Foods Market", category: "杂货", date: "昨天", amount: "-$142.30", icon: IconShoppingCart },
  { name: "Stripe Payout", category: "收入", date: "10 月 12 日", amount: "+$4,200.00", icon: IconWallet },
  { name: "Uber Technologies", category: "交通", date: "10 月 11 日", amount: "-$24.10", icon: IconCar },
  { name: "Netflix Subscription", category: "娱乐", date: "10 月 10 日", amount: "-$19.99", icon: IconDeviceTv },
]

export function RecentTransactionsCard() {
  const [expanded, setExpanded] = React.useState(false)
  const [selected, setSelected] = React.useState<(typeof transactions)[number] | null>(null)
  return <article className="hd-create-sample-card hd-create-transactions-card"><div className="hd-create-card-heading"><div><strong>最近交易</strong><span>你的最新账户活动。</span></div><button className="hd-create-small-outline" onClick={() => setExpanded((value) => !value)}>{expanded ? "收起" : "查看全部"}</button></div>
    <div className="hd-create-transaction-list">{(expanded ? [...transactions, { ...transactions[0], date: "10 月 9 日" }] : transactions).map((item, index) => <button key={index} onClick={() => setSelected(item)}><i><item.icon size={18} stroke={1.5} /></i><span><b>{item.name}</b><small>{item.category}</small></span><time>{item.date}</time><strong className={item.amount.startsWith("+") ? "is-income" : ""}>{item.amount}</strong></button>)}</div>
    <Dialog open={!!selected} onOpenChange={(value) => { if (!value) setSelected(null) }}><DialogContent><DialogHeader><DialogTitle>交易详情</DialogTitle><DialogDescription>当前卡片的演示交易记录。</DialogDescription></DialogHeader>{selected && <dl className="hd-create-order-summary"><div><dt>商户</dt><dd>{selected.name}</dd></div><div><dt>类别</dt><dd>{selected.category}</dd></div><div><dt>日期</dt><dd>{selected.date}</dd></div><div><dt>金额</dt><dd>{selected.amount}</dd></div></dl>}<DialogFooter><Button onClick={() => setSelected(null)}>完成</Button></DialogFooter></DialogContent></Dialog>
  </article>
}

export function PairDeviceCard() {
  return <article className="hd-create-sample-card hd-create-device-card"><div><img src="/assets/demo-device-qr.svg" width={160} height={160} alt="设备连接二维码图案示例" /></div><strong>连接设备</strong><p>扫描二维码以连接你的设备。</p><span>二维码样式预览</span></article>
}
