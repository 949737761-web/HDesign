import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../lib/cn"

const toggleGroupItemVariants = cva("hd-toggle-group-item", { variants: { variant: { default: "hd-toggle-default", outline: "hd-toggle-outline", solid: "hd-toggle-solid" }, size: { sm: "hd-toggle-sm", md: "hd-toggle-md", lg: "hd-toggle-lg" } }, defaultVariants: { variant: "default", size: "md" } })
type ToggleGroupContextValue = { type: "single" | "multiple"; value: string | string[]; setValue: (value: string) => void; variant?: VariantProps<typeof toggleGroupItemVariants>["variant"]; size?: VariantProps<typeof toggleGroupItemVariants>["size"]; disabled?: boolean }
const ToggleGroupContext = React.createContext<ToggleGroupContextValue | null>(null)
export interface ToggleGroupProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof toggleGroupItemVariants> { type?: "single" | "multiple"; value?: string | string[]; defaultValue?: string | string[]; onValueChange?: (value: string | string[]) => void; disabled?: boolean }
export const ToggleGroup = React.forwardRef<HTMLDivElement, ToggleGroupProps>(({ className, type = "single", value, defaultValue = type === "multiple" ? [] : "", onValueChange, variant, size, disabled, ...props }, ref) => {
  const [uncontrolled, setUncontrolled] = React.useState<string | string[]>(defaultValue)
  const current = value ?? uncontrolled
  const setValue = (next: string) => { let result: string | string[]; if (type === "multiple") { const values = Array.isArray(current) ? current : []; result = values.includes(next) ? values.filter((item) => item !== next) : [...values, next] } else result = current === next ? "" : next; if (value === undefined) setUncontrolled(result); onValueChange?.(result) }
  return <ToggleGroupContext.Provider value={{ type, value: current, setValue, variant, size, disabled }}><div ref={ref} role="group" data-orientation="horizontal" className={cn("hd-toggle-group", className)} {...props} /></ToggleGroupContext.Provider>
})
ToggleGroup.displayName = "ToggleGroup"
export interface ToggleGroupItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof toggleGroupItemVariants> { value: string }
export const ToggleGroupItem = React.forwardRef<HTMLButtonElement, ToggleGroupItemProps>(({ className, value, variant, size, disabled, onClick, ...props }, ref) => {
  const context = React.useContext(ToggleGroupContext)
  if (!context) throw new Error("ToggleGroupItem must be used within ToggleGroup")
  const active = Array.isArray(context.value) ? context.value.includes(value) : context.value === value
  return <button ref={ref} type="button" aria-pressed={active} data-state={active ? "on" : "off"} disabled={disabled || context.disabled} className={cn(toggleGroupItemVariants({ variant: context.variant ?? variant, size: context.size ?? size }), className)} onClick={(event) => { context.setValue(value); onClick?.(event) }} {...props} />
})
ToggleGroupItem.displayName = "ToggleGroupItem"
export { toggleGroupItemVariants }
