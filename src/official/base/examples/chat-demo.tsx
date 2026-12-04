// Adapted from shadcn/ui MIT, snapshot c1ead5c92572ce6e95dc7bb3221feaf2b3aa59a7.
"use client"

import { IconX, IconPlayerStopFilled } from "@tabler/icons-react"
import { Attachment, AttachmentContent, AttachmentTitle, AttachmentActions, AttachmentAction } from "../ui/attachment"
import * as React from "react"
import { useChat } from "@ai-sdk/react"
import type { UIDataTypes, UIMessage } from "ai"
import { IconArrowUp as ArrowUpIcon, IconCircleCheck as CircleCheckIcon, IconGlobe as GlobeIcon, IconLoader2 as LoaderCircleIcon, IconMessageCircle as MessageCircleDashedIcon, IconPaperclip as PaperclipIcon, IconPlus as PlusIcon, IconRotateClockwise as RotateCwIcon, IconTelescope as TelescopeIcon, IconTerminal as TerminalIcon } from "@tabler/icons-react"
import { motion, useReducedMotion } from "motion/react"

import { createChat, getMessageText } from "../lib/ai"
import { MESSAGE_ANIMATIONS } from "../lib/message-animations"
import { Markdown } from "../app-components/markdown"
import { Bubble, BubbleContent } from "../ui/bubble"
import { Button } from "../ui/button"
import { CodeBlock, CodeBlockContent } from "../ui/code-block"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "../ui/empty"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "../ui/input-group"
import { Message, MessageContent } from "../ui/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "../ui/message-scroller"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "../ui/tooltip"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "../ui/trace"

type ChatMessage = UIMessage<
  { localContext?: { mode: string; attachments: string[] } },
  UIDataTypes,
  {
    runCommand: {
      input: { command: string }
      output: { stdout: string }
    }
  }
>

type ChatPart = ChatMessage["parts"][number]

type ToolPart = Extract<ChatPart, { type: "tool-runCommand" }>

const chat = createChat<ChatMessage>()
  .user("在设置页添加深色模式开关。")
  .sleep(600)
  .assistant(({ writer }) => {
    writer.reasoning(
      "添加开关前需要检查主题配置。如果布局中已经接入 next-themes，开关只需调用 setTheme。"
    )
    writer.sleep(400)
    writer
      .tool("runCommand", { input: { command: "rg -l ThemeProvider app" } })
      .sleep(800)
      .output({ stdout: "app/layout.tsx" })
    writer.sleep(500)
    writer.text("已在 `app/layout.tsx` 中配置 next-themes，开关只需调用 `setTheme`。\n\n**演示变更**\n\n- 在 `components/mode-toggle.tsx` 中提供浅色和深色选项。\n- 在 `app/settings/page.tsx` 的外观标题旁放置 `<ModeToggle />`。\n\n```tsx\nconst { setTheme } = useTheme()\n```\n")
  })
  .user("默认跟随系统主题。")
  .sleep(600)
  .assistant(({ writer }) => {
    writer.reasoning(
      "默认主题由 ThemeProvider 管理，需要先检查当前值。"
    )
    writer.sleep(400)
    writer
      .tool("runCommand", {
        input: { command: "rg -n defaultTheme app/layout.tsx" },
      })
      .sleep(800)
      .output({
        stdout: '12:  <ThemeProvider attribute="class" defaultTheme="light">',
      })
    writer.sleep(500)
    writer.text("原配置为 `light`，演示中将 `app/layout.tsx` 的 `ThemeProvider` 改为：\n\n```tsx\n<ThemeProvider attribute=\"class\" defaultTheme=\"system\" enableSystem>\n```\n\n新用户默认跟随系统主题，开关增加**跟随系统**选项，允许手动选择过浅色或深色的用户恢复系统设置。\n")
  })
  .user("交付前运行一次构建。")
  .sleep(600)
  .assistant(({ writer }) => {
    writer
      .tool("runCommand", { input: { command: "pnpm build" } })
      .sleep(1600)
      .output({
        stdout:
          "▲ Next.js 16.0.0\n\n✓ Compiled successfully in 4.2s\n✓ Linting and checking validity of types\n✓ Generating static pages (12/12)",
      })
    writer.sleep(500)
    writer.text("预设构建结果通过。以下为本地演示输出：\n\n- 编译耗时 **4.2 秒**。\n- 无代码检查或类型错误。\n- 已生成全部 **12** 个静态页面。\n")
  })

