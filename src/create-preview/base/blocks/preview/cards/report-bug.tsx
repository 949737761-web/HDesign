// shadcn/ui MIT; pinned snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d. Adapted imports, Chinese copy, Tabler-only icons.
"use client"

import { mergeLocalFiles, localFileKey, type LocalFileInfo } from "../../../../workflow-state"
import * as React from "react"
import { validateBug, bugSeverities, bugComponents, type BugDraft, type FormIssue } from "../../../../static-form-state"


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
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../ui/select"
import { Textarea } from "../../../ui/textarea"

export function ReportBug() {
  const [error, setError] = React.useState<FormIssue | null>(null)
  const invalid = (issue: FormIssue) => { setError(issue); document.getElementById(issue.field)?.focus() }
  const initial = (): BugDraft => ({ title: "", severity: "medium", component: "dashboard", steps: "" })
  const [draft, setDraft] = React.useState<BugDraft>(initial)
  const [submitted, setSubmitted] = React.useState<(BugDraft & { attachments: string[] }) | null>(null)
  const [files, setFiles] = React.useState<LocalFileInfo[]>([])
  const [fileErrors, setFileErrors] = React.useState<string[]>([])
  const fileRef = React.useRef<HTMLInputElement>(null)
  const update = (patch: Partial<BugDraft>) => { setDraft(current => ({ ...current, ...patch })); setError(null); setSubmitted(null) }
  const reset = () => { setDraft(initial()); setFiles([]); setFileErrors([]); setSubmitted(null); setError(null); document.getElementById("bug-title")?.focus() }
  const accept = (incoming: File[]) => { const result = mergeLocalFiles(files, incoming); setFiles(result.files); setFileErrors(result.errors); if (result.added) setSubmitted(null) }
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); if (submitted) return
    const result = validateBug(draft)
    if (result) return invalid(result)
    if (fileErrors.length) { document.getElementById("bug-file-errors")?.focus(); return }
    const clean = { ...draft, title: draft.title.trim(), steps: draft.steps.trim() }
    setError(null); setDraft(clean); setSubmitted({ ...clean, attachments: files.map(file => file.name) })
  }
  return (
    <Card>
      <CardHeader>
        <CardTitle>报告问题</CardTitle>
        <CardDescription>帮助我们更快定位问题。</CardDescription>
      </CardHeader>
      <CardContent><form id="bug-form" noValidate onSubmit={submit}>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="bug-title">标题</FieldLabel>
            <Input
              id="bug-title" value={draft.title} onChange={(event) => update({ title: event.target.value })} aria-invalid={error?.field === "bug-title"} aria-describedby={error?.field === "bug-title" ? "bug-form-error" : undefined}
              placeholder="简要描述遇到的问题"
            />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field>
              <FieldLabel htmlFor="bug-severity">严重程度</FieldLabel>
              <Select aria-label="严重程度" items={Object.entries(bugSeverities).map(([value, label]) => ({ value, label }))} value={draft.severity} onValueChange={(value) => update({ severity: String(value ?? "") })}>
                <SelectTrigger id="bug-severity" aria-invalid={error?.field === "bug-severity"} aria-describedby={error?.field === "bug-severity" ? "bug-form-error" : undefined} className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="critical">严重</SelectItem>
                    <SelectItem value="high">高</SelectItem>
                    <SelectItem value="medium">中</SelectItem>
                    <SelectItem value="low">低</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <FieldLabel htmlFor="bug-component">组件</FieldLabel>
              <Select aria-label="问题所属组件" items={Object.entries(bugComponents).map(([value, label]) => ({ value, label }))} value={draft.component} onValueChange={(value) => update({ component: String(value ?? "") })}>
                <SelectTrigger id="bug-component" aria-invalid={error?.field === "bug-component"} aria-describedby={error?.field === "bug-component" ? "bug-form-error" : undefined} className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="dashboard">仪表盘</SelectItem>
                    <SelectItem value="auth">身份认证</SelectItem>
                    <SelectItem value="api">API</SelectItem>
                    <SelectItem value="billing">账单</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
          </div>
          <Field>
            <FieldLabel htmlFor="bug-steps">复现步骤</FieldLabel>
            <Textarea
              id="bug-steps" value={draft.steps} onChange={(event) => update({ steps: event.target.value })} aria-invalid={error?.field === "bug-steps"} aria-describedby={error?.field === "bug-steps" ? "bug-form-error" : undefined}
              placeholder="1. 打开页面&#10;2. 点击控件&#10;3. 描述实际结果与预期结果……"
              className="min-h-24 max-h-48 resize-none overflow-y-auto"
            />
          </Field>
        </FieldGroup>
      {error && <p id="bug-form-error" role="alert" className="mt-3 text-sm text-destructive break-words">{error.message}</p>}</form>
        <input ref={fileRef} type="file" hidden multiple accept=".png,.jpg,.jpeg,.pdf" aria-label="选择问题附件" onChange={(event) => { const incoming = Array.from(event.currentTarget.files ?? []); event.currentTarget.value = ""; accept(incoming) }} />
        {fileErrors.length > 0 && <div id="bug-file-errors" role="alert" tabIndex={-1} className="mt-3 text-sm text-destructive break-words"><ul>{fileErrors.map((message, index) => <li key={index}>{message}</li>)}</ul><Button type="button" variant="outline" size="sm" className="mt-2" onClick={() => setFileErrors([])}>忽略未添加的文件</Button></div>}
        {files.length > 0 && <ul aria-label="问题附件" className="mt-3 grid max-h-48 min-w-0 gap-2 overflow-y-auto" tabIndex={0}>{files.map(file => <li key={localFileKey(file)} className="flex min-w-0 items-center gap-2 text-sm"><span className="min-w-0 flex-1 truncate" title={file.name}>{file.name}</span><Button type="button" variant="ghost" size="sm" aria-label={"移除问题附件 " + file.name} onClick={() => { setFiles(current => current.filter(item => localFileKey(item) !== localFileKey(file))); setSubmitted(null) }}>移除</Button></li>)}</ul>}
        {submitted && <div role="status" className="mt-3 grid min-w-0 gap-1 rounded-md border p-3 text-sm break-words"><p>问题已记录在当前演示，未创建真实工单或上传附件。</p><p className="font-medium [overflow-wrap:anywhere]">{submitted.title}</p><p>{bugSeverities[submitted.severity]} · {bugComponents[submitted.component]} · {submitted.attachments.length} 个本地附件</p><p tabIndex={0} className="max-h-40 overflow-y-auto whitespace-pre-wrap [overflow-wrap:anywhere]">{submitted.steps}</p><Button type="button" variant="outline" size="sm" className="w-fit" onClick={reset}>新建问题</Button></div>}
      </CardContent>
      <CardFooter>
        <Field
          orientation="horizontal"
          className="justify-end style-sera:justify-center"
        >
          <Button type="button" variant="outline" className="style-sera:flex-1" onClick={() => fileRef.current?.click()}>
            附加文件
          </Button>
          <Button type="submit" form="bug-form" className="style-sera:flex-1" disabled={!!submitted}>提交问题</Button>
        </Field>
      </CardFooter>
    </Card>
  )
}
