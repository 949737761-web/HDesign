import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../lib/cn"

const toggleVariants = cva("hd-toggle", { variants: { variant: { default: "hd-toggle-default", outline: "hd-toggle-outline", solid: "hd-toggle-solid" }, size: { sm: "hd-toggle-sm", md: "hd-toggle-md", lg: "hd-toggle-lg" } }, defaultVariants: { variant: "default", size: "md" } })
export interface ToggleProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange">, VariantProps<typeof toggleVariants> { pressed?: boolean; defaultPressed?: boolean; onPressedChange?: (pressed: boolean) => void }
export const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(({ className, variant, size, pressed, defaultPressed = false, onPressedChange, onClick, disabled, ...props }, ref) => {
  const [uncontrolled, setUncontrolled] = React.useState(defaultPressed)
  const isPressed = pressed ?? uncontrolled
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => { if (pressed === undefined) setUncontrolled((value) => !value); onPressedChange?.(!isPressed); onClick?.(event) }
  return <button ref={ref} type="button" aria-pressed={isPressed} data-state={isPressed ? "on" : "off"} disabled={disabled} className={cn(toggleVariants({ variant, size }), className)} onClick={handleClick} {...props} />
})
Toggle.displayName = "Toggle"
export { toggleVariants }
