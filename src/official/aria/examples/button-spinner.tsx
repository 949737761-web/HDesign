// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
import { Button } from "../ui/button"
import { Spinner } from "../ui/spinner"

export default function ButtonLoading() {
  return (
    <div className="flex gap-2">
      <Button variant="outline" isDisabled>
        <Spinner data-icon="inline-start" />
        正在生成
      </Button>
      <Button variant="secondary" isDisabled>
        正在下载
        <Spinner data-icon="inline-start" />
      </Button>
    </div>
  )
}
