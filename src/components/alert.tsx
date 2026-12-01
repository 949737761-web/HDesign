import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../lib/cn"

const alertVariants = cva("hd-alert", {
  variants: {
    variant: {
      default: "hd-alert-default",
      info: "hd-alert-info",
      success: "hd-alert-success",
      warning: "hd-alert-warning",
      destructive: "hd-alert-destructive",
    },
  },
  defaultVariants: { variant: "default" },
})

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof alertVariants> {}

export const Alert = React.forwardRef<HTMLDivElement, AlertProps>(({ className, variant, role = "alert", ...props }, ref) => (
  <div ref={ref} role={role} data-variant={variant} className={cn(alertVariants({ variant }), className)} {...props} />
))
Alert.displayName = "Alert"

export const AlertTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(({ className, ...props }, ref) => <h3 ref={ref} className={cn("hd-alert-title", className)} {...props} />)
AlertTitle.displayName = "AlertTitle"
export const AlertDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(({ className, ...props }, ref) => <p ref={ref} className={cn("hd-alert-description", className)} {...props} />)
AlertDescription.displayName = "AlertDescription"

export { alertVariants }
