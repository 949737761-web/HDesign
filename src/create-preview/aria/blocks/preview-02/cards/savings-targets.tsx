// shadcn/ui MIT; pinned snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d. Adapted imports, Chinese copy, Tabler-only icons.
import * as React from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "../../../../demo-dialog-aria"
import { Input } from "../../../ui/input"
import { Button } from "../../../ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../../ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "../../../ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "../../../ui/input-group"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
} from "../../../ui/item"
import {
  NativeSelect,
  NativeSelectOption,
} from "../../../ui/native-select"
import { Progress } from "../../../ui/progress"

export function SavingsTargets() {
  const [open, setOpen] = React.useState(false)
  const [goals, setGoals] = React.useState<{ name: string; amount: number }[]>([])
  const [name, setName] = React.useState("")
  const [target, setTarget] = React.useState("")
  const [amount, setAmount] = React.useState("1000.00")
  const [order, setOrder] = React.useState("market")
  const [review, setReview] = React.useState(false)
  const [confirmed, setConfirmed] = React.useState(false)
  const valid = Number(amount) > 0 && Number(amount) <= 12450

  return (
    <div className="grid grid-cols-2 gap-(--gap)">
      <Card>
        <CardHeader>
          <CardTitle>储蓄目标</CardTitle>
          <CardDescription>2024 年的活跃里程碑</CardDescription>
          <CardAction>
            <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
              新目标
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <ItemGroup className="gap-3">
            <Item variant="muted" className="flex-col items-stretch">
              <ItemContent className="gap-3">
                <ItemDescription className="cn-font-heading text-xs font-medium tracking-wider text-muted-foreground uppercase">
                  退休
                </ItemDescription>
                <span className="text-3xl font-semibold tabular-nums">
                  $420,000
                </span>
                <Progress value={65} />
              </ItemContent>
              <ItemFooter>
                <span className="text-sm text-muted-foreground">
                  65% 已完成
                </span>
                <span className="text-sm font-medium tabular-nums">
                  $273,000
                </span>
              </ItemFooter>
            </Item>
            <Item variant="muted" className="flex-col items-stretch">
              <ItemContent className="gap-3">
                <ItemDescription className="cn-font-heading text-xs font-medium tracking-wider text-muted-foreground uppercase">
                  房产
                </ItemDescription>
                <span className="text-3xl font-semibold tabular-nums">
                  $85,000
                </span>
                <Progress value={32} />
              </ItemContent>
              <ItemFooter>
                <span className="text-sm text-muted-foreground">
                  32% 已完成
                </span>
                <span className="text-sm font-medium tabular-nums">
                  $27,200
                </span>
              </ItemFooter>
            </Item>
          {goals.map((goal, index) => <Item key={index} variant="muted" className="flex-col items-stretch"><ItemContent><ItemDescription>{goal.name}</ItemDescription><span className="text-3xl font-semibold">{goal.amount.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })}</span><Progress value={0} aria-label={goal.name} /><span className="text-sm text-muted-foreground">0% 已完成</span></ItemContent></Item>)}</ItemGroup>
        </CardContent>
        <CardFooter>
          <CardDescription className="text-center">
            你尚未完成本年度的目标。
          </CardDescription>
        </CardFooter>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>购买投资</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-1 flex-col gap-3">
          <FieldGroup className="flex-1">
            <Field>
              <FieldLabel htmlFor="invest-amount">投资金额</FieldLabel>
              <InputGroup>
                <InputGroupAddon>
                  <InputGroupText>$</InputGroupText>
                </InputGroupAddon>
                <InputGroupInput id="invest-amount" inputMode="decimal" value={amount} onChange={(event) => setAmount(event.target.value.replaceAll(",", ""))} aria-invalid={!valid} />
              </InputGroup>
            </Field>
            <Field>
              <FieldLabel htmlFor="invest-type">订单类型</FieldLabel>
              <NativeSelect id="invest-type" value={order} onChange={(event) => setOrder(event.target.value)}>
                <NativeSelectOption value="market">
                  市价单
                </NativeSelectOption>
                <NativeSelectOption value="limit">
                  限价单
                </NativeSelectOption>
                <NativeSelectOption value="stop">止损单</NativeSelectOption>
              </NativeSelect>
              <FieldDescription>
                {order === "market" ? "市价单按当前市场价格执行。" : order === "limit" ? "限价单在达到指定价格时执行。" : "止损单在达到触发价格后执行。"}
              </FieldDescription>
            </Field>
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  预估份额
                </span>
                <span className="text-sm font-semibold tabular-nums">{valid ? (Number(amount) / 512.82).toFixed(2) : "—"}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  购买力
                </span>
                <span className="text-sm font-semibold tabular-nums">
                  $12,450.00
                </span>
              </div>
            </div>
          </FieldGroup>
        </CardContent>
        <CardFooter className="flex-col gap-3">
          <Button className="w-full" isDisabled={!valid} onClick={() => { setConfirmed(false); setReview(true) }}>检查订单</Button>
          <CardDescription className="text-center">
            交易通常在市场开放时间的几分钟内执行。
          </CardDescription>
        </CardFooter>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}><DialogContent><DialogHeader><DialogTitle>新建储蓄目标</DialogTitle><DialogDescription>只添加到当前预览，不写入服务端。</DialogDescription></DialogHeader><form onSubmit={(event) => { event.preventDefault(); if (!name.trim() || !(Number(target) > 0)) return; setGoals((items) => [...items, { name: name.trim(), amount: Number(target) }]); setOpen(false); setName(""); setTarget("") }} className="grid gap-4"><label className="grid gap-2">目标名称<Input value={name} onChange={(event) => setName(event.target.value)} maxLength={40} required /></label><label className="grid gap-2">目标金额<Input type="number" min="1" step="1" value={target} onChange={(event) => setTarget(event.target.value)} required /></label><DialogFooter><Button type="button" variant="outline" onClick={() => setOpen(false)}>取消</Button><Button type="submit" isDisabled={!name.trim()}>添加目标</Button></DialogFooter></form></DialogContent></Dialog>
      <Dialog open={review} onOpenChange={setReview}><DialogContent><DialogHeader><DialogTitle>{confirmed ? "演示订单已确认" : "检查投资订单"}</DialogTitle><DialogDescription>{confirmed ? "仅更新本地演示，不执行真实交易。" : "核对金额与订单类型，此演示不会发起投资交易。"}</DialogDescription></DialogHeader><dl className="grid gap-3"><div className="flex justify-between"><dt>金额</dt><dd>{"$" + Number(amount).toFixed(2)}</dd></div><div className="flex justify-between"><dt>类型</dt><dd>{({ market: "市价单", limit: "限价单", stop: "止损单" })[order as "market" | "limit" | "stop"]}</dd></div></dl><DialogFooter><Button variant="outline" onClick={() => setReview(false)}>关闭</Button>{!confirmed && <Button onClick={() => setConfirmed(true)}>确认演示订单</Button>}</DialogFooter></DialogContent></Dialog>
    </div>
  )
}
