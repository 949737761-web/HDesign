// shadcn/ui MIT; pinned snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d. Adapted imports, Chinese copy, Tabler-only icons.
"use client"

import { validateAccess, type AccessError } from "../../../account-invoice-state"
import * as React from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "../../../demo-dialog-radix"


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
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "../../../ui/item"
import { IconPlaceholder } from "../../../icon-placeholder"

export function AccountAccess() {
  const [email, setEmail] = React.useState("artist@example.com")
  const [password, setPassword] = React.useState("password123")
  const [error, setError] = React.useState<AccessError | null>(null)
  const [notice, setNotice] = React.useState("")
  const [savedEmail, setSavedEmail] = React.useState("")
  const [archived, setArchived] = React.useState(false)
  const [dialog, setDialog] = React.useState<"recovery" | "archive" | null>(null)
  const check = (withPassword: boolean) => {
    const invalid = validateAccess(email, withPassword ? password : undefined)
    setError(invalid); setNotice("")
    if (invalid) document.getElementById(invalid.field)?.focus()
    return !invalid
  }
  const closeDialog = () => {
    const target = dialog === "recovery" ? "account-recovery-demo" : "account-archive-demo"
    setDialog(null)
    window.setTimeout(() => document.getElementById(target)?.focus(), 0)
  }
  const save = (event: React.FormEvent) => {
    event.preventDefault()
    if (archived || !check(true)) return
    setSavedEmail(email.trim()); setEmail(email.trim()); setPassword("")
    setNotice("已保存本地安全设置演示；未修改真实登录信息，也未验证身份。")
  }
  return (
    <Card>
      <CardHeader>
        <CardTitle>账户访问</CardTitle>
        <CardDescription>
          更新登录信息或重新验证。
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form id="account-access-form" noValidate onSubmit={save}><FieldGroup>
          <Field>
            <FieldLabel htmlFor="email-address">邮箱地址</FieldLabel>
            <Input
              id="email-address"
              type="email"
              autoComplete="email" value={email} disabled={archived} onChange={(event) => { setEmail(event.target.value); setError(null); setNotice("") }} aria-invalid={error?.field === "email-address"} aria-describedby={error?.field === "email-address" ? "account-access-error" : undefined}
            />
          </Field>
          <Field>
            <div className="flex items-center justify-between">
              <FieldLabel htmlFor="current-password">
                当前密码
              </FieldLabel>
              <button
                type="button" id="account-recovery-demo" disabled={archived} onClick={() => { if (check(false)) setDialog("recovery") }}
                className="text-xs font-medium tracking-wider text-muted-foreground uppercase hover:text-foreground"
              >
                忘记密码？
              </button>
            </div>
            <Input
              id="current-password"
              type="password"
              autoComplete="current-password" value={password} disabled={archived} onChange={(event) => { setPassword(event.target.value); setError(null); setNotice("") }} aria-invalid={error?.field === "current-password"} aria-describedby={error?.field === "current-password" ? "account-access-error" : undefined}
            />
          </Field>
        </FieldGroup></form>
        {error && <p id="account-access-error" role="alert" className="mt-3 text-sm text-destructive break-words">{error.message}</p>}
        {notice && <p role="status" className="mt-3 text-sm text-muted-foreground break-words">{notice}</p>}
        {savedEmail && <p className="mt-2 text-sm break-all">本地保存邮箱：{savedEmail}</p>}
      </CardContent>
      <CardFooter className="flex-col gap-4">
        <Button type="submit" form="account-access-form" className="w-full" disabled={archived}>
          <IconPlaceholder
            lucide="LockKeyholeIcon"
            tabler="IconLock"
            hugeicons="SquareLock02Icon"
            phosphor="LockKeyIcon"
            remixicon="RiLockLine"
          />
          {archived ? "账户已归档（演示）" : "更新安全设置"}
        </Button>
        <Item variant="muted" id="account-archive-demo" role="button" tabIndex={0} aria-haspopup="dialog" className="cursor-pointer text-left" onClick={() => { if (archived) { setArchived(false); setNotice("已恢复本地账户演示，真实账户未受影响。"); setError(null) } else { setNotice(""); setDialog("archive") } }} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); event.currentTarget.click() } }}>
            <ItemMedia variant="icon">
              <IconPlaceholder
                lucide="AlertCircleIcon"
                tabler="IconAlertCircle"
                hugeicons="AlertCircleIcon"
                phosphor="WarningCircleIcon"
                remixicon="RiErrorWarningLine"
                className="text-destructive"
              />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{archived ? "恢复账户演示" : "危险操作"}</ItemTitle>
              <ItemDescription className="line-clamp-1">
                {archived ? "恢复本地卡片编辑状态" : "归档账户并移除目录"}
              </ItemDescription>
            </ItemContent>
            <IconPlaceholder
              lucide="ArrowRightIcon"
              tabler="IconArrowRight"
              hugeicons="ArrowRight01Icon"
              phosphor="ArrowRightIcon"
              remixicon="RiArrowRightLine"
              className="size-4"
            />
        </Item>
      </CardFooter>
      <Dialog open={dialog !== null} onOpenChange={(open) => { if (!open) closeDialog() }}>
        <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{dialog === "recovery" ? "重置密码演示" : "归档账户演示"}</DialogTitle>
            <DialogDescription>{dialog === "recovery" ? "仅创建本地重置请求记录，未连接邮件或身份服务。" : "归档后，当前卡片将暂停编辑。真实账户、目录和数据均不会被删除；可以恢复本地演示。"}</DialogDescription>
          </DialogHeader>
          <p className="text-sm break-all">{dialog === "recovery" ? email.trim() : savedEmail || email.trim()}</p>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={closeDialog}>取消</Button>
            <Button type="button" variant={dialog === "archive" ? "destructive" : "default"} onClick={() => {
              if (dialog === "recovery") setNotice("已创建本地密码重置请求：" + email.trim() + "；未发送邮件。")
              else { setArchived(true); setPassword(""); setError(null); setNotice("已归档当前卡片的本地演示；真实账户与数据未更改，可点击恢复。") }
              closeDialog()
            }}>{dialog === "recovery" ? "创建重置请求" : "确认本地归档"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  )
}
