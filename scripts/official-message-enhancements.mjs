// Keep upstream layouts and primitive APIs; add local state to their examples.
export function enhanceMessageExamples(file, source) {
  const aria = file.startsWith('aria/')
  if (file.endsWith('/examples/message-pattern.tsx')) return enhanceMessagePattern(source, aria)
  if (file.endsWith('/examples/chat-demo.tsx')) return enhanceChat(source, aria)
  if (file.endsWith('/examples/suggestion-demo.tsx')) {
    source = source.replace('aria-label="添加附件"', `${aria ? 'isDisabled' : 'disabled'} aria-label="此示例仅展示建议操作"`)
  }
  return source
}

function enhanceMessagePattern(source, aria) {
  const reply = '先安装 Dialog，再从 `site-header.tsx` 的设置按钮打开。\n\n```bash\nnode scripts/hdesign-ui.mjs source add dialog --cwd ../my-app\n```\n\n将按钮放入 `DialogTrigger`，设置表单放入 `DialogContent`。打开时焦点进入对话框，按 **Escape** 关闭并返回触发按钮。'
  source = source.replace(/const reply = `[\s\S]*?`\r?\n\r?\nexport function MessagePattern/, 'const reply = ' + JSON.stringify(reply) + '\n\nexport function MessagePattern')
  source = 'import { Textarea } from "../ui/textarea"\n' + source
  let component = String.raw`export function MessagePattern() {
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
}`
  if (aria) component = component.replaceAll('onClick=', 'onPress=').replaceAll(' disabled=', ' isDisabled=')
  source = source.replace(/export function MessagePattern\(\) \{[\s\S]*?\r?\n\}\r?\n(?=\r?\nfunction MessageAction)/, component + '\n')
  // Explicit forwarding also restores focus in React 18 consumer apps.
  source = source.replace('function MessageAction({', 'const MessageAction = React.forwardRef<HTMLButtonElement, React.ComponentProps<typeof Button> & { label: string }>(function MessageAction({')
    .replace('}: React.ComponentProps<typeof Button> & { label: string }) {', '}, ref) {')
    .replace(/<Button(\s+variant="ghost")/, '<Button ref={ref}$1')
    .replace(/\}\s*$/, '})\n')
  return source
}

