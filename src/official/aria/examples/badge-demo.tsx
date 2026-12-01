// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
import { Badge } from "../ui/badge"

export default function BadgeDemo() {
  return (
    <div className="flex w-full flex-wrap justify-center gap-2">
      <Badge>徽标</Badge>
      <Badge variant="secondary">次要</Badge>
      <Badge variant="destructive">错误输出</Badge>
      <Badge variant="outline">描边</Badge>
    </div>
  )
}
