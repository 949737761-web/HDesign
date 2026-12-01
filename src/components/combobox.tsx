import * as React from "react"
import { cn } from "../lib/cn"
import { HDesignIcon } from "../icons"
import { Button } from "./button"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "./command"
import { Popover, PopoverContent, PopoverTrigger } from "./popover"

export interface ComboboxOption {
  value: string
  label: string
  disabled?: boolean
  keywords?: string[]
}

export interface ComboboxProps {
  options: ComboboxOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  searchPlaceholder?: string
  emptyText?: string
  disabled?: boolean
  clearable?: boolean
  className?: string
}

export function Combobox({ options, value, defaultValue = "", onValueChange, placeholder = "请选择", searchPlaceholder = "搜索选项", emptyText = "没有匹配选项", disabled = false, clearable = false, className }: ComboboxProps) {
  const [open, setOpen] = React.useState(false)
  const [internalValue, setInternalValue] = React.useState(defaultValue)
  const selectedValue = value ?? internalValue
  const selected = options.find((option) => option.value === selectedValue)

  const update = (next: string) => {
    if (value === undefined) setInternalValue(next)
    onValueChange?.(next)
    setOpen(false)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" role="combobox" aria-expanded={open} disabled={disabled} className={cn("abc-combobox-trigger", className)}>
          <span className={selected ? undefined : "is-placeholder"}>{selected?.label ?? placeholder}</span>
          <HDesignIcon name="chevron-down" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="abc-combobox-content" align="start">
        <Command>
          <CommandInput placeholder={searchPlaceholder} />
          <CommandList>
            <CommandEmpty>{emptyText}</CommandEmpty>
            <CommandGroup>
              {clearable && selected ? <CommandItem value="__clear__" onSelect={() => update("")}><HDesignIcon name="close-circle-filled" />清空选择</CommandItem> : null}
              {options.map((option) => <CommandItem key={option.value} value={[option.label, option.value, ...(option.keywords ?? [])].join(" ")} disabled={option.disabled} onSelect={() => update(option.value)}><HDesignIcon name="check" className={cn("abc-combobox-check", selectedValue !== option.value && "is-hidden")} /><span>{option.label}</span></CommandItem>)}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
