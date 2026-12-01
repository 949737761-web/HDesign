import * as React from "react"
import * as ContextMenuPrimitive from "@radix-ui/react-context-menu"
import { Slot } from "@radix-ui/react-slot"
import { cn } from "../lib/cn"
import { HDesignIcon } from "../icons"

export const ContextMenu = ContextMenuPrimitive.Root
export interface ContextMenuTriggerProps extends React.HTMLAttributes<HTMLDivElement> { asChild?: boolean }
export const ContextMenuTrigger = React.forwardRef<HTMLDivElement, ContextMenuTriggerProps>(({ className, asChild = false, onKeyDown, ...props }, ref) => {
  const Comp = asChild ? Slot : "div"
  return <ContextMenuPrimitive.Trigger asChild><Comp ref={ref} role={asChild ? undefined : "button"} tabIndex={asChild ? undefined : 0} className={cn("hd-context-menu-trigger", className)} onKeyDown={(event) => {
    if ((event.shiftKey && event.key === "F10") || event.key === "ContextMenu") {
      event.preventDefault()
      const rect = event.currentTarget.getBoundingClientRect()
      event.currentTarget.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, clientX: rect.left, clientY: rect.bottom, button: 2 }))
    }
    onKeyDown?.(event)
  }} {...props} /></ContextMenuPrimitive.Trigger>
})
ContextMenuTrigger.displayName = "ContextMenuTrigger"
export const ContextMenuGroup = ContextMenuPrimitive.Group
export const ContextMenuPortal = ContextMenuPrimitive.Portal
export const ContextMenuSub = ContextMenuPrimitive.Sub
export const ContextMenuRadioGroup = ContextMenuPrimitive.RadioGroup

export const ContextMenuSubTrigger = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.SubTrigger>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.SubTrigger> & { inset?: boolean }
>(({ className, inset, children, ...props }, ref) => (
  <ContextMenuPrimitive.SubTrigger ref={ref} className={cn("hd-context-menu-item hd-context-menu-sub-trigger", inset && "hd-dropdown-inset", className)} {...props}>
    {children}
    <HDesignIcon name="chevron-right" size={14} />
  </ContextMenuPrimitive.SubTrigger>
))
ContextMenuSubTrigger.displayName = "ContextMenuSubTrigger"

export const ContextMenuSubContent = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.SubContent>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.SubContent>
>(({ className, sideOffset = 4, ...props }, ref) => (
  <ContextMenuPrimitive.SubContent ref={ref} sideOffset={sideOffset} className={cn("hd-context-menu-content hd-context-menu-sub-content", className)} {...props} />
))
ContextMenuSubContent.displayName = "ContextMenuSubContent"

export const ContextMenuContent = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Content>
>(({ className, ...props }, ref) => (
  <ContextMenuPrimitive.Portal>
    <ContextMenuPrimitive.Content ref={ref} className={cn("hd-context-menu-content", className)} {...props} />
  </ContextMenuPrimitive.Portal>
))
ContextMenuContent.displayName = "ContextMenuContent"

export const ContextMenuItem = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Item> & { inset?: boolean; destructive?: boolean }
>(({ className, inset, destructive, ...props }, ref) => (
  <ContextMenuPrimitive.Item ref={ref} className={cn("hd-context-menu-item", inset && "hd-dropdown-inset", destructive && "hd-context-menu-item-destructive", className)} {...props} />
))
ContextMenuItem.displayName = "ContextMenuItem"

export const ContextMenuCheckboxItem = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.CheckboxItem>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.CheckboxItem>
>(({ className, children, checked, ...props }, ref) => (
  <ContextMenuPrimitive.CheckboxItem ref={ref} checked={checked} className={cn("hd-context-menu-item", className)} {...props}>
    <span className="hd-dropdown-check"><ContextMenuPrimitive.ItemIndicator><HDesignIcon name="check" size={14} /></ContextMenuPrimitive.ItemIndicator></span>
    {children}
  </ContextMenuPrimitive.CheckboxItem>
))
ContextMenuCheckboxItem.displayName = "ContextMenuCheckboxItem"

export const ContextMenuRadioItem = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.RadioItem>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.RadioItem>
>(({ className, children, ...props }, ref) => (
  <ContextMenuPrimitive.RadioItem ref={ref} className={cn("hd-context-menu-item", className)} {...props}>
    <span className="hd-dropdown-check"><ContextMenuPrimitive.ItemIndicator><HDesignIcon name="check" size={14} /></ContextMenuPrimitive.ItemIndicator></span>
    {children}
  </ContextMenuPrimitive.RadioItem>
))
ContextMenuRadioItem.displayName = "ContextMenuRadioItem"

export const ContextMenuLabel = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Label> & { inset?: boolean }
>(({ className, inset, ...props }, ref) => <ContextMenuPrimitive.Label ref={ref} className={cn("hd-context-menu-label", inset && "hd-dropdown-inset", className)} {...props} />)
ContextMenuLabel.displayName = "ContextMenuLabel"

export const ContextMenuSeparator = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Separator>
>(({ className, ...props }, ref) => <ContextMenuPrimitive.Separator ref={ref} className={cn("hd-context-menu-separator", className)} {...props} />)
ContextMenuSeparator.displayName = "ContextMenuSeparator"

export const ContextMenuShortcut = ({ className, ...props }: React.HTMLAttributes<HTMLElement>) => <kbd className={cn("hd-dropdown-shortcut", className)} {...props} />
