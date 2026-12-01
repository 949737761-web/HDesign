// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
import { IconItalic as ItalicIcon } from "@tabler/icons-react"

import { Toggle } from "../ui/toggle"

export function ToggleText() {
  return (
    <Toggle aria-label="切换斜体">
      <ItalicIcon />
      斜体
    </Toggle>
  )
}
