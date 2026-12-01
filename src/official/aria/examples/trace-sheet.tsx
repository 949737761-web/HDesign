// Adapted from shadcn/ui MIT, snapshot c1ead5c92572ce6e95dc7bb3221feaf2b3aa59a7.
"use client"

import { IconChevronRight as ChevronRightIcon, IconFolderSearch as FolderSearchIcon } from "@tabler/icons-react"
import { Button as ButtonPrimitive } from "react-aria-components"

import {
  Sheet,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet"
import {
  Trace,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "../ui/trace"

export function TraceSheet() {
  return (
    <Trace className="max-w-sm">
      <SheetTrigger>
        <ButtonPrimitive>
          <TraceLine>
            <TraceIcon>
              <FolderSearchIcon />
            </TraceIcon>
            <TraceTitle>已检查 4 个文件</TraceTitle>
            <TraceIcon>
              <ChevronRightIcon />
            </TraceIcon>
          </TraceLine>
        </ButtonPrimitive>
        <Sheet>
          <SheetHeader>
            <SheetTitle>已检查 4 个文件</SheetTitle>
            <SheetDescription>
              准备回答时读取的文件。
            </SheetDescription>
          </SheetHeader>
          <ul className="flex flex-col gap-2 px-6 font-mono text-xs">
            <li>apps/v4/lib/docs.ts</li>
            <li>apps/v4/lib/components.ts</li>
            <li>apps/v4/next.config.mjs</li>
            <li>apps/v4/package.json</li>
          </ul>
        </Sheet>
      </SheetTrigger>
    </Trace>
  )
}
