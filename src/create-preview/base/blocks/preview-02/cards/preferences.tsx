// shadcn/ui MIT; pinned snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d. Adapted imports, Chinese copy, Tabler-only icons.
import * as React from "react"
import { previewNotice } from "../../../../notice"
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
  FieldSeparator,
} from "../../../ui/field"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../ui/select"
import { Switch } from "../../../ui/switch"
import { IconPlaceholder } from "../../../../icon-placeholder"

const CURRENCIES = [
  { label: "USD — 美元", value: "usd" },
  { label: "EUR — 欧元", value: "eur" },
  { label: "GBP — 英镑", value: "gbp" },
  { label: "JPY — 日元", value: "jpy" },
]

export function Preferences() {
  const [statistics, setStatistics] = React.useState(true)
  const [email, setEmail] = React.useState(true)
  const [currency, setCurrency] = React.useState("usd")
  const [visible, setVisible] = React.useState(true)
  if (!visible) return null
  return (
    <Card>
      <CardHeader>
        <CardTitle>偏好设置</CardTitle>
        <CardDescription>
          管理账户设置与通知。
        </CardDescription>
        <CardAction>
          <Button variant="ghost" size="icon-sm" className="bg-muted" aria-label="关闭偏好设置" onClick={() => setVisible(false)}>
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
            <FieldLabel htmlFor="default-currency">默认货币</FieldLabel>
            <Select items={CURRENCIES} value={currency} onValueChange={(value) => { if (value) setCurrency(value) }}>
              <SelectTrigger id="default-currency" className="w-full">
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
          <FieldSeparator className="-my-4 style-sera:hidden" />
          <Field orientation="horizontal">
            <FieldContent>
              <FieldLabel htmlFor="public-statistics">
                公开统计
              </FieldLabel>
              <FieldDescription>
                允许他人查看播放总量与收听活动
              </FieldDescription>
            </FieldContent>
            <Switch id="public-statistics" checked={statistics} onCheckedChange={setStatistics} />
          </Field>
          <FieldSeparator className="-my-4 style-sera:hidden" />
          <Field orientation="horizontal">
            <FieldContent>
              <FieldLabel htmlFor="email-notifications">
                邮件通知
              </FieldLabel>
              <FieldDescription>
                每月版税报告与发行动态
              </FieldDescription>
            </FieldContent>
            <Switch id="email-notifications" checked={email} onCheckedChange={setEmail} />
          </Field>
        </FieldGroup>
      </CardContent>
      <CardFooter>
        <Button variant="outline" onClick={() => { setStatistics(true); setEmail(true); setCurrency("usd") }}>重置</Button>
        <Button className="ml-auto" onClick={() => previewNotice("偏好已保存", "当前预览已应用你的选择，不写入真实账户。")}>保存偏好</Button>
      </CardFooter>
    </Card>
  )
}
