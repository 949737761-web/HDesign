// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
import { Badge } from "../ui/badge"

export function BadgeVariants() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge>默认值</Badge>
      <Badge variant="secondary">次要</Badge>
      <Badge variant="destructive">错误输出</Badge>
      <Badge variant="outline">描边</Badge>
      <Badge variant="ghost">幽灵</Badge>
    </div>
  )
}
