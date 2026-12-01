import * as React from "react"
import * as AccordionPrimitive from "@radix-ui/react-accordion"
import { cn } from "../lib/cn"
import { HDesignIcon } from "../icons"

export const Accordion = AccordionPrimitive.Root
export const AccordionItem = React.forwardRef<React.ElementRef<typeof AccordionPrimitive.Item>, React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>>(({ className, ...props }, ref) => <AccordionPrimitive.Item ref={ref} className={cn("abc-accordion-item", className)} {...props} />)
AccordionItem.displayName = AccordionPrimitive.Item.displayName
export const AccordionTrigger = React.forwardRef<React.ElementRef<typeof AccordionPrimitive.Trigger>, React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>>(({ className, children, ...props }, ref) => <AccordionPrimitive.Header><AccordionPrimitive.Trigger ref={ref} className={cn("abc-accordion-trigger", className)} {...props}><span>{children}</span><HDesignIcon name="chevron-down" className="abc-accordion-chevron" /></AccordionPrimitive.Trigger></AccordionPrimitive.Header>)
AccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName
export const AccordionContent = React.forwardRef<React.ElementRef<typeof AccordionPrimitive.Content>, React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>>(({ className, children, ...props }, ref) => <AccordionPrimitive.Content ref={ref} className={cn("abc-accordion-content", className)} {...props}><div>{children}</div></AccordionPrimitive.Content>)
AccordionContent.displayName = AccordionPrimitive.Content.displayName

