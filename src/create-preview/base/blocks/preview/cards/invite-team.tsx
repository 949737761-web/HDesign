// shadcn/ui MIT; pinned snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d. Adapted imports, Chinese copy, Tabler-only icons.
"use client"

import * as React from "react"
import { validateInvitations, invitationRoles, type InvitationDraft } from "../../../../workflow-state"


import { Button } from "../../../ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../../ui/card"
import { Field, FieldLabel } from "../../../ui/field"
import { Input } from "../../../ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "../../../ui/input-group"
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

export function InviteTeam() {

  const [invites, setInvites] = React.useState<InvitationDraft[]>([{ id: 1, email: "alex@example.com", role: "editor" }, { id: 2, email: "sam@example.com", role: "viewer" }])
  const nextId = React.useRef(3)
  const [error, setError] = React.useState<{ index: number; message: string } | null>(null)
  const [notice, setNotice] = React.useState("")
  const [records, setRecords] = React.useState<InvitationDraft[]>([])
  const [copyError, setCopyError] = React.useState("")
  const [copying, setCopying] = React.useState(false)
  const link = new URL("./create?demo=invite", window.location.href).href
  const update = (id: number, patch: Partial<InvitationDraft>) => { setInvites(items => items.map(item => item.id === id ? { ...item, ...patch } : item)); setError(null); setNotice(""); setCopyError("") }
  const add = () => {
    if (invites.length >= 6) return
    const id = nextId.current++
    setInvites(items => [...items, { id, email: "", role: "viewer" }]); setError(null); setNotice(""); setCopyError("")
    requestAnimationFrame(() => document.getElementById("invite-email-" + id)?.focus())
  }
  const remove = (id: number) => { setInvites(items => items.filter(item => item.id !== id)); setError(null); setNotice(""); setCopyError(""); requestAnimationFrame(() => document.getElementById("add-invite")?.focus()) }
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setNotice(""); setCopyError("")
    const invalid = validateInvitations(invites); setError(invalid)
    if (invalid) { document.getElementById("invite-email-" + invites[invalid.index]?.id)?.focus(); return }
    const normalized = invites.map(item => ({ ...item, email: item.email.trim().toLowerCase() }))
    setInvites(normalized); setRecords(normalized)
    setNotice("已生成 " + normalized.length + " 条本地邀请记录，未发送邮件，也未授予工作空间权限。")
  }
  const copy = async () => {
    setCopying(true); setCopyError(""); setNotice("")
    try { await navigator.clipboard.writeText(link); setNotice("演示链接已复制；此链接不授予工作空间权限。") }
    catch { setCopyError("无法访问剪贴板，请手动选中并复制演示链接。") }
    finally { setCopying(false) }
  }
  return (
    <Card>
      <CardHeader>
        <CardTitle>邀请团队</CardTitle>
        <CardDescription>向工作空间添加成员</CardDescription>
      </CardHeader>
      <CardContent><form id="invite-form" noValidate onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-3">
          {invites.map((invite, index) => (
            <div key={invite.id} className="flex items-center gap-2">
              <Input id={"invite-email-" + invite.id} type="email" aria-label={"成员邮箱 " + (index + 1)} value={invite.email} maxLength={254} aria-invalid={error?.index === index} aria-describedby={error?.index === index ? "invite-error" : undefined} onChange={(event) => update(invite.id, { email: event.target.value })} className="min-w-0 flex-1" />
              <Select
                items={[
                  { label: "管理员", value: "admin" },
                  { label: "编辑者", value: "editor" },
                  { label: "查看者", value: "viewer" },
                ]}
                value={invite.role} onValueChange={(value) => { if (value != null) update(invite.id, { role: String(value) }) }}
              >
                <SelectTrigger aria-label={"成员角色 " + (index + 1)} className="w-24 shrink-0">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent alignItemWithTrigger={false} align="end">
                  <SelectGroup>
                    <SelectItem value="admin">管理员</SelectItem>
                    <SelectItem value="editor">编辑者</SelectItem>
                    <SelectItem value="viewer">查看者</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>{invite.id > 2 && <Button type="button" variant="ghost" size="icon-sm" aria-label={"移除邀请 " + (index + 1)} onClick={() => remove(invite.id)}><IconPlaceholder tabler="IconX" /></Button>}
            </div>
          ))}
        </div>
        <Button id="add-invite" type="button" variant="outline" disabled={invites.length >= 6} onClick={add}>
          <IconPlaceholder
            lucide="PlusIcon"
            tabler="IconPlus"
            hugeicons="PlusSignIcon"
            phosphor="PlusIcon"
            remixicon="RiAddLine"
            data-icon="inline-start"
          />
          再添加一个
        </Button>
        <Separator />
        <Field>
          <FieldLabel htmlFor="invite-link">或复制演示链接（不授予权限）</FieldLabel>
          <InputGroup>
            <InputGroupInput
              id="invite-link"
              value={link}
              readOnly
            />
            <InputGroupAddon align="inline-end">
              <InputGroupButton type="button" size="icon-xs" aria-label="复制演示邀请链接" disabled={copying} onClick={copy}>
                <IconPlaceholder
                  lucide="CopyIcon"
                  tabler="IconCopy"
                  hugeicons="Copy01Icon"
                  phosphor="CopyIcon"
                  remixicon="RiFileCopyLine"
                />
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        </Field>
      {error && <p id="invite-error" role="alert" className="text-sm text-destructive break-words">{error.message}</p>}
        {copyError && <p role="alert" className="text-sm text-destructive">{copyError}</p>}
        {notice && <p role="status" className="text-sm text-muted-foreground break-words">{notice}</p>}
        {records.length > 0 && <ul aria-label="本地邀请记录" className="grid min-w-0 gap-2 text-sm">{records.map(item => <li key={item.id} className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-md border p-2"><span className="truncate" title={item.email}>{item.email}</span><span className="text-muted-foreground">{invitationRoles[item.role]}</span></li>)}</ul>}
        </form></CardContent>
      <CardFooter>
        <Button type="submit" form="invite-form" className="w-full">发送邀请</Button>
      </CardFooter>
    </Card>
  )
}
