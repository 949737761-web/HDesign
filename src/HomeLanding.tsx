import * as React from "react"
import { Button } from "./components/button"
import { CheckboxField } from "./components/checkbox"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "./components/alert-dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./components/dropdown-menu"
import { Input, Textarea } from "./components/input"
import { Switch } from "./components/switch"
import { Radio, RadioGroup } from "./components/radio"
import { HDesignIcon } from "./icons"
import { AccountAccess, DividendIncome, Payments, PowerUsage, SavingsTargets } from "./home-cards"
import "./styles/home-landing.css"

type Props = { navigate: (path: string) => void }

const initialMessages = ["试着输入问题，体验本地聊天界面示例。"]
const currentMonth = () => {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`
}

export function HomeLanding({ navigate }: Props) {
  const [enabled, setEnabled] = React.useState(true)
  const [checked, setChecked] = React.useState(true)
  const [goalName, setGoalName] = React.useState("")
  const [goalAmount, setGoalAmount] = React.useState("15000")
  const [goalDate, setGoalDate] = React.useState(currentMonth)
  const [goalCreated, setGoalCreated] = React.useState(false)
  const [currency, setCurrency] = React.useState("USD")
  const [amount, setAmount] = React.useState(2500)
  const [note, setNote] = React.useState("")
  const [saved, setSaved] = React.useState(false)
  const [chatInput, setChatInput] = React.useState("")
  const [messages, setMessages] = React.useState(initialMessages)
  const [activeMenu, setActiveMenu] = React.useState("分析")
  const [releaseAdded, setReleaseAdded] = React.useState(false)

  function submitMessage(event: React.FormEvent) {
    event.preventDefault()
    if (!chatInput.trim()) return
    setMessages((current) => [...current, chatInput.trim()])
    setChatInput("")
  }

  return <main className="hd-landing">
    <div className="hd-landing-hero">
      <button className="hd-landing-announcement" onClick={() => navigate("/docs/changelog")}>更新：Trace、Code Block 与 AI Elements <HDesignIcon name="arrow-right" size={14} /></button>
      <h1>为你的设计系统提供基础</h1>
      <p>可组合、可访问且默认值经过审慎设计的组件。使用可自定义、可扩展的源码，构建属于你的组件库。</p>
      <div className="hd-landing-hero-actions"><Button size="sm" onClick={() => navigate("/docs/installation")}>开始使用</Button><Button size="sm" variant="secondary" onClick={() => navigate("/docs/components")}>浏览组件</Button></div>
    </div>
    <section className="hd-landing-mobile-showcase" aria-label="响应式组件展示"><img className="hd-landing-mobile-light" src="/assets/shadcn-home-light.png" alt="shadcn/ui 上游组件组合预览：表单、图表、卡片与菜单" width={2560} height={2764} /><img className="hd-landing-mobile-dark" src="/assets/shadcn-home-dark.png" alt="shadcn/ui 上游组件组合深色预览" width={2560} height={2764} /></section>
    <div className="hd-landing-showcase" aria-label="交互组件展示">
      <div className="hd-landing-column">
        <section className="hd-landing-card hd-landing-controls">
          <div className="hd-landing-button-row"><Button size="sm" onClick={() => navigate("/docs/components/base/button")}>按钮 <HDesignIcon name="arrow-right" size={14} /></Button><Button size="sm" variant="secondary" onClick={() => navigate("/docs/components/base/button")}>次要</Button><Button size="sm" variant="outline" onClick={() => navigate("/docs/components/base/button")}>描边</Button></div>
          <Input size="sm" aria-label="名称" placeholder="名称" trailingIcon="search" />
          <Textarea aria-label="消息" placeholder="消息" rows={2} />
          <div className="hd-landing-selection"><span className="hd-landing-badge">徽标</span><span className="hd-landing-badge is-muted">次要</span><RadioGroup defaultValue="apple" aria-label="水果偏好"><Radio value="apple" aria-label="苹果" /><Radio value="banana" aria-label="香蕉" /></RadioGroup><CheckboxField id="hd-landing-email" label="" aria-label="邮件提醒" checked={checked} onCheckedChange={(value) => setChecked(value === true)} /><Switch aria-label="紧凑通知" checked={enabled} onCheckedChange={setEnabled} /></div>
          <div className="hd-landing-button-row hd-landing-control-bottom">
            <AlertDialog>
              <AlertDialogTrigger asChild><Button size="sm" variant="outline">警告对话框</Button></AlertDialogTrigger>
              <AlertDialogContent size="sm" role="alertdialog" onInteractOutside={event => event.preventDefault()}>
                <AlertDialogHeader><AlertDialogTitle>允许连接配件？</AlertDialogTitle><AlertDialogDescription>确认后将结束本次连接演示。</AlertDialogDescription></AlertDialogHeader>
                <AlertDialogFooter><AlertDialogCancel>取消</AlertDialogCancel><AlertDialogAction variant="primary">允许</AlertDialogAction></AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
            <div className="hd-landing-button-group">
              <Button size="sm" variant="outline" onClick={() => navigate("/docs/components/base/button-group")}>按钮组</Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild><Button size="icon" variant="outline" aria-label="打开快捷操作"><HDesignIcon name="chevron-up" size={14} /></Button></DropdownMenuTrigger>
                <DropdownMenuContent side="top" align="end">
                  <DropdownMenuItem onSelect={() => navigate("/docs/components/base/dropdown-menu")}>查看下拉菜单</DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => navigate("/docs/components/base/button-group")}>查看按钮组</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </section>
        <section className="hd-landing-menu-grid">{[{ title: "规划", items: ["文档", "预算", "报告", "目标", "日历"] }, { title: "支持", items: ["帮助中心", "组件文档", "联系我们", "状态", "社区"] }, { title: "概览", items: ["分析", "交易", "投资", "账户", "支出"] }, { title: "账户", items: ["资料", "账单", "通知", "安全", "外观"] }].map((group) => <div className="hd-landing-card hd-landing-mini-menu" key={group.title}><small>{group.title}</small>{group.items.map((item) => <button key={item} className={activeMenu === item ? "is-active" : ""} onClick={() => { setActiveMenu(item); if (item === "组件文档") navigate("/docs/components") }}><HDesignIcon name={item === "日历" ? "calendar" : item === "文档" || item === "组件文档" ? "file-copy" : item === "通知" ? "info-circle-filled" : "dashboard"} size={14} />{item}</button>)}</div>)}</section>
        <SavingsTargets />
      </div>
      <div className="hd-landing-column">
        <section className="hd-landing-card hd-landing-contribution"><strong>贡献记录</strong><p>近 6 个月的活动</p><div className="hd-landing-bars">{[62, 90, 74, 96, 54].map((height, index) => <i style={{ height: height + "%" }} key={index} />)}</div><div className="hd-landing-months"><span>12 月</span><span>1 月</span><span>2 月</span><span>3 月</span><span>4 月</span></div><div className="hd-landing-milestones"><div><small>即将到来</small><strong>2024 年 5 月</strong><span>已安排</span></div><div><small>储蓄计划</small><strong>加速</strong><span>定期</span></div></div><Button size="sm" onClick={() => navigate("/charts")}>查看完整报告</Button></section>
        <section className="hd-landing-card hd-landing-balance"><small>可领取余额</small><strong>$1,211.29</strong><span className="hd-landing-status">● 待设置</span><div><span>净版税</span><b>$1,248.75</b></div><div><span>处理费</span><b>-$37.46</b></div><hr /><div><span>可领取总额</span><b>$1,211.29 USD</b></div><p>此处为演示数据；真实金额应由业务系统提供。</p></section>
        <DividendIncome />
      </div>
      <div className="hd-landing-column">
        <section className="hd-landing-card hd-landing-goal"><strong>{goalCreated ? "已创建的目标" : "设置新的里程碑"}</strong><p>{goalCreated ? "目标已在当前页面更新。" : "定义财务目标并跟踪完成进度。"}</p>{goalCreated ? <output className="hd-landing-goal-summary" aria-live="polite"><b>{goalName.trim()}</b><span>{Number(goalAmount).toLocaleString()} · {goalDate}</span></output> : null}<form onSubmit={(event) => { event.preventDefault(); if (goalName.trim() && Number(goalAmount) > 0) setGoalCreated(true) }}><label htmlFor="hd-goal-name">目标名称</label><Input id="hd-goal-name" value={goalName} onChange={(event) => setGoalName(event.target.value)} placeholder="例如设备采购" required /><div className="hd-landing-goal-fields"><label>目标金额<Input type="number" min="1" value={goalAmount} onChange={(event) => setGoalAmount(event.target.value)} required /></label><label>目标日期<Input type="month" min={currentMonth()} value={goalDate} onChange={(event) => setGoalDate(event.target.value)} required /></label></div><Button size="sm" type="submit">{goalCreated ? "更新目标" : "创建目标"}</Button><Button size="sm" variant="outline" type="button" onClick={() => { setGoalName(""); setGoalAmount("15000"); setGoalDate(currentMonth()); setGoalCreated(false) }}>重置</Button></form></section>
        <section className="hd-landing-card hd-landing-payout"><strong>支付阈值</strong><p>设置触发支付前所需的最低余额。</p><label htmlFor="hd-payout-currency">首选货币</label><select id="hd-payout-currency" value={currency} onChange={(event) => { setCurrency(event.target.value); setSaved(false) }}><option value="USD">USD — 美元</option><option value="CNY">CNY — 人民币</option><option value="EUR">EUR — 欧元</option></select><div className="hd-landing-range-label"><label htmlFor="hd-payout-range">最低支付金额</label><strong>{currency === "CNY" ? "¥" : currency === "EUR" ? "€" : "$"}{amount.toLocaleString()}</strong></div><input id="hd-payout-range" type="range" min="50" max="10000" step="50" value={amount} onChange={(event) => { setAmount(Number(event.target.value)); setSaved(false) }} /><div className="hd-landing-range-ends"><span>50（最小）</span><span>10,000（最大）</span></div><label htmlFor="hd-payout-note">备注</label><Textarea id="hd-payout-note" value={note} onChange={(event) => { setNote(event.target.value); setSaved(false) }} placeholder="添加备注..." rows={3} /><Button size="sm" onClick={() => setSaved(true)}>{saved ? "已保存本地设置" : "保存阈值"}</Button></section>
        <AccountAccess navigate={navigate} />
      </div>
      <div className="hd-landing-column">
        <section className="hd-landing-card hd-landing-connect"><div className="hd-landing-connect-mark"><img src="/assets/demo-device-qr.svg" alt="连接设备二维码样式示例" width={160} height={160} /></div><strong>扫码连接你的移动设备</strong><p>示例二维码展示移动设备连接流程。</p></section>
        <section className="hd-landing-card hd-landing-chat"><div className="hd-landing-chat-title"><div><strong>新对话</strong><p>今天有什么可以帮你？</p></div><button aria-label="重置对话" onClick={() => { setMessages(initialMessages); setChatInput("") }}><HDesignIcon name="refresh" size={16} /></button></div><div className="hd-landing-chat-messages" aria-live="polite">{messages.map((message, index) => <p key={index} className={index ? "is-user" : ""}>{message}</p>)}</div><form onSubmit={submitMessage}><input value={chatInput} onChange={(event) => setChatInput(event.target.value)} placeholder="输入消息..." aria-label="聊天消息" /><Button size="sm" type="submit">发送</Button></form></section>
        <Payments />
      </div>
      <div className="hd-landing-column">
        <section className="hd-landing-card hd-landing-release"><div className="hd-landing-release-plus"><HDesignIcon name={releaseAdded ? "check" : "add"} size={22} /></div><strong>{releaseAdded ? "已创建演示区块" : "分发内容"}</strong><p>{releaseAdded ? "这张卡片只在当前页面保留状态。" : "添加一个新的发布区块，预览卡片的空状态与反馈。"}</p><Button size="sm" onClick={() => setReleaseAdded((value) => !value)}>{releaseAdded ? "重置示例" : "创建区块"}</Button></section>
        <section className="hd-landing-card hd-landing-analytics"><div><strong>分析</strong><Button size="sm" variant="outline" onClick={() => navigate("/charts")}>查看分析</Button></div><p>418.2K 访问量 <span>+10%</span></p><svg viewBox="0 0 300 86" preserveAspectRatio="none" aria-label="访问量演示趋势" role="img"><path d="M0 44 L54 27 L110 35 L156 70 L210 38 L300 36 L300 86 L0 86Z" fill="var(--hd-color-background-container)" stroke="var(--hd-color-border-hover)" /></svg></section>
        <section className="hd-landing-card hd-landing-notifications"><strong>通知</strong><p>选择是否接收电子邮件通知。</p><label>邮件通知 <Switch checked={enabled} onCheckedChange={setEnabled} /></label><label>安全提醒 <Switch checked={checked} onCheckedChange={setChecked} /></label></section>
        <PowerUsage />
      </div>
    </div>
  </main>
}
