// shadcn/ui MIT; pinned snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d. Adapted imports, Chinese copy, Tabler-only icons.
"use client"

import * as React from "react"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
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
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "../../../ui/combobox"
import { Field, FieldGroup, FieldLabel } from "../../../ui/field"
import { Separator } from "../../../ui/separator"

const TICKERS = ["VOO", "VIG", "AAPL", "MSFT", "GOOGL", "AMZN", "TSLA"]

const CHART_DATA: Record<string, { month: string; price: number }[]> = {
  VOO: [
    { month: "1 月", price: 412 },
    { month: "2 月", price: 438 },
    { month: "3 月", price: 395 },
    { month: "4 月", price: 450 },
    { month: "5 月", price: 420 },
    { month: "6 月", price: 462 },
  ],
  AAPL: [
    { month: "1 月", price: 185 },
    { month: "2 月", price: 210 },
    { month: "3 月", price: 172 },
    { month: "4 月", price: 198 },
    { month: "5 月", price: 178 },
    { month: "6 月", price: 215 },
  ],
}

const DEFAULT_DATA = [
  { month: "1 月", price: 100 },
  { month: "2 月", price: 118 },
  { month: "3 月", price: 95 },
  { month: "4 月", price: 125 },
  { month: "5 月", price: 108 },
  { month: "6 月", price: 130 },
]

const chartConfig = {
  price: {
    label: "价格",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig

export function StockPerformance() {
  const [ticker, setTicker] = React.useState("VOO")

  const data = CHART_DATA[ticker] ?? DEFAULT_DATA

  return (
    <Card>
      <CardHeader>
        <CardTitle>股票表现</CardTitle>
        <CardDescription>最近 6 个月的价格走势。</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="ticker-select">股票代码</FieldLabel>
            <Combobox
              items={TICKERS}
              value={ticker}
              onValueChange={(value) => {
                if (value !== null) setTicker(value)
              }}
            >
              <ComboboxInput
                id="ticker-select"
                placeholder="Search ticker..."
              />
              <ComboboxContent>
                <ComboboxEmpty>未找到股票代码。</ComboboxEmpty>
                <ComboboxList>
                  {(item) => (
                    <ComboboxItem key={item} value={item}>
                      {item}
                    </ComboboxItem>
                  )}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          </Field>
        </FieldGroup>
        <Separator className="style-sera:hidden" />
        <ChartContainer config={chartConfig} className="h-[200px] w-full">
          <AreaChart
            accessibilityLayer
            data={data}
            margin={{ left: 0, right: 0, top: 8, bottom: 0 }}
          >
            <defs>
              <linearGradient id="fillPrice" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="var(--color-price)"
                  stopOpacity={0.3}
                />
                <stop
                  offset="100%"
                  stopColor="var(--color-price)"
                  stopOpacity={0.05}
                />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Area
              type="monotone"
              dataKey="price"
              stroke="var(--color-price)"
              strokeWidth={2}
              fill="url(#fillPrice)"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
