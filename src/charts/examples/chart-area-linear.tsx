// Adapted from shadcn/ui (MIT), snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
"use client"

import { IconTrendingUp as TrendingUp } from "@tabler/icons-react"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../blocks/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "../../blocks/ui/chart"

export const description = "A linear area chart"

const chartData = [
  { month: "1 月", desktop: 186 },
  { month: "2 月", desktop: 305 },
  { month: "3 月", desktop: 237 },
  { month: "4 月", desktop: 73 },
  { month: "5 月", desktop: 209 },
  { month: "6 月", desktop: 214 },
]

const chartConfig = {
  desktop: {
    label: "桌面端",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig

export function ChartAreaLinear() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>面积图 · 直线</CardTitle>
        <CardDescription>
          展示最近 6 个月的访客总数
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <AreaChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" hideLabel />}
            />
            <Area
              dataKey="desktop"
              type="linear"
              fill="var(--color-desktop)"
              fillOpacity={0.4}
              stroke="var(--color-desktop)"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
      <CardFooter>
        <div className="flex w-full items-start gap-2 text-sm">
          <div className="grid gap-2">
            <div className="flex items-center gap-2 leading-none font-medium">
              本月增长 5.2% <TrendingUp className="h-4 w-4" />
            </div>
            <div className="flex items-center gap-2 leading-none text-muted-foreground">
              2024 年 1–6 月
            </div>
          </div>
        </div>
      </CardFooter>
    </Card>
  )
}

export default ChartAreaLinear