const initialMessages = chat.get(0)
const transport = chat.transport({
  delayMs: 16,
  fallback:
    "此演示仅重放预设对话，点击重置可重新开始。",
})

const MotionMessageScrollerItem = motion.create(MessageScrollerItem)

export function ChatDemo() {
  const { messages, sendMessage, setMessages, status, stop } = useChat({
    messages: initialMessages,
    transport,
  })
  const [draft, setDraft] = React.useState<string | null>(null)
  const [stopped, setStopped] = React.useState(false)
  const [stoppedTurns, setStoppedTurns] = React.useState<string[]>([])
  const [files, setFiles] = React.useState<{ id: string; name: string }[]>([])
  const [mode, setMode] = React.useState<"standard" | "research" | "search">("standard")
  const fileRef = React.useRef<HTMLInputElement>(null)
  const formRef = React.useRef<HTMLFormElement>(null)
  const modeName = mode === "research" ? "深度研究" : mode === "search" ? "网页搜索" : "标准"
  function attach(event: React.ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(event.currentTarget.files ?? [], file => ({ id: crypto.randomUUID(), name: file.name }))
    setFiles(current => [...current, ...selected])
    event.currentTarget.value = ""
  }
  const shouldReduceMotion = useReducedMotion()
  const nextMessage = chat.next(messages)
  const busy = status === "submitted" || status === "streaming"
  const text = draft ?? (nextMessage ? getMessageText(nextMessage) : "")
  const canSend = text.trim().length > 0 && !busy

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!canSend) {
      return
    }

    setStopped(false)
    const metadata = { localContext: { mode: modeName, attachments: files.map(file => file.name) } }
    if (draft === null && nextMessage) {
      void sendMessage({ ...nextMessage, metadata })
    } else {
      void sendMessage({ text: text.trim(), metadata })
    }
    setDraft(null)
    setFiles([])
  }

  return (
    <MessageScrollerProvider>
      <div className="relative flex w-full flex-col gap-4 [[data-slot=preview]:has(&)]:bg-background [[data-slot=preview]:has(&)>div]:p-0!">
        <div className="flex h-200 w-full flex-col gap-4">
          <div className="flex items-start justify-between gap-4 p-8 pb-4">
            <div className="flex flex-col gap-1">
              <div className="font-medium">新对话</div>
              <div className="text-sm text-muted-foreground">
                让代理帮助修改代码。
              </div>
            </div>
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label="重置对话"
                    onClick={() => {
                      setMessages(initialMessages)
                      setDraft(null)
                      setFiles([])
                      setStopped(false)
                      setStoppedTurns([])
                      setMode("standard")
                    }}
                    disabled={busy}
                  />
                }
              >
                <RotateCwIcon />
              </TooltipTrigger>
              <TooltipContent>
                <p>重置</p>
              </TooltipContent>
            </Tooltip>
          </div>
          <div className="min-h-0 flex-1">
            {messages.length === 0 ? (
              <Empty className="h-full">
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <MessageCircleDashedIcon />
                  </EmptyMedia>
                  <EmptyTitle>准备构建什么？</EmptyTitle>
                  <EmptyDescription>
                    代理可以读取代码、运行命令并进行修改。发送消息即可开始本地演示。
                  </EmptyDescription>
                </EmptyHeader>
              </Empty>
            ) : (
              <MessageScroller>
                <MessageScrollerViewport>
                  <MessageScrollerContent
                    aria-busy={busy}
                    className="gap-6 px-8 py-0"
                  >
                    {messages.map((message) => {
                      if (message.role === "user") {
                        return (
                          <MotionMessageScrollerItem
                            key={message.id}
                            messageId={message.id}
                            scrollAnchor
                            variants={MESSAGE_ANIMATIONS["slide-up"].variants}
                            initial={shouldReduceMotion ? false : "initial"}
                            animate="animate"
                          >
                            <Message align="end">
                              <MessageContent>
                                <Bubble align="end" variant="muted">
                                  <BubbleContent>
                                    {getMessageText(message)}
                                    {message.metadata?.localContext && (message.metadata.localContext.mode !== "标准" || message.metadata.localContext.attachments.length > 0) && <span data-slot="message-context" className="mt-2 block max-w-full break-words text-xs text-muted-foreground">
                                      {message.metadata.localContext.mode !== "标准" && <span className="block">{message.metadata.localContext.mode} · 本地演示</span>}
                                      {message.metadata.localContext.attachments.map((file, index) => <span key={index} className="block truncate" title={file}>附件：{file}</span>)}
                                    </span>}
                                  </BubbleContent>
                                </Bubble>
                              </MessageContent>
                            </Message>
                          </MotionMessageScrollerItem>
                        )
                      }

                      const streaming = busy && message === messages.at(-1)
                      const cancelled = stoppedTurns.includes(message.id)
                      const steps = message.parts.filter(
                        (part) =>
                          part.type === "reasoning" ||
                          part.type === "tool-runCommand"
                      )
                      const reply = getMessageText(message)

                      return (
                        <MessageScrollerItem
                          key={message.id}
                          messageId={message.id}
                        >
                          <Message>
                            <MessageContent className="gap-3">
                              {steps.length > 0 && (
                                <Trace>
                                  {steps.map((part, index) => (
                                    <StepRow
                                      key={index}
                                      part={part}
                                      streaming={streaming}
                                      stopped={cancelled}
                                    />
                                  ))}
                                </Trace>
                              )}
                              {reply && <Markdown>{reply}</Markdown>}
                            </MessageContent>
                          </Message>
                        </MessageScrollerItem>
                      )
                    })}
                  </MessageScrollerContent>
                </MessageScrollerViewport>
                <MessageScrollerButton />
              </MessageScroller>
            )}
          </div>
          <div className="p-8 pt-0">
            <form ref={formRef} onSubmit={onSubmit} className="w-full">
              <input ref={fileRef} type="file" multiple className="sr-only" tabIndex={-1} aria-label="选择对话附件" onChange={attach} />
              <InputGroup>
                {files.length > 0 && <InputGroupAddon align="block-start" className="flex-wrap">
                  {files.map(file => <Attachment key={file.id} size="sm">
                    <AttachmentContent><AttachmentTitle>{file.name}</AttachmentTitle></AttachmentContent>
                    <AttachmentActions><AttachmentAction type="button" aria-label={"移除 " + file.name} onClick={() => setFiles(current => current.filter(item => item.id !== file.id))}><IconX /></AttachmentAction></AttachmentActions>
                  </Attachment>)}
                </InputGroupAddon>}
                <InputGroupTextarea
                  value={text}
                  onChange={(event) => setDraft(event.target.value)}
                  placeholder="向代理提问…"
                  aria-label="消息"
                  className="min-h-14"
                  onKeyDown={(event) => {
                    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
                      event.preventDefault()
                      formRef.current?.requestSubmit()
                    }
                  }}
                />
                <InputGroupAddon align="block-end" className="pt-1">
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      render={
                        <InputGroupButton
                          aria-label="添加上下文"
                          type="button"
                          size="icon-sm"
                          variant="outline"
                        />
                      }
                    >
                      <PlusIcon />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      align="start"
                      side="top"
                      className="w-44"
                    >
                      <DropdownMenuItem onClick={() => fileRef.current?.click()}>
                        <PaperclipIcon />
                        添加图片和文件
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => setMode("research")}>
                        <TelescopeIcon />
                        深度研究
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setMode("search")}>
                        <GlobeIcon />
                        网页搜索
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                  {mode !== "standard" && <InputGroupButton type="button" size="sm" variant="secondary" aria-label={"取消" + modeName} onClick={() => setMode("standard")}><span>{modeName}</span><IconX /></InputGroupButton>}
                  <InputGroupButton
                    type="button"
                    onClick={() => { if (busy) { const last = messages.at(-1); if (last?.role === "assistant") setStoppedTurns(current => [...current, last.id]); setStopped(true); void stop() } else formRef.current?.requestSubmit() }}
                    aria-label={busy ? "停止生成" : "发送"}
                    variant="default"
                    size="icon-sm"
                    disabled={!busy && !canSend}
                    className="ml-auto"
                  >
                    {busy ? <IconPlayerStopFilled /> : <ArrowUpIcon />}
                  </InputGroupButton>
                </InputGroupAddon>
              </InputGroup>
              {stopped && !busy && <p role="status" className="mt-2 text-xs text-muted-foreground">已停止生成，可继续发送消息或重置对话。</p>}
              {mode !== "standard" && <p role="status" className="mt-2 text-xs text-muted-foreground">{modeName}使用本地预设数据，不会连接外部服务。</p>}
              {files.length > 0 && <p className="mt-2 text-xs text-muted-foreground">附件仅显示文件名，不会上传内容。</p>}
            </form>
          </div>
        </div>
      </div>
    </MessageScrollerProvider>
  )
}

