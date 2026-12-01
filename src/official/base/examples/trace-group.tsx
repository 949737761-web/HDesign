// Adapted from shadcn/ui MIT, snapshot c1ead5c92572ce6e95dc7bb3221feaf2b3aa59a7.
import { IconFileText as FileTextIcon, IconSearch as SearchIcon, IconTerminal as TerminalIcon } from "@tabler/icons-react"

import {
  Trace,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "../ui/trace"

export function TraceGroupDemo() {
  return (
    <Trace className="max-w-sm">
      <TraceLine>
        <TraceIcon>
          <SearchIcon />
        </TraceIcon>
        <TraceTitle>已搜索 minimumReleaseAge</TraceTitle>
      </TraceLine>
      <TraceLine>
        <TraceIcon>
          <FileTextIcon />
        </TraceIcon>
        <TraceTitle>已读取 pnpm-workspace.yaml</TraceTitle>
      </TraceLine>
      <TraceLine>
        <TraceIcon>
          <TerminalIcon />
        </TraceIcon>
        <TraceTitle>已运行 pnpm install</TraceTitle>
      </TraceLine>
    </Trace>
  )
}
