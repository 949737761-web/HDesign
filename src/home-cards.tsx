import { useState } from "react"
import { IconArrowRight, IconCreditCard, IconFileText, IconLock, IconTransfer, IconX } from "@tabler/icons-react"
import { Button } from "./components/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./components/dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./components/dropdown-menu"
import { Input } from "./components/input"

const savings = [
  { label: "应急储备", value: 4200, target: 6000 },
  { label: "设备更新", value: 6300, target: 10000 },
]

export function SavingsTargets() {
  return (
    <section className="hd-landing-card hd-landing-extra" aria-label="储蓄目标">
      <strong>储蓄目标</strong>
      <p>追踪每个目标的完成进度。</p>
      <div className="hd-landing-extra-list">
        {savings.map(({ label, value, target }) => (
          <div className="hd-landing-extra-item" key={label}>
            <small>{label}</small>
            <strong>${value.toLocaleString("zh-CN")} <small>/ ${target.toLocaleString("zh-CN")}</small></strong>
            <progress aria-label={label} value={value} max={target} />
          </div>
        ))}
      </div>
    </section>
  )
}

const holdings = [
  { label: "Vanguard", shares: "120 份", amount: "$224.80", bars: [45, 57, 63, 86] },
  { label: "S&P 500 VOO", shares: "86 份", amount: "$149.50", bars: [48, 60, 74, 80] },
  { label: "Apple AAPL", shares: "50 股", amount: "$46.80", bars: [42, 52, 64, 77] },
  { label: "Realty Income", shares: "35 股", amount: "$38.25", bars: [57, 68, 62, 80] },
]

export function DividendIncome() {
  const [dismissed, setDismissed] = useState(false)
  if (dismissed) return null
  return (
    <section className="hd-landing-card hd-landing-extra" aria-label="第二季度股息收入">
      <strong>第二季度股息收入</strong>
      <p>按持仓查看本季度收入。</p>
      <Button className="hd-landing-card-dismiss" size="icon" variant="ghost" aria-label="关闭股息收入卡片" onClick={() => setDismissed(true)}>
        <IconX size={16} />
      </Button>
      <ul className="hd-landing-extra-list">
        {holdings.map(holding => (
          <li key={holding.label} className="hd-landing-extra-item hd-landing-extra-row">
            <span><strong>{holding.label}</strong><small>{holding.shares}</small></span>
            <span className="hd-landing-spark" aria-hidden>
              {holding.bars.map((height, index) => <i key={index} style={{ height: height + "%" }} />)}
            </span>
            <b>{holding.amount}</b>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function AccountAccess({ navigate }: { navigate: (path: string) => void }) {
  const [saved, setSaved] = useState(false)
  return (
    <section className="hd-landing-card hd-landing-extra" aria-label="账户访问">
      <strong>账户访问</strong>
      <p>体验账户安全表单的交互。</p>
      <form className="hd-landing-extra-form" autoComplete="off" onChange={() => setSaved(false)} onSubmit={event => {
        event.preventDefault()
        event.currentTarget.reset()
        setSaved(true)
      }}>
        <label htmlFor="hd-home-account-email">电子邮箱</label>
        <Input id="hd-home-account-email" type="email" placeholder="demo@example.com" required />
        <div className="hd-landing-extra-row">
          <label htmlFor="hd-home-account-password">当前密码</label>
          <Button type="button" size="sm" variant="link" onClick={() => navigate("/blocks/login")}>查看登录示例</Button>
        </div>
        <Input id="hd-home-account-password" type="password" autoComplete="off" placeholder="填写演示密码" minLength={8} required />
        <Button type="submit" size="sm"><IconLock size={16} />更新安全设置</Button>
        {saved && <small role="status">表单校验通过，演示输入已清空。</small>}
      </form>
      <Dialog>
        <DialogTrigger asChild>
          <button type="button" className="hd-landing-extra-item hd-landing-extra-row hd-landing-item-button">
            <span><strong>账户归档</strong><small>查看归档前的确认提示</small></span>
            <IconArrowRight size={16} aria-hidden />
          </button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader><DialogTitle>归档账户</DialogTitle><DialogDescription>这是归档账户的确认提示示例。</DialogDescription></DialogHeader>
        </DialogContent>
      </Dialog>
    </section>
  )
}

const paymentItems = [
  { title: "更改转账限额", description: "查看单次及每日额度。", Icon: IconTransfer },
  { title: "计划转账", description: "查看已安排的转账计划。", Icon: IconFileText },
  { title: "定期卡片付款", description: "查看周期付款明细。", Icon: IconCreditCard },
]

export function Payments() {
  const [active, setActive] = useState("付款")
  return (
    <section className="hd-landing-card hd-landing-extra" aria-label="付款">
      <nav className="hd-landing-payment-nav" aria-label="账户示例导航">
        <span>账户</span><span aria-hidden>/</span>
        <DropdownMenu>
          <DropdownMenuTrigger asChild><Button size="sm" variant="ghost" aria-label="账户选项">…</Button></DropdownMenuTrigger>
          <DropdownMenuContent>
            {["资料", "账单", "文档", "付款"].map(section => (
              <DropdownMenuItem key={section} onSelect={() => setActive(section)}>{section}</DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <span aria-hidden>/</span><strong aria-live="polite">{active}</strong>
      </nav>
      <div className="hd-landing-extra-list">
        {paymentItems.map(({ title, description, Icon }) => (
          <Dialog key={title}>
            <DialogTrigger asChild>
              <button type="button" className="hd-landing-extra-item hd-landing-extra-row hd-landing-item-button">
                <Icon size={18} aria-hidden />
                <span><strong>{title}</strong><small>{description}</small></span>
                <IconArrowRight size={16} aria-hidden />
              </button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>{title}</DialogTitle><DialogDescription>{description} 当前为本地演示。</DialogDescription></DialogHeader>
            </DialogContent>
          </Dialog>
        ))}
      </div>
    </section>
  )
}

const usage = [1.2, 2.8, 3.1, 2.4, 3.4, 2.9, 3.8, 3.2]
export function PowerUsage() {
  return (
    <section className="hd-landing-card hd-landing-extra" aria-label="用电量">
      <strong>用电量</strong>
      <p>全屋用电</p>
      <div className="hd-landing-power-bars" role="img" aria-label={usage.map((value, index) => (6 + index * 2) + " 时 " + value + " 千瓦").join("，")}>
        {usage.map((value, index) => <span key={index}><i style={{ height: (value / 3.8 * 100) + "%" }} /><small>{6 + index * 2} 时</small></span>)}
      </div>
      <dl className="hd-landing-power-summary">
        <div><dt>当前消耗</dt><dd>3.4 kW</dd></div>
        <div><dt>太阳能发电</dt><dd>+1.2 kW</dd></div>
      </dl>
    </section>
  )
}
