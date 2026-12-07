// shadcn/ui MIT; pinned snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d. Adapted imports, Chinese copy, Tabler-only icons.
"use client"

import { previewNotice } from "../../../../notice"


import { Bar, BarChart, XAxis } from "recharts"

import { Badge } from "../../../ui/badge"
import { Button } from "../../../ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../../ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "../../../ui/chart"
import {
  Item,
  ItemContent,
  ItemDescription,
} from "../../../ui/item"
import { useDesignSystemSearchParams } from "../../../../config"

const chartData = [
  { month: "12 月", amount: 800 },
  { month: "1 月", amount: 1100 },
  { month: "2 月", amount: 900 },
  { month: "3 月", amount: 1300 },
  { month: "4 月", amount: 750 },
  { month: "5 月", amount: 1400 },
]

const chartConfig = {
  amount: {
    label: "贡献",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig

export function ContributionHistory() {
  const [params] = useDesignSystemSearchParams()
  const isRounded = !["lyra", "sera"].includes(params.style)

  return (
    <Card>
      <CardHeader>
        <CardTitle>贡献记录</CardTitle>
        <CardDescription>近 6 个月的活动</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[200px] w-full">
          <BarChart
            accessibilityLayer
            data={chartData}
            margin={{ left: 0, right: 0, top: 8, bottom: 0 }}
          >
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={8}
              axisLine={false}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel className="min-w-40" />}
            />
            <Bar
              dataKey="amount"
              fill="var(--color-amount)"
              radius={isRounded ? [6, 6, 0, 0] : 0}
              maxBarSize={40}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
      <CardContent>
        <div className="grid w-full grid-cols-1 gap-3 md:grid-cols-2">
          <Item variant="muted" className="flex-col items-stretch">
            <ItemContent className="gap-1">
              <ItemDescription className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                即将到来
              </ItemDescription>
              <span className="cn-font-heading text-lg font-semibold">
                2024/05/25
              </span>
              <span className="text-sm text-muted-foreground">
                $1,000 已安排
              </span>
            </ItemContent>
          </Item>
          <Item variant="muted" className="flex-col items-stretch">
            <ItemContent className="gap-1">
              <ItemDescription className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                自动储蓄计划
              </ItemDescription>
              <span className="cn-font-heading text-lg font-semibold">
                加速
              </span>
              <span className="text-sm text-muted-foreground">
                每周重复
              </span>
            </ItemContent>
          </Item>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full" onClick={() => previewNotice("贡献报告", "最近 6 个月合计 $6,250；最高月份为 5 月，$1,400。此处展示当前图表的示例数据。")}>查看完整报告</Button>
      </CardFooter>
    </Card>
  )
}
