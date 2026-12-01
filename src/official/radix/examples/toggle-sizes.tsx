// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
import { Toggle } from "../ui/toggle"

export function ToggleSizes() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Toggle variant="outline" aria-label="Toggle small" size="sm">
        小号
      </Toggle>
      <Toggle variant="outline" aria-label="Toggle default" size="default">
        默认值
      </Toggle>
      <Toggle variant="outline" aria-label="Toggle large" size="lg">
        大号
      </Toggle>
    </div>
  )
}
