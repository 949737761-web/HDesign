// shadcn/ui MIT; pinned snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d. Adapted imports, Chinese copy, Tabler-only icons.
"use client"

import * as React from "react"


import { Button } from "../../../ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../../ui/card"
import { Field, FieldGroup, FieldLabel } from "../../../ui/field"
import { Input } from "../../../ui/input"

export function NewMilestone() {
  const [error, setError] = React.useState<{ field: string; message: string } | null>(null)
  const invalid = (field: string, message: string) => { setError({ field, message }); document.getElementById(field)?.focus() }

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
    if (!/^\d+(?:\.\d{1,2})?$/.test(amount) || !(Number(amount) > 0) || Number(amount) > 100000000) return invalid("target-amount", "请输入大于 0 且不超过 100,000,000 的金额，最多两位小数。")
    const today = new Date(); const localDate = today.getFullYear() + "-" + String(today.getMonth() + 1).padStart(2, "0") + "-" + String(today.getDate()).padStart(2, "0")
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < localDate) return invalid("target-date", "请选择今天或之后的目标日期。")
    setGoals((items) => [...items, { name: name.trim(), amount: Number(amount), date }])
    setNotice("目标已添加到当前演示。刷新页面后清除。")
    setName("")
  }
  return (
    <Card>
      <CardHeader>
        <CardTitle>设置新里程碑</CardTitle>
        <CardDescription>
          设定财务目标，规划储蓄进度。
        </CardDescription>
      </CardHeader>
      <CardContent><form id="milestone-form" noValidate onSubmit={handleSubmit}>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="goal-name">目标名称</FieldLabel>
            <Input
              id="goal-name"
              placeholder="例如：购车、首付" value={name} maxLength={60} onChange={(event) => { setName(event.target.value); setError(null); setNotice("") }} aria-invalid={error?.field === "goal-name"} aria-describedby={error?.field === "goal-name" ? "milestone-form-error" : undefined}
            />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field>
              <FieldLabel htmlFor="target-amount">目标金额</FieldLabel>
              <Input id="target-amount" inputMode="decimal" value={amount} onChange={(event) => { setAmount(event.target.value); setError(null); setNotice("") }} aria-invalid={error?.field === "target-amount"} aria-describedby={error?.field === "target-amount" ? "milestone-form-error" : undefined} />
            </Field>
            <Field>
              <FieldLabel htmlFor="target-date">目标日期</FieldLabel>
              <Input id="target-date" type="date" className="min-w-0" value={date} onChange={(event) => { setDate(event.target.value); setError(null); setNotice("") }} aria-invalid={error?.field === "target-date"} aria-describedby={error?.field === "target-date" ? "milestone-form-error" : undefined} />
            </Field>
          </div>
        </FieldGroup>
      {error && <p id="milestone-form-error" role="alert" className="mt-3 text-sm text-destructive break-words">{error?.message}</p>}{notice && <p role="status" className="mt-3 text-sm text-muted-foreground">{notice}</p>}{goals.length > 0 && <ul aria-label="已创建的目标" className="mt-3 grid gap-2">{goals.map((goal, index) => <li key={index} className="grid min-w-0 gap-1 rounded-md border p-3 text-sm"><span className="font-medium break-words">{goal.name}</span><span className="text-muted-foreground">{goal.amount.toLocaleString("zh-CN", { style: "currency", currency: "USD" })} · {goal.date}</span></li>)}</ul>}</form></CardContent>
      <CardFooter className="flex-col gap-2">
        <Button type="submit" form="milestone-form" className="w-full">创建目标</Button>
        <Button type="button" variant="outline" className="w-full" onPress={reset}>
          取消
        </Button>
      </CardFooter>
    </Card>
  )
}
