// shadcn/ui MIT; pinned snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d. Adapted imports, Chinese copy, Tabler-only icons.
"use client"

import * as React from "react"
import { validatePayout, normalizeBankAccount, type PayoutDraft } from "../../../../workflow-state"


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
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "../../../ui/field"
import { Input } from "../../../ui/input"
import {
  RadioGroup,
  RadioGroupItem,
} from "../../../ui/radio-group"
import { IconPlaceholder } from "../../../../icon-placeholder"

export function ReceivingMethod() {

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
  if (!visible) return null
  return (
    <Card>
      <CardHeader>
        <CardDescription>收款偏好</CardDescription>
        <CardTitle>收款方式</CardTitle>
        <CardAction>
          <Button type="button" variant="ghost" size="icon-sm" className="bg-muted" aria-label="关闭收款方式" onClick={() => setVisible(false)}>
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
      <CardContent><form id="payout-form" noValidate onSubmit={handleSubmit}>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="account-holder">
              账户持有人
            </FieldLabel>
            <Input
              id="account-holder"
              value={draft.holder} maxLength={80} onChange={(event) => update({ holder: event.target.value })} aria-invalid={error?.field === "account-holder"} aria-describedby={error?.field === "account-holder" ? "payout-error" : undefined}
            />
          </Field>
          <FieldSet>
            <FieldLegend variant="label">收款方式</FieldLegend>
            <RadioGroup
              aria-label="选择收款方式" value={draft.method} onValueChange={(value) => { if (value === "bank" || value === "paypal") update({ method: value }) }}
              className="grid grid-cols-1 items-start gap-3 md:grid-cols-2 style-sera:grid-cols-1"
            >
              <FieldLabel htmlFor="method-bank">
                <Field orientation="horizontal" className="pb-2.5">
                  <RadioGroupItem value="bank" id="method-bank" />
                  <FieldContent>
                    <FieldTitle>银行转账</FieldTitle>
                    <FieldDescription>SWIFT / IBAN</FieldDescription>
                  </FieldContent>
                </Field>
              </FieldLabel>
              <FieldLabel htmlFor="method-paypal">
                <Field orientation="horizontal" className="pb-2.5">
                  <RadioGroupItem value="paypal" id="method-paypal" />
                  <FieldContent>
                    <FieldTitle>PayPal</FieldTitle>
                    <FieldDescription className="line-clamp-1">
                      即时支付
                    </FieldDescription>
                  </FieldContent>
                </Field>
              </FieldLabel>
            </RadioGroup>
          </FieldSet>
          <Field>
            <FieldLabel htmlFor="iban">{draft.method === "bank" ? "IBAN / 账户号码" : "PayPal 邮箱"}</FieldLabel>
            <Input id="iban" type={draft.method === "paypal" ? "email" : "text"} placeholder={draft.method === "bank" ? "DE89 3704 0044 ...." : "name@example.com"} value={draft.method === "bank" ? draft.bank : draft.paypal} maxLength={draft.method === "bank" ? 60 : 254} onChange={(event) => update(draft.method === "bank" ? { bank: event.target.value } : { paypal: event.target.value })} aria-invalid={error?.field === "iban"} aria-describedby={error?.field === "iban" ? "payout-error" : undefined} />
          </Field>
        </FieldGroup>
      {error && <p id="payout-error" role="alert" className="mt-3 text-sm text-destructive break-words">{error.message}</p>}
        {notice && <p role="status" className="mt-3 text-sm text-muted-foreground break-words">{notice}</p>}
        {saved && <dl aria-label="已保存的演示收款设置" className="mt-3 grid min-w-0 gap-2 rounded-md border p-3 text-sm"><div className="grid grid-cols-[auto_minmax(0,1fr)] gap-3"><dt>持有人</dt><dd className="text-right break-words">{saved.holder}</dd></div><div className="flex justify-between gap-3"><dt>方式</dt><dd>{saved.method === "bank" ? "银行转账" : "PayPal"}</dd></div><div className="grid grid-cols-[auto_minmax(0,1fr)] gap-3"><dt>账户</dt><dd className="text-right break-words">{saved.method === "bank" ? "•••• " + saved.bank.slice(-4) : saved.paypal.replace(/^(.{1,2})[^@]*@/, "$1•••@")}</dd></div></dl>}
        </form></CardContent>
      <CardFooter className="flex-col gap-2">
        <Button type="submit" form="payout-form" className="w-full">
          保存收款设置
        </Button>{dirty && <Button type="button" variant="outline" className="w-full" onClick={() => { if (saved) setDraft(saved); setError(null); setNotice("已恢复最近保存的演示收款设置。") }}>恢复已保存设置</Button>}
      </CardFooter>
    </Card>
  )
}
