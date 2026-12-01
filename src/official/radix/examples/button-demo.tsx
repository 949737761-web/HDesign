// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
import { IconArrowUp as ArrowUpIcon } from "@tabler/icons-react"

import { Button } from "../ui/button"

export default function ButtonDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2 md:flex-row">
      <Button variant="outline">按钮</Button>
      <Button variant="outline" size="icon" aria-label="提交">
        <ArrowUpIcon />
      </Button>
    </div>
  )
}
