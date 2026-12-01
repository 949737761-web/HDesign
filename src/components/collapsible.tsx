import * as React from "react"
import * as CollapsiblePrimitive from "@radix-ui/react-collapsible"
import { cn } from "../lib/cn"

export const Collapsible = CollapsiblePrimitive.Root
export const CollapsibleTrigger = React.forwardRef<React.ElementRef<typeof CollapsiblePrimitive.Trigger>, React.ComponentPropsWithoutRef<typeof CollapsiblePrimitive.Trigger>>(({ className, ...props }, ref) => <CollapsiblePrimitive.Trigger ref={ref} className={cn("hd-collapsible-trigger", className)} {...props} />)
CollapsibleTrigger.displayName = "CollapsibleTrigger"
export const CollapsibleContent = React.forwardRef<React.ElementRef<typeof CollapsiblePrimitive.Content>, React.ComponentPropsWithoutRef<typeof CollapsiblePrimitive.Content>>(({ className, ...props }, ref) => <CollapsiblePrimitive.Content ref={ref} className={cn("hd-collapsible-content", className)} {...props} />)
CollapsibleContent.displayName = "CollapsibleContent"
