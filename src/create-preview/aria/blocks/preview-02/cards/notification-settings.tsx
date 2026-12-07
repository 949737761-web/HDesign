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
import { Checkbox } from "../../../ui/checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "../../../ui/field"

const NOTIFICATIONS = [
  {
    id: "transactions",
    label: "交易提醒",
    description: "存款、取款和转账动态。",
    defaultChecked: true,
  },
  {
    id: "security",
    label: "安全提醒",
    description: "登录尝试和账户变更。",
    defaultChecked: true,
  },
  {
    id: "goals",
    label: "目标里程碑",
    description: "进度达到 25%、50%、75% 和 100% 时通知。",
    defaultChecked: false,
  },
  {
    id: "market",
    label: "市场动态",
    description: "每日投资组合摘要和价格提醒。",
    defaultChecked: false,
  },
]

export function NotificationSettings() {
  const [checked, setChecked] = React.useState<Record<string, boolean>>(
    Object.fromEntries(NOTIFICATIONS.map((n) => [n.id, n.defaultChecked]))
  )

  const [saved, setSaved] = React.useState<string[] | null>(null)

  const allChecked = NOTIFICATIONS.every((n) => checked[n.id])
  const someChecked = NOTIFICATIONS.some((n) => checked[n.id]) && !allChecked

  const handleSelectAll = (value: boolean) => {
    setSaved(null)
    setChecked(Object.fromEntries(NOTIFICATIONS.map((n) => [n.id, value])))
  }

  const handleToggle = (id: string, value: boolean) => {
    setSaved(null)
    setChecked((prev) => ({ ...prev, [id]: value }))
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>通知</CardTitle>
        <CardDescription>
          选择你希望接收的通知类型。
        </CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field orientation="horizontal">
            <Checkbox
              id="notify-all"
              isSelected={allChecked}
              isIndeterminate={someChecked}
              onChange={(value) => handleSelectAll(!!value)}
            />
            <FieldContent>
              <FieldLabel htmlFor="notify-all">全选</FieldLabel>
            </FieldContent>
          </Field>
          {NOTIFICATIONS.map((n) => (
            <Field key={n.id} orientation="horizontal">
              <Checkbox
                id={`notify-${n.id}`}
                isSelected={checked[n.id]}
                onChange={(value) => handleToggle(n.id, !!value)}
              />
              <FieldContent>
                <FieldLabel htmlFor={`notify-${n.id}`}>{n.label}</FieldLabel>
                <FieldDescription>{n.description}</FieldDescription>
              </FieldContent>
            </Field>
          ))}
        </FieldGroup>
      {saved && <p role="status" className="mt-3 text-sm text-muted-foreground break-words">已保存到当前演示：{saved.length ? saved.join("、") : "关闭全部通知"}。刷新页面后恢复默认。</p>}</CardContent>
      <CardFooter>
        <Button type="button" className="w-full" onPress={() => setSaved(NOTIFICATIONS.filter((item) => checked[item.id]).map((item) => item.label))}>保存偏好</Button>
      </CardFooter>
    </Card>
  )
}
