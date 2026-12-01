// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
import { IconArrowUpRight as ArrowUpRightIcon } from "@tabler/icons-react"

import { Button } from "../ui/button"

export default function ButtonSize() {
  return (
    <div className="flex flex-col items-start gap-8 sm:flex-row">
      <div className="flex items-start gap-2">
        <Button size="xs" variant="outline">
          超小号
        </Button>
        <Button size="icon-xs" aria-label="提交" variant="outline">
          <ArrowUpRightIcon />
        </Button>
      </div>
      <div className="flex items-start gap-2">
        <Button size="sm" variant="outline">
          小号
        </Button>
        <Button size="icon-sm" aria-label="提交" variant="outline">
          <ArrowUpRightIcon />
        </Button>
      </div>
      <div className="flex items-start gap-2">
        <Button variant="outline">默认值</Button>
        <Button size="icon" aria-label="提交" variant="outline">
          <ArrowUpRightIcon />
        </Button>
      </div>
      <div className="flex items-start gap-2">
        <Button variant="outline" size="lg">
          大号
        </Button>
        <Button size="icon-lg" aria-label="提交" variant="outline">
          <ArrowUpRightIcon />
        </Button>
      </div>
    </div>
  )
}
