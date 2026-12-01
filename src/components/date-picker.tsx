import * as React from "react"
import { format } from "date-fns"
import { zhCN } from "date-fns/locale"
import { cn } from "../lib/cn"
import { HDesignIcon } from "../icons"
import { Button } from "./button"
import { Calendar } from "./calendar"
import { Popover, PopoverContent, PopoverTrigger } from "./popover"

export interface DatePickerProps {
  value?: Date
  defaultValue?: Date
  onValueChange?: (value: Date | undefined) => void
  placeholder?: string
  disabled?: boolean
  clearable?: boolean
  dateFormat?: string
  className?: string
  "aria-label"?: string
}

export function DatePicker({ value, defaultValue, onValueChange, placeholder = "选择日期", disabled = false, clearable = false, dateFormat = "yyyy年M月d日", className, "aria-label": ariaLabel = "日期选择器" }: DatePickerProps) {
  const [internalValue, setInternalValue] = React.useState<Date | undefined>(defaultValue)
  const [open, setOpen] = React.useState(false)
  const selected = value ?? internalValue

  React.useEffect(() => {
    if (disabled && open) setOpen(false)
  }, [disabled, open])

  const update = (next: Date | undefined) => {
    if (value === undefined) setInternalValue(next)
    onValueChange?.(next)
    if (next) setOpen(false)
  }

  return (
    <div className={cn("abc-date-picker", clearable && "abc-date-picker-has-clear", className)}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant="outline" className={cn("abc-date-picker-trigger", clearable && "has-clear", !selected && "is-placeholder")} disabled={disabled} aria-label={ariaLabel} aria-expanded={open}>
            <HDesignIcon name="calendar" />
            <span>{selected ? format(selected, dateFormat, { locale: zhCN }) : placeholder}</span>
            <HDesignIcon name="chevron-down" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="abc-date-picker-content" align="start">
          <Calendar mode="single" selected={selected} defaultMonth={selected} onSelect={update} initialFocus />
        </PopoverContent>
      </Popover>
      {clearable && selected && !disabled ? <button type="button" className="abc-date-picker-clear" aria-label="清空日期" onClick={() => update(undefined)}><HDesignIcon name="close-circle-filled" /></button> : null}
    </div>
  )
}
