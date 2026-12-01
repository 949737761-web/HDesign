// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
import { IconArrowUpRight as ArrowUpRightIcon } from "@tabler/icons-react"

import { Badge } from "../ui/badge"

export function BadgeAsLink() {
  return (
    <Badge render={(props) => <a {...props} href="#link" />}>
      打开链接 <ArrowUpRightIcon data-icon="inline-end" />
    </Badge>
  )
}
