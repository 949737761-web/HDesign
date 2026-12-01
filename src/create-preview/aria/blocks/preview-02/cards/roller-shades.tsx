// shadcn/ui MIT; pinned snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d. Adapted imports, Chinese copy, Tabler-only icons.
"use client"

import * as React from "react"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../../ui/card"
import { Slider } from "../../../ui/slider"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "../../../ui/toggle-group"

export function RollerShades() {
  const [position, setPosition] = React.useState([50])

  const preset =
    position[0] <= 10 ? "open" : position[0] >= 90 ? "closed" : "half"

  return (
    <Card>
      <CardHeader>
        <CardTitle>客厅</CardTitle>
        <CardDescription>卷帘</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex h-32 flex-col overflow-hidden rounded-lg border bg-muted">
          <div
            className="bg-muted-foreground transition-all duration-300"
            style={{ height: `${position[0]}%` }}
          />
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
            打开
          </span>
          <Slider
            value={position}
            onChange={(value) =>
              setPosition(Array.isArray(value) ? [...value] : [value])
            }
            maxValue={100}
            className="flex-1"
          />
          <span className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
            关闭
          </span>
        </div>
      </CardContent>
      <CardFooter>
        <ToggleGroup
          selectedKeys={[preset]}
          onSelectionChange={(value) => {
            const v = Array.from(value)[0]
            if (v === "open") setPosition([0])
            if (v === "half") setPosition([50])
            if (v === "closed") setPosition([100])
          }}
          variant="outline"
          spacing={1}
          className="w-full"
        >
          <ToggleGroupItem id="open" className="flex-1">
            打开
          </ToggleGroupItem>
          <ToggleGroupItem id="half" className="flex-1">
            半开
          </ToggleGroupItem>
          <ToggleGroupItem id="closed" className="flex-1">
            已关闭
          </ToggleGroupItem>
        </ToggleGroup>
      </CardFooter>
    </Card>
  )
}
