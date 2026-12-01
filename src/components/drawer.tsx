import * as React from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { cn } from "../lib/cn"
import { HDesignIcon } from "../icons"

export const Drawer = DialogPrimitive.Root
export const DrawerTrigger = DialogPrimitive.Trigger
export const DrawerClose = DialogPrimitive.Close
export const DrawerOverlay = React.forwardRef<React.ElementRef<typeof DialogPrimitive.Overlay>, React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>>(({ className, ...props }, ref) => <DialogPrimitive.Overlay ref={ref} className={cn("abc-drawer-overlay", className)} {...props} />)
DrawerOverlay.displayName = DialogPrimitive.Overlay.displayName
export interface DrawerContentProps extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> { side?: "left" | "right" | "top" | "bottom"; showClose?: boolean }
export const DrawerContent = React.forwardRef<React.ElementRef<typeof DialogPrimitive.Content>, DrawerContentProps>(({ className, children, side = "right", showClose = true, ...props }, ref) => (
  <DialogPrimitive.Portal>
    <DrawerOverlay />
    <DialogPrimitive.Content ref={ref} className={cn("abc-drawer", `abc-drawer-${side}`, className)} {...props}>
      {children}
      {showClose ? <DialogPrimitive.Close className="abc-drawer-close" aria-label="关闭"><HDesignIcon name="close" /></DialogPrimitive.Close> : null}
    </DialogPrimitive.Content>
  </DialogPrimitive.Portal>
))
DrawerContent.displayName = DialogPrimitive.Content.displayName
export const DrawerHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => <div className={cn("abc-drawer-header", className)} {...props} />
export const DrawerBody = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => <div className={cn("abc-drawer-body", className)} {...props} />
export const DrawerFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => <div className={cn("abc-drawer-footer", className)} {...props} />
export const DrawerTitle = React.forwardRef<React.ElementRef<typeof DialogPrimitive.Title>, React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>>(({ className, ...props }, ref) => <DialogPrimitive.Title ref={ref} className={cn("abc-drawer-title", className)} {...props} />)
DrawerTitle.displayName = DialogPrimitive.Title.displayName
export const DrawerDescription = React.forwardRef<React.ElementRef<typeof DialogPrimitive.Description>, React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>>(({ className, ...props }, ref) => <DialogPrimitive.Description ref={ref} className={cn("abc-drawer-description", className)} {...props} />)
DrawerDescription.displayName = DialogPrimitive.Description.displayName

