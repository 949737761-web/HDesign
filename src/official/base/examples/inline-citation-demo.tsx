// Adapted from shadcn/ui MIT, snapshot c1ead5c92572ce6e95dc7bb3221feaf2b3aa59a7.
"use client"

import { Button } from "../ui/button"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "../ui/hover-card"

type Source = {
  url: string
  title: string
  description: string
}

const sources = {
  streaming: {
    url: "https://nextjs.org/docs/app/getting-started/linking-and-navigating#streaming",
    title: "链接与导航",
    description: "App Router 如何向浏览器流式传输路由。",
  },
  suspense: {
    url: "https://react.dev/reference/react/Suspense",
    title: "<Suspense>",
    description: "子节点加载完成前显示后备内容。",
  },
  serverComponents: {
    url: "https://react.dev/reference/rsc/server-components",
    title: "服务端组件",
    description: "预先在服务端渲染的组件。",
  },
  loading: {
    url: "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    title: "loading.js",
    description: "立即为路由片段显示加载状态。",
  },
  chunked: {
    url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Transfer-Encoding",
    title: "Transfer-Encoding",
    description: "将响应拆分为一系列数据块发送。",
  },
} satisfies Record<string, Source>

function hostname(url: string) {
  return new URL(url).hostname.replace(/^www\./, "")
}

function Citation({ source }: { source: Source }) {
  const host = hostname(source.url)

  return (
    <HoverCard>
      <HoverCardTrigger
        delay={10}
        closeDelay={100}
        render={<Button variant="secondary" size="xs" />}
      >
        {host}
      </HoverCardTrigger>
      <HoverCardContent className="flex w-64 flex-col gap-1">
        <div className="font-medium">{source.title}</div>
        <p className="text-muted-foreground">{source.description}</p>
        <a
          href={source.url}
          target="_blank"
          rel="noreferrer"
          className="text-xs text-muted-foreground underline-offset-4 hover:underline"
        >
          {host}
          <span className="sr-only"> （在新标签页中打开）</span>
        </a>
      </HoverCardContent>
    </HoverCard>
  )
}

export function InlineCitationDemo() {
  return (
    <div className="mx-auto flex max-w-sm flex-col gap-3 py-6 text-sm leading-relaxed">
      <p>
        Next.js 按数据块流式传输路由，无需等待所有请求完成即可显示页面。 <Citation source={sources.streaming} />
      </p>
      <p>
        用 Suspense 包裹较慢的页面内容，React 会先发送后备界面。数据就绪后，完整 HTML 通过同一响应传输并替换后备内容，无需浏览器额外请求。 <Citation source={sources.suspense} /> 服务端组件也有帮助，因为它们的代码不会发送到浏览器。{" "}
        <Citation source={sources.serverComponents} />
      </p>
      <p>
        loading.tsx 文件可以为整个路由片段提供相同的加载处理。{" "}
        <Citation source={sources.loading} /> 这些内容通过分块传输编码发送，无需额外配置。{" "}
        <Citation source={sources.chunked} />
      </p>
    </div>
  )
}
