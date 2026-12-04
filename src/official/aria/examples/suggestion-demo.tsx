// Adapted from shadcn/ui MIT, snapshot c1ead5c92572ce6e95dc7bb3221feaf2b3aa59a7.
"use client"

import * as React from "react"
import { IconArrowUp as ArrowUpIcon, IconPlus as PlusIcon } from "@tabler/icons-react"

import { Bubble, BubbleContent } from "../ui/bubble"
import { Button } from "../ui/button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "../ui/input-group"
import { Message, MessageContent } from "../ui/message"

const suggestions = [
  "添加深色模式开关",
  "修复构建失败",
  "为表单编写测试",
  "升级到 Next.js 16",
  "添加加载状态",
  "查找未使用的依赖",
]

const replies: Record<string, string> = {
  "添加深色模式开关":
    "已在顶部添加 ModeToggle，通过 next-themes 的 setTheme 切换主题。",
  "修复构建失败":
    "构建失败源于 app/page.tsx 缺少导入。已补齐，构建通过。",
  "为表单编写测试":
    "已在 signup-form.test.tsx 中添加四项测试，覆盖空值、无效与有效状态。",
  "升级到 Next.js 16":
    "已运行迁移脚本并升级到 Next.js 16，同时更新两个路由的异步参数。",
  "添加加载状态":
    "已为仪表盘路由添加 loading.tsx，在数据加载时展示骨架屏。",
  "查找未使用的依赖":
    "发现 lodash、moment 与 classnames 未被使用，需要移除吗？",
}

export function SuggestionDemo() {
  const [text, setText] = React.useState("")
  const [turn, setTurn] = React.useState<{
    prompt: string
    reply: string
  } | null>(null)
  const formRef = React.useRef<HTMLFormElement>(null)
  const canSend = text.trim().length > 0

  function send(prompt: string) {
    setTurn({
      prompt,
      reply:
        replies[prompt] ?? "此演示仅支持预设建议，请选择一项。",
    })
    setText("")
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!canSend) {
      return
    }

    send(text.trim())
  }

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-6 py-6 text-sm">
      {turn && (
        <div className="flex flex-col gap-4">
          <Message align="end">
            <MessageContent>
              <Bubble align="end" variant="muted">
                <BubbleContent>{turn.prompt}</BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
          <Message>
            <MessageContent>
              <p>{turn.reply}</p>
            </MessageContent>
          </Message>
        </div>
      )}
      <div className="flex flex-col gap-2">
        <div className="flex scroll-fade-x scrollbar-none gap-2 overflow-x-auto overscroll-x-contain">
          {suggestions.map((suggestion) => (
            <Button
              key={suggestion}
              variant="outline"
              size="sm"
              className="shrink-0"
              onPress={() => send(suggestion)}
            >
              {suggestion}
            </Button>
          ))}
        </div>
        <form ref={formRef} onSubmit={onSubmit}>
          <InputGroup>
            <InputGroupTextarea
              value={text}
              onChange={(event) => {
                setText(
                  typeof event === "string" ? event : event.currentTarget.value
                )
              }}
              placeholder="描述需要修改的代码…"
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
                  event.preventDefault()
                  formRef.current?.requestSubmit()
                }
              }}
              className="p-3"
            />
            <InputGroupAddon align="block-end">
              <InputGroupButton
                size="icon-sm"
                variant="outline"
                className="rounded-full"
                isDisabled aria-label="此示例仅展示建议操作"
              >
                <PlusIcon />
              </InputGroupButton>
              <InputGroupButton
                type="submit"
                size="icon-sm"
                variant="default"
                className="ml-auto rounded-full"
                isDisabled={!canSend}
                aria-label="发送"
              >
                <ArrowUpIcon />
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        </form>
      </div>
    </div>
  )
}
