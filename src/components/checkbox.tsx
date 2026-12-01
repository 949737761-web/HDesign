import * as React from "react"
import * as CheckboxPrimitive from "@radix-ui/react-checkbox"
import { cn } from "../lib/cn"
import { HDesignIcon } from "../icons"

export const Checkbox = React.forwardRef<React.ElementRef<typeof CheckboxPrimitive.Root>, React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>>(({ className, ...props }, ref) => (
  <CheckboxPrimitive.Root ref={ref} className={cn("abc-checkbox", className)} {...props}><CheckboxPrimitive.Indicator><HDesignIcon name="check" size={14} /></CheckboxPrimitive.Indicator></CheckboxPrimitive.Root>
))
Checkbox.displayName = CheckboxPrimitive.Root.displayName

export function CheckboxField({ id, label, description, className, ...props }: React.ComponentPropsWithoutRef<typeof Checkbox> & { label: React.ReactNode; description?: React.ReactNode; id?: string; className?: string }) {
  return <label className={cn("abc-check-field", className)} htmlFor={id}><Checkbox id={id} {...props} /><span><strong>{label}</strong>{description ? <small>{description}</small> : null}</span></label>
}

