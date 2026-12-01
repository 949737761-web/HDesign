// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
"use client"

import { toast } from "sonner"

import { Button } from "../ui/button"

export function SonnerDescription() {
  return (
    <Button
      onClick={() =>
        toast("事件已创建", {
          description: "Monday, January 3rd at 6:00pm",
        })
      }
      variant="outline"
      className="w-fit"
    >
      显示通知
    </Button>
  )
}
