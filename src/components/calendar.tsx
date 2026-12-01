import * as React from "react"
import { DayPicker, getDefaultClassNames, type DayButton } from "react-day-picker"
import { zhCN } from "date-fns/locale"
import { cn } from "../lib/cn"
import { HDesignIcon } from "../icons"
import { Button } from "./button"

export type CalendarProps = React.ComponentProps<typeof DayPicker>

export function Calendar({ className, classNames, showOutsideDays = true, locale = zhCN, components, labels, ...props }: CalendarProps) {
  const defaults = getDefaultClassNames()

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      locale={locale}
      labels={{
        labelPrevious: () => "上个月",
        labelNext: () => "下个月",
        labelMonthDropdown: () => "选择月份",
        labelYearDropdown: () => "选择年份",
        ...labels,
      }}
      className={cn("abc-calendar", className)}
      classNames={{
        root: cn("abc-calendar-root", defaults.root),
        months: cn("abc-calendar-months", defaults.months),
        month: cn("abc-calendar-month", defaults.month),
        month_caption: cn("abc-calendar-caption", defaults.month_caption),
        caption_label: cn("abc-calendar-caption-label", defaults.caption_label),
        nav: cn("abc-calendar-nav", defaults.nav),
        button_previous: cn("abc-calendar-nav-button", defaults.button_previous),
        button_next: cn("abc-calendar-nav-button", defaults.button_next),
        month_grid: cn("abc-calendar-grid", defaults.month_grid),
        weekdays: cn("abc-calendar-weekdays", defaults.weekdays),
        weekday: cn("abc-calendar-weekday", defaults.weekday),
        week: cn("abc-calendar-week", defaults.week),
        day: cn("abc-calendar-day", defaults.day),
        today: cn("abc-calendar-today", defaults.today),
        outside: cn("abc-calendar-outside", defaults.outside),
        disabled: cn("abc-calendar-disabled", defaults.disabled),
        range_start: cn("abc-calendar-range-start", defaults.range_start),
        range_middle: cn("abc-calendar-range-middle", defaults.range_middle),
        range_end: cn("abc-calendar-range-end", defaults.range_end),
        hidden: cn("abc-calendar-hidden", defaults.hidden),
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation, ...iconProps }) => (
          <HDesignIcon
            name={orientation === "left" ? "chevron-left" : orientation === "right" ? "chevron-right" : "chevron-down"}
            size={16}
            {...iconProps}
          />
        ),
        DayButton: CalendarDayButton,
        ...components,
      }}
      {...props}
    />
  )
}

export function CalendarDayButton({ className, day, modifiers, ...props }: React.ComponentProps<typeof DayButton>) {
  const ref = React.useRef<HTMLButtonElement>(null)
  React.useEffect(() => {
    if (modifiers.focused) ref.current?.focus()
  }, [modifiers.focused])

  return (
    <Button
      ref={ref}
      variant="ghost"
      size="icon"
      className={cn("abc-calendar-day-button", className)}
      data-selected-single={modifiers.selected && !modifiers.range_start && !modifiers.range_end && !modifiers.range_middle}
      data-range-start={modifiers.range_start || undefined}
      data-range-middle={modifiers.range_middle || undefined}
      data-range-end={modifiers.range_end || undefined}
      {...props}
    />
  )
}
