// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
import { IconBookmark as BookmarkIcon } from "@tabler/icons-react"

import { Toggle } from "../ui/toggle"

export function ToggleDemo() {
  return (
    <Toggle aria-label="切换收藏" size="sm" variant="outline">
      <BookmarkIcon className="group-data-[state=on]/toggle:fill-foreground" />
      收藏
    </Toggle>
  )
}
