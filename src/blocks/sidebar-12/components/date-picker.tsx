// Adapted from shadcn/ui (MIT), snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
// Original composition retained; HDesign tokens, Chinese copy and Tabler icons.
"use client"

import * as React from "react"
import { Calendar } from "../../ui/calendar"
import {
  SidebarGroup,
  SidebarGroupContent,
} from "../../ui/sidebar"

export function DatePicker() {
  const [date, setDate] = React.useState<Date>()
  return (
    <SidebarGroup className="px-0">
      <SidebarGroupContent>
        <Calendar mode="single" selected={date} onSelect={setDate} className="[&_[role=gridcell]]:w-[33px] [&_[role=gridcell].bg-accent]:bg-sidebar-primary [&_[role=gridcell].bg-accent]:text-sidebar-primary-foreground" />
      </SidebarGroupContent>
    </SidebarGroup>
  )
}
