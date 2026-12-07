// shadcn/ui MIT; pinned snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d. Adapted imports, Chinese copy, Tabler-only icons.
"use client"

import { previewNotice } from "../../../../notice"


import * as React from "react"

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
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../ui/select"
import { Slider } from "../../../ui/slider"
import { Textarea } from "../../../ui/textarea"
import { IconPlaceholder } from "../../../../icon-placeholder"

const CURRENCIES = [
  { label: "USD — 美元", value: "usd" },
  { label: "EUR — 欧元", value: "eur" },
  { label: "GBP — 英镑", value: "gbp" },
  { label: "JPY — 日元", value: "jpy" },
]

export function PayoutThreshold() {
  const [amount, setAmount] = React.useState([2500])
  const [currency, setCurrency] = React.useState("usd")
  const [visible, setVisible] = React.useState(true)
  const symbol = ({ usd: "$", eur: "€", gbp: "£", jpy: "¥" })[currency] ?? "$"
  if (!visible) return null

  return (
    <Card>
      <CardHeader>
        <CardTitle>支付阈值</CardTitle>
        <CardDescription>
          设置触发支付前所需的最低余额。
        </CardDescription>
        <CardAction>
          <Button variant="ghost" size="icon-sm" className="bg-muted" aria-label="关闭支付阈值" onClick={() => setVisible(false)}>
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
      <CardContent>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="preferred-currency">
              首选货币
            </FieldLabel>
            <Select items={CURRENCIES} value={currency} onValueChange={(value) => { if (value) setCurrency(value) }}>
              <SelectTrigger id="preferred-currency" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {CURRENCIES.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
          <Field>
            <div className="flex items-baseline justify-between">
              <FieldLabel htmlFor="min-payout">
                最低支付金额
              </FieldLabel>
              <span className="text-2xl font-semibold tabular-nums">
                {symbol}{amount[0].toFixed(2)}
              </span>
            </div>
            <Slider
              id="min-payout"
              value={amount}
              onValueChange={(value) =>
                setAmount(Array.isArray(value) ? [...value] : [value])
              }
              min={50}
              max={10000}
              step={50}
            />
            <div className="flex items-center justify-between">
              <FieldDescription>$50 (MIN)</FieldDescription>
              <FieldDescription>$10,000 (MAX)</FieldDescription>
            </div>
          </Field>
          <Field>
            <FieldLabel htmlFor="payout-notes">备注</FieldLabel>
            <Textarea
              id="payout-notes"
              placeholder="为此支付配置添加备注…"
              className="min-h-[100px]"
            />
          </Field>
        </FieldGroup>
      </CardContent>
      <CardFooter>
        <Button className="w-full" onClick={() => previewNotice("支付阈值已保存", `${symbol}${amount[0].toFixed(2)} · 仅更新当前演示，不发起真实支付。`)}>保存阈值</Button>
      </CardFooter>
    </Card>
  )
}
