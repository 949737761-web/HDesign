import * as React from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../lib/cn"
import { HDesignIcon } from "../icons"
import { Button, type ButtonProps } from "./button"

export const AlertDialog = DialogPrimitive.Root
export const AlertDialogTrigger = DialogPrimitive.Trigger
export const AlertDialogClose = DialogPrimitive.Close
export const AlertDialogPortal = DialogPrimitive.Portal

export const AlertDialogOverlay = React.forwardRef<React.ElementRef<typeof DialogPrimitive.Overlay>, React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>>(({ className, ...props }, ref) => <DialogPrimitive.Overlay ref={ref} className={cn("hd-alert-dialog-overlay", className)} {...props} />)
AlertDialogOverlay.displayName = "AlertDialogOverlay"

const contentVariants = cva("hd-alert-dialog-content", { variants: { size: { sm: "hd-alert-dialog-content-sm", default: "hd-alert-dialog-content-default" } }, defaultVariants: { size: "default" } })
export interface AlertDialogContentProps extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>, VariantProps<typeof contentVariants> { showClose?: boolean }
export const AlertDialogContent = React.forwardRef<React.ElementRef<typeof DialogPrimitive.Content>, AlertDialogContentProps>(({ className, children, size, showClose = false, ...props }, ref) => (
  <DialogPrimitive.Portal><AlertDialogOverlay /><DialogPrimitive.Content ref={ref} className={cn(contentVariants({ size }), className)} {...props}>{children}{showClose ? <DialogPrimitive.Close className="hd-alert-dialog-close" aria-label="关闭"><HDesignIcon name="close" size={16} /></DialogPrimitive.Close> : null}</DialogPrimitive.Content></DialogPrimitive.Portal>
))
AlertDialogContent.displayName = "AlertDialogContent"
export const AlertDialogHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => <div className={cn("hd-alert-dialog-header", className)} {...props} />
export const AlertDialogFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => <div className={cn("hd-alert-dialog-footer", className)} {...props} />
export const AlertDialogTitle = React.forwardRef<React.ElementRef<typeof DialogPrimitive.Title>, React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>>(({ className, ...props }, ref) => <DialogPrimitive.Title ref={ref} className={cn("hd-alert-dialog-title", className)} {...props} />)
AlertDialogTitle.displayName = "AlertDialogTitle"
export const AlertDialogDescription = React.forwardRef<React.ElementRef<typeof DialogPrimitive.Description>, React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>>(({ className, ...props }, ref) => <DialogPrimitive.Description ref={ref} className={cn("hd-alert-dialog-description", className)} {...props} />)
AlertDialogDescription.displayName = "AlertDialogDescription"
export const AlertDialogMedia = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => <div className={cn("hd-alert-dialog-media", className)} {...props} />

export const AlertDialogAction = React.forwardRef<HTMLButtonElement, React.ComponentPropsWithoutRef<typeof DialogPrimitive.Close> & Pick<ButtonProps, "variant" | "size">>(({ className, variant = "danger", size = "sm", ...props }, ref) => <Button ref={ref} variant={variant} size={size} asChild><DialogPrimitive.Close ref={ref} className={className} {...props} /></Button>)
AlertDialogAction.displayName = "AlertDialogAction"
export const AlertDialogCancel = React.forwardRef<HTMLButtonElement, React.ComponentPropsWithoutRef<typeof DialogPrimitive.Close> & Pick<ButtonProps, "variant" | "size">>(({ className, variant = "outline", size = "sm", ...props }, ref) => <Button ref={ref} variant={variant} size={size} asChild><DialogPrimitive.Close ref={ref} className={className} {...props} /></Button>)
AlertDialogCancel.displayName = "AlertDialogCancel"

export { contentVariants as alertDialogContentVariants }
