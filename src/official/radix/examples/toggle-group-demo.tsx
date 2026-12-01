// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
import { IconBold as Bold, IconItalic as Italic, IconUnderline as Underline } from "@tabler/icons-react"

import {
  ToggleGroup,
  ToggleGroupItem,
} from "../ui/toggle-group"

export function ToggleGroupDemo() {
  return (
    <ToggleGroup variant="outline" type="multiple">
      <ToggleGroupItem value="bold" aria-label="切换粗体">
        <Bold />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="切换斜体">
        <Italic />
      </ToggleGroupItem>
      <ToggleGroupItem value="strikethrough" aria-label="切换删除线">
        <Underline />
      </ToggleGroupItem>
    </ToggleGroup>
  )
}
