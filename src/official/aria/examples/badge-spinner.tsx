// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
import { Badge } from "../ui/badge"
import { Spinner } from "../ui/spinner"

export function BadgeWithSpinner() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge variant="destructive">
        <Spinner data-icon="inline-start" />
        正在删除
      </Badge>
      <Badge variant="secondary">
        正在生成
        <Spinner data-icon="inline-end" />
      </Badge>
    </div>
  )
}
