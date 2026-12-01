// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
import { IconBold as BoldIcon, IconItalic as ItalicIcon } from "@tabler/icons-react"

import { Toggle } from "../ui/toggle"

export function ToggleOutline() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Toggle variant="outline" aria-label="切换斜体">
        <ItalicIcon />
        斜体
      </Toggle>
      <Toggle variant="outline" aria-label="切换粗体">
        <BoldIcon />
        粗体
      </Toggle>
    </div>
  )
}