function enhanceChat(source, aria) {
  const action = aria ? 'onAction' : source.includes('<DropdownMenuTrigger asChild>') ? 'onSelect' : 'onClick'
  source = 'import { IconX, IconPlayerStopFilled } from "@tabler/icons-react"\nimport { Attachment, AttachmentContent, AttachmentTitle, AttachmentActions, AttachmentAction } from "../ui/attachment"\n' + source
  source = source.replace('type ChatMessage = UIMessage<\n  unknown,', 'type ChatMessage = UIMessage<\n  { localContext?: { mode: string; attachments: string[] } },')
    .replace('setMessages, status } = useChat', 'setMessages, status, stop } = useChat')
    .replace('  const [draft, setDraft] = React.useState<string | null>(null)', '  const [draft, setDraft] = React.useState<string | null>(null)\n  const [stopped, setStopped] = React.useState(false)\n  const [stoppedTurns, setStoppedTurns] = React.useState<string[]>([])')
    .replace('  const formRef = React.useRef<HTMLFormElement>(null)', String.raw`  const [files, setFiles] = React.useState<{ id: string; name: string }[]>([])
  const [mode, setMode] = React.useState<"standard" | "research" | "search">("standard")
  const fileRef = React.useRef<HTMLInputElement>(null)
  const formRef = React.useRef<HTMLFormElement>(null)
  const modeName = mode === "research" ? "深度研究" : mode === "search" ? "网页搜索" : "标准"
  function attach(event: React.ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(event.currentTarget.files ?? [], file => ({ id: crypto.randomUUID(), name: file.name }))
    setFiles(current => [...current, ...selected])
    event.currentTarget.value = ""
  }`)
    .replace('    if (draft === null && nextMessage) {', '    setStopped(false)\n    const metadata = { localContext: { mode: modeName, attachments: files.map(file => file.name) } }\n    if (draft === null && nextMessage) {')
    .replace('sendMessage(nextMessage)', 'sendMessage({ ...nextMessage, metadata })')
    .replace('sendMessage({ text: text.trim() })', 'sendMessage({ text: text.trim(), metadata })')
    .replace('    setDraft(null)\n  }', '    setDraft(null)\n    setFiles([])\n  }')
    .replace(/setMessages\(initialMessages\)\s+setDraft\(null\)/, 'setMessages(initialMessages)\n                      setDraft(null)\n                      setFiles([])\n                      setStopped(false)\n                      setStoppedTurns([])\n                      setMode("standard")')
    .replace('{getMessageText(message)}', String.raw`{getMessageText(message)}
                                    {message.metadata?.localContext && (message.metadata.localContext.mode !== "标准" || message.metadata.localContext.attachments.length > 0) && <span data-slot="message-context" className="mt-2 block max-w-full break-words text-xs text-muted-foreground">
                                      {message.metadata.localContext.mode !== "标准" && <span className="block">{message.metadata.localContext.mode} · 本地演示</span>}
                                      {message.metadata.localContext.attachments.map((file, index) => <span key={index} className="block truncate" title={file}>附件：{file}</span>)}
                                    </span>}`)
    .replace('<form ref={formRef} onSubmit={onSubmit} className="w-full">', '<form ref={formRef} onSubmit={onSubmit} className="w-full">\n              <input ref={fileRef} type="file" multiple className="sr-only" tabIndex={-1} aria-label="选择对话附件" onChange={attach} />')
    .replace('              <InputGroup>\n', String.raw`              <InputGroup>
                {files.length > 0 && <InputGroupAddon align="block-start" className="flex-wrap">
                  {files.map(file => <Attachment key={file.id} size="sm">
                    <AttachmentContent><AttachmentTitle>{file.name}</AttachmentTitle></AttachmentContent>
                    <AttachmentActions><AttachmentAction type="button" aria-label={"移除 " + file.name} LOCAL_PRESS={() => setFiles(current => current.filter(item => item.id !== file.id))}><IconX /></AttachmentAction></AttachmentActions>
                  </Attachment>)}
                </InputGroupAddon>}
`)
    .replace('aria-label="消息组合"', 'aria-label="消息"')
    .replace(/<DropdownMenuItem>\s*<PaperclipIcon \/>/, `<DropdownMenuItem ${action}={() => fileRef.current?.click()}${aria ? ' textValue="添加图片和文件"' : ''}>\n                        <PaperclipIcon />`)
    .replace(/<DropdownMenuItem>\s*<TelescopeIcon \/>/, `<DropdownMenuItem ${action}={() => setMode("research")}${aria ? ' textValue="深度研究"' : ''}>\n                        <TelescopeIcon />`)
    .replace(/<DropdownMenuItem>\s*<GlobeIcon \/>/, `<DropdownMenuItem ${action}={() => setMode("search")}${aria ? ' textValue="网页搜索"' : ''}>\n                        <GlobeIcon />`)
    .replace('                  <InputGroupButton\n                    type="submit"', String.raw`                  {mode !== "standard" && <InputGroupButton type="button" size="sm" variant="secondary" aria-label={"取消" + modeName} LOCAL_PRESS={() => setMode("standard")}><span>{modeName}</span><IconX /></InputGroupButton>}
                  <InputGroupButton
                    type="button"
                    LOCAL_PRESS={() => { if (busy) { const last = messages.at(-1); if (last?.role === "assistant") setStoppedTurns(current => [...current, last.id]); setStopped(true); void stop() } else formRef.current?.requestSubmit() }}
                    aria-label={busy ? "停止生成" : "发送"}`)
    .replace('disabled={!canSend}', 'disabled={!busy && !canSend}').replace('isDisabled={!canSend}', 'isDisabled={!busy && !canSend}')
    .replace('<ArrowUpIcon />\n                    <span className="sr-only">发送</span>', '{busy ? <IconPlayerStopFilled /> : <ArrowUpIcon />}')
    .replace('            </form>\n', '              {stopped && !busy && <p role="status" className="mt-2 text-xs text-muted-foreground">已停止生成，可继续发送消息或重置对话。</p>}\n              {mode !== "standard" && <p role="status" className="mt-2 text-xs text-muted-foreground">{modeName}使用本地预设数据，不会连接外部服务。</p>}\n              {files.length > 0 && <p className="mt-2 text-xs text-muted-foreground">附件仅显示文件名，不会上传内容。</p>}\n            </form>\n')
    .replaceAll('LOCAL_PRESS=', aria ? 'onPress=' : 'onClick=')
    .replace('const streaming = busy && message === messages.at(-1)', 'const streaming = busy && message === messages.at(-1)\n                      const cancelled = stoppedTurns.includes(message.id)')
    .replace('                                      streaming={streaming}', '                                      streaming={streaming}\n                                      stopped={cancelled}')
    .replace('function StepRow({ part, streaming }: { part: ChatPart; streaming: boolean })', 'function StepRow({ part, streaming, stopped }: { part: ChatPart; streaming: boolean; stopped: boolean })')
    .replace('<ReasoningRow text={part.text} running={part.state === "streaming"} />', '<ReasoningRow text={part.text} running={part.state === "streaming" && !stopped} stopped={stopped && part.state === "streaming"} />')
    .replace('<ToolRow part={part} streaming={streaming} />', '<ToolRow part={part} streaming={streaming} stopped={stopped} />')
    .replace('function ReasoningRow({ text, running }: { text: string; running: boolean })', 'function ReasoningRow({ text, running, stopped }: { text: string; running: boolean; stopped: boolean })')
    .replace('{running ? "正在思考" : "思考完成"}', '{stopped ? "已停止思考" : running ? "正在思考" : "思考完成"}')
    .replace('function ToolRow({ part, streaming }: { part: ToolPart; streaming: boolean })', 'function ToolRow({ part, streaming, stopped }: { part: ToolPart; streaming: boolean; stopped: boolean })')
    .replace('status={streaming ? "running" : "error"}', 'status={stopped ? undefined : streaming ? "running" : "error"}')
    .replace('{streaming ? "正在运行" : "执行失败"}', '{stopped ? "已停止" : streaming ? "正在运行" : "执行失败"}')
  const replies = [
    '已在 `app/layout.tsx` 中配置 next-themes，开关只需调用 `setTheme`。\n\n**演示变更**\n\n- 在 `components/mode-toggle.tsx` 中提供浅色和深色选项。\n- 在 `app/settings/page.tsx` 的外观标题旁放置 `<ModeToggle />`。\n\n```tsx\nconst { setTheme } = useTheme()\n```\n',
    '原配置为 `light`，演示中将 `app/layout.tsx` 的 `ThemeProvider` 改为：\n\n```tsx\n<ThemeProvider attribute="class" defaultTheme="system" enableSystem>\n```\n\n新用户默认跟随系统主题，开关增加**跟随系统**选项，允许手动选择过浅色或深色的用户恢复系统设置。\n',
    '预设构建结果通过。以下为本地演示输出：\n\n- 编译耗时 **4.2 秒**。\n- 无代码检查或类型错误。\n- 已生成全部 **12** 个静态页面。\n',
  ]
  let index = 0
  source = source.replace(/writer\.text\(`[\s\S]*?`\)/g, () => 'writer.text(' + JSON.stringify(replies[index++]) + ')')
  return source
}
