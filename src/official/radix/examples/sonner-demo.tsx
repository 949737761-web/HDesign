// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
"use client"

import { toast } from "sonner"

import { Button } from "../ui/button"

export function SonnerDemo() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast("事件已创建", {
          description: "2023 年 12 月 3 日（周日）09:00",
          action: {
            label: "撤销",
            onClick: () => console.log("撤销"),
          },
        })
      }
    >
      显示通知
    </Button>
  )
}
