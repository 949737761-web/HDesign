// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
import { IconDeviceFloppy as SaveIcon } from "@tabler/icons-react"

import { Button } from "../ui/button"
import { Kbd } from "../ui/kbd"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "../ui/tooltip"

export function TooltipKeyboard() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline" size="icon-sm">
          <SaveIcon />
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        保存更改 <Kbd>S</Kbd>
      </TooltipContent>
    </Tooltip>
  )
}
