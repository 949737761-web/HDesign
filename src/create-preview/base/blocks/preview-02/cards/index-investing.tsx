// shadcn/ui MIT; pinned snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d. Adapted imports, Chinese copy, Tabler-only icons.
import { Button } from "../../../ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../../ui/card"
import { IconPlaceholder } from "../../../../icon-placeholder"

export function IndexInvesting() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>定期定额投资</CardTitle>
        <CardDescription>
          逐步积累资产的投资策略。
        </CardDescription>
      </CardHeader>
      <CardContent>
        <CardDescription className="mt-3 text-sm leading-relaxed style-sera:mt-0">
          <a
            href="#"
            className="underline underline-offset-4 hover:text-primary"
          >
            随着时间推移
          </a>
          ，固定金额投资有助于平滑平均成本：价格低时买入更多份额，价格高时买入更少份额。
        </CardDescription>
      </CardContent>
    </Card>
  )
}
