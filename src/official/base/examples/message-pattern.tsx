// Adapted from shadcn/ui MIT, snapshot c1ead5c92572ce6e95dc7bb3221feaf2b3aa59a7.
"use client"

import { Textarea } from "../ui/textarea"
import * as React from "react"
import { IconCheck as CheckIcon, IconCopy as CopyIcon, IconPencil as PencilIcon, IconRefresh as RefreshCcwIcon, IconThumbDown as ThumbsDownIcon, IconThumbUp as ThumbsUpIcon } from "@tabler/icons-react"

import { Markdown } from "../app-components/markdown"
import { Bubble, BubbleContent } from "../ui/bubble"
import { Button } from "../ui/button"
import {
  Message,
  MessageContent,
  MessageFooter,
} from "../ui/message"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "../ui/tooltip"

const reply = "先安装 Dialog，再从 `site-header.tsx` 的设置按钮打开。\n\n```bash\nnode scripts/hdesign-ui.mjs source add dialog --cwd ../my-app\n```\n\n将按钮放入 `DialogTrigger`，设置表单放入 `DialogContent`。打开时焦点进入对话框，按 **Escape** 关闭并返回触发按钮。"

export function MessagePattern() {
  const initialPrompt = "如何添加设置对话框，并从顶部的设置图标打开？"
  const [prompt, setPrompt] = React.useState(initialPrompt)
  const [draft, setDraft] = React.useState(initialPrompt)
  const [editing, setEditing] = React.useState(false)
  const [response, setResponse] = React.useState(reply)
  const [copied, setCopied] = React.useState<"prompt" | "reply" | null>(null)
  const [feedback, setFeedback] = React.useState<"like" | "dislike" | null>(null)
  const [pending, setPending] = React.useState<{ id: number; text: string } | null>(null)
  const [announcement, setAnnouncement] = React.useState("")
  const sequence = React.useRef(0)
  const editRef = React.useRef<HTMLButtonElement>(null)
  const editorRef = React.useRef<HTMLTextAreaElement>(null)
  const replyRef = React.useRef<HTMLDivElement>(null)
  const busy = pending !== null

  React.useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(null), 2000)
    return () => window.clearTimeout(timer)
  }, [copied])
  React.useEffect(() => {
    if (editing) { editorRef.current?.focus(); editorRef.current?.select() }
  }, [editing])
  React.useEffect(() => {
    if (!pending) return
    const characters = Array.from(pending.text)
    let position = 0
    const timer = window.setInterval(() => {
      position = Math.min(position + 8, characters.length)
      setResponse(characters.slice(0, position).join(""))
      if (position === characters.length) {
        window.clearInterval(timer)
        setPending(null)
        setAnnouncement("本地回复已生成")
      }
    }, 24)
    return () => window.clearInterval(timer)
  }, [pending])

  async function copyText(kind: "prompt" | "reply") {
    setCopied(null)
    try {
      await navigator.clipboard.writeText(kind === "prompt" ? prompt : response)
      setCopied(kind)
      setAnnouncement(kind === "prompt" ? "问题已复制" : "回复已复制")
    } catch { setAnnouncement("复制失败，请手动选择文字复制") }
  }
  function regenerate(nextPrompt = prompt) {
    if (busy || !nextPrompt.trim()) return
    const value = nextPrompt.trim()
    setPrompt(value)
    setEditing(false)
    setFeedback(null)
    setCopied(null)
    setResponse("")
    setAnnouncement("正在生成本地演示回复")
    setPending({ id: ++sequence.current, text: value === initialPrompt ? reply : "已收到修改后的问题：" + value + "\n\n这是本地交互演示。接入模型服务后，可根据修改后的消息生成业务回复；当前示例没有执行代码或修改文件。" })
    requestAnimationFrame(() => replyRef.current?.focus())
  }
  function cancelEdit() {
    setDraft(prompt)
    setEditing(false)
    requestAnimationFrame(() => editRef.current?.focus())
  }

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-8 py-6 text-sm">
      <Message align="end">
        <MessageContent className="gap-2">
          <Bubble align="end" variant="muted">
            <BubbleContent>
              {editing ? <form className="flex min-w-0 flex-col gap-2" onSubmit={event => { event.preventDefault(); regenerate(draft) }}>
                <Textarea ref={editorRef} aria-label="编辑问题" value={draft} onChange={event => setDraft(event.currentTarget.value)} onKeyDown={event => { if (event.key === "Escape" && !event.nativeEvent.isComposing) { event.preventDefault(); cancelEdit() } }} />
                <div className="flex justify-end gap-2">
                  <Button type="button" size="sm" variant="outline" onClick={cancelEdit}>取消</Button>
                  <Button type="submit" size="sm" disabled={!draft.trim()}>保存并发送</Button>
                </div>
              </form> : prompt}
            </BubbleContent>
          </Bubble>
          <MessageFooter>
            <MessageAction label={copied === "prompt" ? "问题已复制" : "复制问题"} onClick={() => void copyText("prompt")}>
              {copied === "prompt" ? <CheckIcon /> : <CopyIcon />}
            </MessageAction>
            <MessageAction ref={editRef} label="编辑" disabled={busy || editing} onClick={() => { setDraft(prompt); setEditing(true) }}>
              <PencilIcon />
            </MessageAction>
          </MessageFooter>
        </MessageContent>
      </Message>
      <Message>
        <MessageContent className="gap-2">
          <div ref={replyRef} role="region" aria-label="代理回复" aria-busy={busy} tabIndex={-1} className="min-w-0 outline-none">
            {response ? <Markdown>{response}</Markdown> : <p className="text-muted-foreground">正在生成…</p>}
          </div>
          <MessageFooter className="px-0">
            <MessageAction label={copied === "reply" ? "回复已复制" : "复制回复"} disabled={busy} onClick={() => void copyText("reply")}>
              {copied === "reply" ? <CheckIcon /> : <CopyIcon />}
            </MessageAction>
            <MessageAction label="回复有帮助" disabled={busy} aria-pressed={feedback === "like"} onClick={() => setFeedback(feedback === "like" ? null : "like")}>
              <ThumbsUpIcon className={feedback === "like" ? "fill-current" : undefined} />
            </MessageAction>
            <MessageAction label="回复没有帮助" disabled={busy} aria-pressed={feedback === "dislike"} onClick={() => setFeedback(feedback === "dislike" ? null : "dislike")}>
              <ThumbsDownIcon className={feedback === "dislike" ? "fill-current" : undefined} />
            </MessageAction>
            <MessageAction label={busy ? "正在重新生成" : "重试"} disabled={busy || editing} onClick={() => regenerate()}>
              <RefreshCcwIcon className={busy ? "animate-spin motion-reduce:animate-none" : undefined} />
            </MessageAction>
          </MessageFooter>
        </MessageContent>
      </Message>
      <p role="status" className="sr-only">{announcement}</p>
    </div>
  )
}

const MessageAction = React.forwardRef<HTMLButtonElement, React.ComponentProps<typeof Button> & { label: string }>(function MessageAction({
  label,
  children,
  ...props
}, ref) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button ref={ref}
            variant="ghost"
            size="icon-sm"
            aria-label={label}
            {...props}
          />
        }
      >
        {children}
      </TooltipTrigger>
      <TooltipContent>
        <p>{label}</p>
      </TooltipContent>
    </Tooltip>
  )
})
