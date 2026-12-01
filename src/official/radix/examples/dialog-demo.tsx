// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
"use client"

import * as React from "react"
import { Button } from "../ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog"
import { Field, FieldGroup } from "../ui/field"
import { Input } from "../ui/input"
import { Label } from "../ui/label"

export function DialogDemo() {
  const [open, setOpen] = React.useState(false)
  const [profile, setProfile] = React.useState({ name: "Pedro Duarte", username: "@peduarte" })
  const [draft, setDraft] = React.useState(profile)
  const [saved, setSaved] = React.useState(false)
  const changeOpen = (next: boolean) => { if (next) setDraft(profile); setOpen(next) }
  const save = () => { if (!draft.name.trim() || !draft.username.trim()) return; setProfile(draft); setSaved(true); setOpen(false) }

  return (
    <Dialog open={open} onOpenChange={changeOpen}>
      <form className="flex flex-col items-center gap-3" onSubmit={(event) => { event.preventDefault(); save() }}>
        <DialogTrigger asChild>
          <Button variant="outline">打开对话框</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>编辑资料</DialogTitle>
            <DialogDescription>
              在这里编辑个人资料，完成后点击保存。
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="name-1">姓名</Label>
              <Input id="name-1" name="name" value={draft.name} onChange={(event) => setDraft((value) => ({ ...value, name: event.target.value }))} required />
            </Field>
            <Field>
              <Label htmlFor="username-1">用户名</Label>
              <Input id="username-1" name="username" value={draft.username} onChange={(event) => setDraft((value) => ({ ...value, username: event.target.value }))} required />
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">取消</Button>
            </DialogClose>
            <Button type="button" onClick={save} disabled={!draft.name.trim() || !draft.username.trim()}>保存更改</Button>
          </DialogFooter>
        </DialogContent>
        {saved && <p role="status" className="text-center text-sm text-muted-foreground">已保存 {profile.name} 的演示资料，仅用于当前示例。</p>}
      </form>
    </Dialog>
  )
}
