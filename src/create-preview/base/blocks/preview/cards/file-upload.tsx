// shadcn/ui MIT; pinned snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d. Adapted imports, Chinese copy, Tabler-only icons.
"use client"

import * as React from "react"
import { mergeLocalFiles, localFileKey, type LocalFileInfo } from "../../../../workflow-state"


import { Button } from "../../../ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../../ui/card"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "../../../ui/empty"
import { IconPlaceholder } from "../../../../icon-placeholder"

export function FileUpload() {

  const inputRef = React.useRef<HTMLInputElement>(null)
  const [files, setFiles] = React.useState<LocalFileInfo[]>([])
  const [errors, setErrors] = React.useState<string[]>([])
  const [notice, setNotice] = React.useState("")
  const [dragging, setDragging] = React.useState(false)
  const accept = (incoming: File[]) => {
    const result = mergeLocalFiles(files, incoming)
    setFiles(result.files); setErrors(result.errors)
    setNotice(result.added ? "新增 " + result.added + " 个文件；共选择 " + result.files.length + " 个。仅保留本地元数据，尚未上传。" : "未添加新文件。")
  }
  const remove = (file: LocalFileInfo) => {
    const next = files.filter(item => localFileKey(item) !== localFileKey(file))
    setFiles(next); setErrors([]); setNotice("已移除文件；剩余 " + next.length + " 个。")
  }
  return (
    <Card>
      <CardHeader>
        <CardTitle>文件上传</CardTitle>
        <CardDescription>拖放文件或浏览</CardDescription>
      </CardHeader>
      <CardContent>
        <input ref={inputRef} type="file" hidden multiple accept=".png,.jpg,.jpeg,.pdf" aria-label="选择本地文件" onChange={(event) => { const selected = Array.from(event.currentTarget.files ?? []); event.currentTarget.value = ""; accept(selected) }} />
        <Empty className={dragging ? "border border-primary bg-primary/5" : "border"} onDragOver={(event) => { event.preventDefault(); event.dataTransfer.dropEffect = "copy"; setDragging(true) }} onDragLeave={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDragging(false) }} onDrop={(event) => { event.preventDefault(); setDragging(false); accept(Array.from(event.dataTransfer.files)) }}>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <IconPlaceholder
                lucide="UploadCloudIcon"
                tabler="IconCloudUpload"
                hugeicons="CloudUploadIcon"
                phosphor="CloudArrowUpIcon"
                remixicon="RiUploadCloudLine"
              />
            </EmptyMedia>
            <EmptyTitle>上传文件</EmptyTitle>
            <EmptyDescription>PNG、JPG、PDF，最大 10MB</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button type="button" onClick={() => inputRef.current?.click()}>浏览文件</Button>
          </EmptyContent>
        </Empty>
        {errors.length > 0 && <ul role="alert" aria-label="文件选择错误" tabIndex={0} className="mt-3 grid max-h-32 gap-1 overflow-y-auto text-sm text-destructive break-words">{errors.map((error, index) => <li key={index}>{error}</li>)}</ul>}
        {notice && <p role="status" className="mt-3 text-sm text-muted-foreground break-words">{notice}</p>}
        {files.length > 0 && <ul aria-label="已选择的本地文件" tabIndex={0} className="mt-3 grid max-h-64 min-w-0 gap-2 overflow-y-auto">{files.map(file => <li key={localFileKey(file)} className="flex min-w-0 items-center gap-2 rounded-md border p-2 text-sm"><div className="min-w-0 flex-1"><p className="truncate" title={file.name}>{file.name}</p><p className="text-xs text-muted-foreground">{file.size < 1024 ? file.size + " B" : (file.size / 1024).toFixed(1) + " KB"} · 未上传</p></div><Button type="button" variant="ghost" size="sm" aria-label={"移除文件 " + file.name} onClick={() => remove(file)}>移除</Button></li>)}</ul>}
      </CardContent>
    </Card>
  )
}