function StepRow({ part, streaming, stopped }: { part: ChatPart; streaming: boolean; stopped: boolean }) {
  if (part.type === "reasoning") {
    return (
      <ReasoningRow text={part.text} running={part.state === "streaming" && !stopped} stopped={stopped && part.state === "streaming"} />
    )
  }

  if (part.type === "tool-runCommand") {
    return <ToolRow part={part} streaming={streaming} stopped={stopped} />
  }

  return null
}

function ReasoningRow({ text, running, stopped }: { text: string; running: boolean; stopped: boolean }) {
  const [open, setOpen] = React.useState<boolean>()

  return (
    <TraceCollapsible open={open ?? running} onOpenChange={setOpen}>
      <TraceCollapsibleTrigger>
        <TraceLine status={running ? "running" : undefined}>
          <TraceIcon>
            {running ? (
              <LoaderCircleIcon className="animate-spin" />
            ) : (
              <CircleCheckIcon />
            )}
          </TraceIcon>
          <TraceTitle>{stopped ? "已停止思考" : running ? "正在思考" : "思考完成"}</TraceTitle>
        </TraceLine>
      </TraceCollapsibleTrigger>
      <TraceCollapsibleContent className="whitespace-pre-wrap">
        {text}
      </TraceCollapsibleContent>
    </TraceCollapsible>
  )
}

function ToolRow({ part, streaming, stopped }: { part: ToolPart; streaming: boolean; stopped: boolean }) {
  const command = part.input?.command

  if (part.state === "output-available" || part.state === "output-error") {
    const failed = part.state === "output-error"

    return (
      <TraceCollapsible>
        <TraceCollapsibleTrigger>
          <TraceLine status={failed ? "error" : undefined}>
            <TraceIcon>
              <TerminalIcon />
            </TraceIcon>
            <TraceTitle>
              {failed ? "执行失败" : "已执行"} {command}
            </TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <CodeBlock size="sm">
            <CodeBlockContent wrap className="max-h-64">
              {failed ? part.errorText : part.output.stdout}
            </CodeBlockContent>
          </CodeBlock>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    )
  }

  return (
    <TraceLine status={stopped ? undefined : streaming ? "running" : "error"}>
      <TraceIcon>
        <TerminalIcon />
      </TraceIcon>
      <TraceTitle>
        {stopped ? "已停止" : streaming ? "正在运行" : "执行失败"} {command}
      </TraceTitle>
    </TraceLine>
  )
}
