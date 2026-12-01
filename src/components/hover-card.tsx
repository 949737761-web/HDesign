import * as React from "react"
import * as HoverCardPrimitive from "@radix-ui/react-hover-card"
import { Slot } from "@radix-ui/react-slot"
import { cn } from "../lib/cn"

export const HoverCard = HoverCardPrimitive.Root
export interface HoverCardTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { asChild?: boolean }
export const HoverCardTrigger = React.forwardRef<HTMLButtonElement, HoverCardTriggerProps>(({ className, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button"
  return <HoverCardPrimitive.Trigger asChild><Comp ref={ref} type={asChild ? undefined : "button"} className={cn("hd-hover-card-trigger", className)} {...props} /></HoverCardPrimitive.Trigger>
})
HoverCardTrigger.displayName = "HoverCardTrigger"

export const HoverCardContent = React.forwardRef<
  React.ElementRef<typeof HoverCardPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof HoverCardPrimitive.Content>
>(({ className, align = "center", sideOffset = 6, ...props }, ref) => (
  <HoverCardPrimitive.Portal>
    <HoverCardPrimitive.Content ref={ref} align={align} sideOffset={sideOffset} className={cn("hd-hover-card-content", className)} {...props} />
  </HoverCardPrimitive.Portal>
))
HoverCardContent.displayName = "HoverCardContent"
