// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
import { Toggle } from "../ui/toggle"

export function ToggleDisabled() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Toggle aria-label="Toggle disabled" isDisabled>
        禁用
      </Toggle>
      <Toggle variant="outline" aria-label="Toggle disabled outline" isDisabled>
        禁用
      </Toggle>
    </div>
  )
}
