// Adapted from shadcn/ui MIT, snapshot c1ead5c92572ce6e95dc7bb3221feaf2b3aa59a7.
"use client"

import { IconFileCode as FileCodeIcon } from "@tabler/icons-react"

import { useHighlightedCode } from "../hooks/use-highlighted-code"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "../ui/code-block"

const code = `import { streamText } from "ai"

export async function POST(request: Request) {
  const { messages } = await request.json()
  const result = streamText({ model: "anthropic/claude-sonnet-4.5", messages })

  return result.toUIMessageStreamResponse()
}`

export function CodeBlockTypeset() {
  const lines = useHighlightedCode(code, "ts")

  return (
    <div className="typeset w-full max-w-md">
      <h3>流式响应</h3>
      <p>
        Create a route handler that calls <code>streamText</code> and returns
        the stream to the client.
      </p>
      <CodeBlock>
        <CodeBlockHeader>
          <CodeBlockTitle>
            <FileCodeIcon />
            app/api/chat/route.ts
          </CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton value={code} />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent lineNumbers>
          {lines.map((line, index) => (
            <CodeBlockLine key={index}>{line}</CodeBlockLine>
          ))}
        </CodeBlockContent>
      </CodeBlock>
      <p>
        The <code>useChat</code> hook 在客户端读取响应流，并在生成过程中逐步呈现内容。
      </p>
    </div>
  )
}
