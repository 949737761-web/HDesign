// shadcn/ui MIT; pinned snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d. Adapted imports, Chinese copy, Tabler-only icons.
"use client"

import * as React from "react"


import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "../../../../demo-dialog-base"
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
import { Field, FieldGroup, FieldLabel } from "../../../ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "../../../ui/input-group"
import { Item, ItemContent } from "../../../ui/item"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../ui/select"
import { Separator } from "../../../ui/separator"
import { IconPlaceholder } from "../../../../icon-placeholder"

const FROM_ACCOUNTS = [
  { label: "主要账户 (··8402) — $12,450.00", value: "checking" },
  { label: "企业账户 (··7731) — $8,920.00", value: "business" },
]

const TO_ACCOUNTS = [
  { label: "储蓄账户 (··1192) — $42,100.00", value: "savings" },
  { label: "投资账户 (··3349) — $18,200.00", value: "investment" },
]

export function TransferFunds() {
  const [error, setError] = React.useState<{ field: string; message: string } | null>(null)
  const invalid = (field: string, message: string) => { setError({ field, message }); document.getElementById(field)?.focus() }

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
  const valid = /^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(amount.trim()) && Number(numeric) > 0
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
  if (!visible) return null
  return (
    <Card>
      <CardHeader>
        <CardTitle>转账</CardTitle>
        <CardDescription>
          在已关联的账户之间转账。
        </CardDescription>
        <CardAction>
          <Button type="button" variant="ghost" size="icon-sm" className="bg-muted" aria-label="关闭转账" onClick={() => setVisible(false)}>
            <IconPlaceholder
              lucide="XIcon"
              tabler="IconX"
              hugeicons="Cancel01Icon"
              phosphor="XIcon"
              remixicon="RiCloseLine"
            />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent><form id="transfer-form" noValidate onSubmit={handleSubmit}>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="transfer-amount">
              转账金额
            </FieldLabel>
            <InputGroup>
              <InputGroupAddon>
                <InputGroupText>$</InputGroupText>
              </InputGroupAddon>
              <InputGroupInput id="transfer-amount" inputMode="decimal" value={amount} onChange={(event) => { setAmount(event.target.value); setError(null) }} aria-invalid={error?.field === "transfer-amount"} aria-describedby={error?.field === "transfer-amount" ? "transfer-form-error" : undefined} />
            </InputGroup>
          </Field>
          <Field>
            <FieldLabel htmlFor="from-account">转出账户</FieldLabel>
            <Select items={FROM_ACCOUNTS.map((item) => ({ ...item, label: names[item.value] + " — " + money(balances[item.value]) }))} value={from} onValueChange={(value) => { if (value != null) { setFrom(String(value)); setError(null) } }}>
              <SelectTrigger id="from-account" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {FROM_ACCOUNTS.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
          <Field>
            <FieldLabel htmlFor="to-account">转入账户</FieldLabel>
            <Select items={TO_ACCOUNTS.map((item) => ({ ...item, label: names[item.value] + " — " + money(balances[item.value]) }))} value={to} onValueChange={(value) => { if (value != null) { setTo(String(value)); setError(null) } }}>
              <SelectTrigger id="to-account" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {TO_ACCOUNTS.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
          <Item variant="muted" className="flex-col items-stretch">
            <ItemContent className="gap-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  预计到账
                </span>
                <span className="text-sm font-medium">今天，4 月 14 日</span>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  手续费
                </span>
                <span className="text-sm font-medium tabular-nums">$0.00</span>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">总金额</span>
                <span className="text-sm font-semibold tabular-nums">
                  {valid ? money(Number(numeric)) : "—"}
                </span>
              </div>
            </ItemContent>
          </Item>
        </FieldGroup>
      {error && <p id="transfer-form-error" role="alert" className="mt-3 text-sm text-destructive break-words">{error?.message}</p>}</form></CardContent>
      <CardFooter>
        <Button type="submit" form="transfer-form" className="w-full">确认转账</Button>
      </CardFooter>
      <Dialog open={!!review} onOpenChange={(open) => { if (!open) setReview(null) }}><DialogContent><DialogHeader><DialogTitle>{receipt ? "演示转账已完成" : "核对演示转账"}</DialogTitle><DialogDescription>仅更新当前画布的样例余额，不连接银行或执行真实转账。</DialogDescription></DialogHeader>{review && <dl className="grid min-w-0 gap-3 text-sm"><div className="flex justify-between gap-3"><dt>转出账户</dt><dd className="text-right">{names[review.from]}</dd></div><div className="flex justify-between gap-3"><dt>转入账户</dt><dd className="text-right">{names[review.to]}</dd></div><div className="flex justify-between gap-3"><dt>金额</dt><dd>{money(review.amount)}</dd></div>{receipt && <><div className="flex justify-between gap-3"><dt>转出余额</dt><dd>{money(balances[review.from])}</dd></div><div className="flex justify-between gap-3"><dt>转入余额</dt><dd>{money(balances[review.to])}</dd></div></>}</dl>}<DialogFooter><Button type="button" variant="outline" onClick={() => setReview(null)}>{receipt ? "关闭" : "取消"}</Button>{!receipt && <Button type="button" onClick={confirm}>确认演示转账</Button>}</DialogFooter></DialogContent></Dialog>
    </Card>
  )
}
