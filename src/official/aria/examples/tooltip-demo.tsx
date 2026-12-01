// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
import { Button } from "../ui/button"
import { Tooltip, TooltipTrigger } from "../ui/tooltip"

export function TooltipDemo() {
  return (
    <TooltipTrigger>
      <Button variant="outline">悬停</Button>
      <Tooltip>
        <p>添加到资料库</p>
      </Tooltip>
    </TooltipTrigger>
  )
}
