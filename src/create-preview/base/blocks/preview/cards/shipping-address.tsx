// shadcn/ui MIT; pinned snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d. Adapted imports, Chinese copy, Tabler-only icons.
"use client"

import * as React from "react"
import { initialShippingDraft, normalizeShipping, validateShipping, shippingCountries, shippingRegions, type ShippingDraft, type FormIssue } from "../../../../static-form-state"


import { Button } from "../../../ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../../ui/card"
import { Checkbox } from "../../../ui/checkbox"
import { Field, FieldGroup, FieldLabel } from "../../../ui/field"
import { Input } from "../../../ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../ui/select"

export function ShippingAddress() {
  const [error, setError] = React.useState<FormIssue | null>(null)
  const invalid = (issue: FormIssue) => { setError(issue); document.getElementById(issue.field)?.focus() }
  const [draft, setDraft] = React.useState<ShippingDraft>(initialShippingDraft)
  const [saved, setSaved] = React.useState<ShippingDraft | null>(null)
  const [notice, setNotice] = React.useState("")
  const update = (patch: Partial<ShippingDraft>) => { setDraft(current => ({ ...current, ...patch })); setError(null); setNotice("") }
  const restore = () => { setDraft(saved ? { ...saved } : initialShippingDraft()); setError(null); setNotice(saved ? "已恢复当前演示中保存的地址。" : "已取消填写并恢复初始状态。") }
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); const result = validateShipping(draft)
    if (result) { setNotice(""); return invalid(result) }
    const clean = normalizeShipping(draft); setDraft(clean); setSaved({ ...clean }); setError(null); setNotice("地址已保存在当前演示，未同步到服务器。")
  }
  return (
    <Card>
      <CardHeader>
        <CardTitle>收货地址</CardTitle>
        <CardDescription>配送到哪里？</CardDescription>
      </CardHeader>
      <CardContent><form id="shipping-form" noValidate onSubmit={submit}>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="shipping-street">街道地址</FieldLabel>
            <Input id="shipping-street" value={draft.street} onChange={(event) => update({ street: event.target.value })} aria-invalid={error?.field === "shipping-street"} aria-describedby={error?.field === "shipping-street" ? "shipping-form-error" : undefined} placeholder="例如：123 Main Street" />
          </Field>
          <Field>
            <FieldLabel htmlFor="shipping-apt">门牌号</FieldLabel>
            <Input id="shipping-apt" value={draft.apt} onChange={(event) => update({ apt: event.target.value })} aria-invalid={error?.field === "shipping-apt"} aria-describedby={error?.field === "shipping-apt" ? "shipping-form-error" : undefined} placeholder="选填，例如：4B" />
          </Field>
          <FieldGroup className="grid grid-cols-2">
            <Field>
              <FieldLabel htmlFor="shipping-city">城市</FieldLabel>
              <Input id="shipping-city" value={draft.city} onChange={(event) => update({ city: event.target.value })} aria-invalid={error?.field === "shipping-city"} aria-describedby={error?.field === "shipping-city" ? "shipping-form-error" : undefined} placeholder="例如：San Francisco" />
            </Field>
            <Field>
              <FieldLabel htmlFor="shipping-state">省份</FieldLabel>
              <Select aria-label="省份或地区" items={Object.entries(shippingRegions[draft.country] ?? {}).map(([value, label]) => ({ value, label }))} value={draft.region} onValueChange={(value) => { const region = String(value ?? ""); if (Object.hasOwn(shippingRegions[draft.country] ?? {}, region) && region !== draft.region) update({ region }) }}>
                <SelectTrigger id="shipping-state" aria-invalid={error?.field === "shipping-state"} aria-describedby={error?.field === "shipping-state" ? "shipping-form-error" : undefined} className="w-full">
                  <SelectValue placeholder="选择省份或地区">{draft.region ? shippingRegions[draft.country]?.[draft.region] : "选择省份或地区"}</SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>{Object.entries(shippingRegions[draft.country] ?? {}).map(([value, label]) => <SelectItem key={value} value={value}>{label}</SelectItem>)}</SelectGroup>
                </SelectContent>
              </Select>
            </Field>
          </FieldGroup>
          <FieldGroup className="grid grid-cols-2">
            <Field>
              <FieldLabel htmlFor="shipping-zip">邮政编码</FieldLabel>
              <Input id="shipping-zip" value={draft.zip} onChange={(event) => update({ zip: event.target.value })} aria-invalid={error?.field === "shipping-zip"} aria-describedby={error?.field === "shipping-zip" ? "shipping-form-error" : undefined} placeholder="例如：94102" />
            </Field>
            <Field>
              <FieldLabel htmlFor="shipping-country">国家</FieldLabel>
              <Select value={draft.country} aria-label="国家" items={Object.entries(shippingCountries).map(([value, label]) => ({ value, label }))} onValueChange={(value) => { const country = String(value ?? ""); if (Object.hasOwn(shippingCountries, country) && country !== draft.country) update({ country, region: "", zip: "" }) }}>
                <SelectTrigger id="shipping-country" aria-invalid={error?.field === "shipping-country"} aria-describedby={error?.field === "shipping-country" ? "shipping-form-error" : undefined} className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>{Object.entries(shippingCountries).map(([value, label]) => <SelectItem key={value} value={value}>{label}</SelectItem>)}</SelectGroup>
                </SelectContent>
              </Select>
            </Field>
          </FieldGroup>
          <Field orientation="horizontal">
            <Checkbox id="shipping-save" aria-label="设为默认地址" checked={draft.isDefault} onCheckedChange={(value) => update({ isDefault: value === true })} />
            <FieldLabel htmlFor="shipping-save" className="font-normal">
              设为默认地址
            </FieldLabel>
          </Field>
        </FieldGroup>
      {error && <p id="shipping-form-error" role="alert" className="mt-3 text-sm text-destructive break-words">{error.message}</p>}</form>
        {notice && <p role="status" className="mt-3 text-sm text-muted-foreground break-words">{notice}</p>}
        {saved && <dl aria-label="当前演示中保存的地址" className="mt-3 grid min-w-0 gap-1 rounded-md border p-3 text-sm [overflow-wrap:anywhere]"><dt className="font-medium">{saved.isDefault ? "默认地址" : "收货地址"}</dt><dd>{saved.street}{saved.apt ? " · " + saved.apt : ""}</dd><dd>{saved.city} · {shippingRegions[saved.country]?.[saved.region]}</dd><dd>{saved.zip} · {shippingCountries[saved.country]}</dd></dl>}
      </CardContent>
      <CardFooter>
        <Button type="button" variant="outline" size="sm" onClick={restore}>
          取消
        </Button>
        <Button type="submit" form="shipping-form" size="sm" className="ml-auto">
          保存地址
        </Button>
      </CardFooter>
    </Card>
  )
}
