// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
import {
  ToggleGroup,
  ToggleGroupItem,
} from "../ui/toggle-group"

export function ToggleGroupSizes() {
  return (
    <div className="flex flex-col gap-4">
      <ToggleGroup type="single" size="sm" defaultValue="top" variant="outline">
        <ToggleGroupItem value="top" aria-label="顶部打开">
          顶部
        </ToggleGroupItem>
        <ToggleGroupItem value="bottom" aria-label="底部打开">
          底部
        </ToggleGroupItem>
        <ToggleGroupItem value="left" aria-label="左侧打开">
          左侧
        </ToggleGroupItem>
        <ToggleGroupItem value="right" aria-label="右侧打开">
          右侧
        </ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup type="single" defaultValue="top" variant="outline">
        <ToggleGroupItem value="top" aria-label="顶部打开">
          顶部
        </ToggleGroupItem>
        <ToggleGroupItem value="bottom" aria-label="底部打开">
          底部
        </ToggleGroupItem>
        <ToggleGroupItem value="left" aria-label="左侧打开">
          左侧
        </ToggleGroupItem>
        <ToggleGroupItem value="right" aria-label="右侧打开">
          右侧
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  )
}
