// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
"use client"

import { Button } from "../ui/button"
import { toast } from "../ui/toast"

export function ToastDemo() {
  function showToast() {
    const id = toast.add({
      title: "事件已创建",
      description: "12 月 3 日（周日）09:00",
      actionProps: {
        children: "撤销",
        onClick() {
          toast.close(id)
        },
      },
    })
  }

  return (
    <Button variant="outline" onClick={showToast}>
      显示通知
    </Button>
  )
}
