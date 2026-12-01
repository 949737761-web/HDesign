// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
"use client"

import * as React from "react"
import { getLocalTimeZone, type CalendarDate } from "@internationalized/date"
import { IconChevronDown as ChevronDownIcon } from "@tabler/icons-react"

import { Button } from "../ui/button"
import { Calendar } from "../ui/calendar"
import { Popover, PopoverTrigger } from "../ui/popover"

export function DatePickerDemo() {
  const [date, setDate] = React.useState<CalendarDate | null>(null)

  return (
    <PopoverTrigger>
      <Button
        variant={"outline"}
        data-empty={!date}
        className="w-[212px] justify-between text-left font-normal data-[empty=true]:text-muted-foreground"
      >
        {date ? (
          date
            .toDate(getLocalTimeZone())
            .toLocaleDateString("zh-CN", { dateStyle: "long" })
        ) : (
          <span>选择日期</span>
        )}
        <ChevronDownIcon data-icon="inline-end" />
      </Button>
      <Popover className="w-auto p-0" placement="bottom start">
        <Calendar value={date} onChange={setDate} />
      </Popover>
    </PopoverTrigger>
  )
}
