// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
import { IconRosetteDiscountCheck as BadgeCheck, IconBookmark as BookmarkIcon } from "@tabler/icons-react"

import { Badge } from "../ui/badge"

export function BadgeWithIconLeft() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge variant="secondary">
        <BadgeCheck data-icon="inline-start" />
        Verified
      </Badge>
      <Badge variant="outline">
        收藏
        <BookmarkIcon data-icon="inline-end" />
      </Badge>
    </div>
  )
}
