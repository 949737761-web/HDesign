import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../lib/cn"

const markerVariants = cva("hd-marker", { variants: { variant: { default: "hd-marker-default", separator: "hd-marker-separator", border: "hd-marker-border" } }, defaultVariants: { variant: "default" } })
export interface MarkerProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof markerVariants> {}
export const Marker = React.forwardRef<HTMLDivElement, MarkerProps>(({ className, variant, ...props }, ref) => <div ref={ref} data-variant={variant} className={cn(markerVariants({ variant }), className)} {...props} />)
Marker.displayName = "Marker"
export const MarkerIcon = ({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) => <span aria-hidden="true" className={cn("hd-marker-icon", className)} {...props} />
export const MarkerContent = ({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) => <span className={cn("hd-marker-content", className)} {...props} />
export { markerVariants }
