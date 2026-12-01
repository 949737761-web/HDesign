import * as React from "react"
import * as RadioPrimitive from "@radix-ui/react-radio-group"
import { cn } from "../lib/cn"

export const RadioGroup = React.forwardRef<React.ElementRef<typeof RadioPrimitive.Root>, React.ComponentPropsWithoutRef<typeof RadioPrimitive.Root>>(({ className, ...props }, ref) => <RadioPrimitive.Root ref={ref} className={cn("abc-radio-group", className)} {...props} />)
RadioGroup.displayName = RadioPrimitive.Root.displayName
export const Radio = React.forwardRef<React.ElementRef<typeof RadioPrimitive.Item>, React.ComponentPropsWithoutRef<typeof RadioPrimitive.Item>>(({ className, children, ...props }, ref) => <RadioPrimitive.Item ref={ref} className={cn("abc-radio", className)} {...props}><RadioPrimitive.Indicator className="abc-radio-indicator" />{children}</RadioPrimitive.Item>)
Radio.displayName = RadioPrimitive.Item.displayName
export function RadioField({ id, label, className, ...props }: React.ComponentPropsWithoutRef<typeof Radio> & { id?: string; label: React.ReactNode; className?: string }) { return <label className={cn("abc-radio-field", className)} htmlFor={id}><Radio id={id} {...props} /><span>{label}</span></label> }

