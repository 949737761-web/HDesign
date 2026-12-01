// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
"use client"

import * as React from "react"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Label } from "../ui/label"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet"

export default function SheetDemo() {
  const [open, setOpen] = React.useState(false)
  const [profile, setProfile] = React.useState({ name: "Pedro Duarte", username: "@peduarte" })
  const [draft, setDraft] = React.useState(profile)
  const [saved, setSaved] = React.useState(false)
  const changeOpen = (next: boolean) => { if (next) setDraft(profile); setOpen(next) }
  const save = () => { if (!draft.name.trim() || !draft.username.trim()) return; setProfile(draft); setSaved(true); setOpen(false) }

  return (
    <div className="flex flex-col items-center gap-3"><Sheet open={open} onOpenChange={changeOpen}>
      <SheetTrigger asChild>
        <Button variant="outline">打开</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>编辑资料</SheetTitle>
          <SheetDescription>
            在这里编辑个人资料，完成后点击保存。
          </SheetDescription>
        </SheetHeader>
        <div className="grid flex-1 auto-rows-min gap-6 px-4">
          <div className="grid gap-3">
            <Label htmlFor="sheet-demo-name">姓名</Label>
            <Input id="sheet-demo-name" value={draft.name} onChange={(event) => setDraft((value) => ({ ...value, name: event.target.value }))} required />
          </div>
          <div className="grid gap-3">
            <Label htmlFor="sheet-demo-username">用户名</Label>
            <Input id="sheet-demo-username" value={draft.username} onChange={(event) => setDraft((value) => ({ ...value, username: event.target.value }))} required />
          </div>
        </div>
        <SheetFooter>
          <Button type="button" onClick={save} disabled={!draft.name.trim() || !draft.username.trim()}>保存更改</Button>
          <SheetClose asChild>
            <Button variant="outline">关闭</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
      {saved && <p role="status" className="text-center text-sm text-muted-foreground">已保存 {profile.name} 的演示资料，仅用于当前示例。</p>}
    </Sheet></div>
  )
}
