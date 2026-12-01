// shadcn/ui MIT; pinned snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d. Adapted imports, Chinese copy, Tabler-only icons.
import { Button } from "../../../ui/button"
import { Card, CardContent } from "../../../ui/card"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "../../../ui/empty"
import { Spinner } from "../../../ui/spinner"

export function SyncingState() {
  return (
    <Card>
      <CardContent className="p-0">
        <Empty className="p-4">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Spinner />
            </EmptyMedia>
            <EmptyTitle>正在同步账户</EmptyTitle>
            <EmptyDescription>
              正在获取最新交易，通常只需几秒钟。
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button variant="outline">取消</Button>
          </EmptyContent>
        </Empty>
      </CardContent>
    </Card>
  )
}
