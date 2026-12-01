import * as React from "react"
import { cn } from "../lib/cn"

export interface AspectRatioProps extends React.HTMLAttributes<HTMLDivElement> { ratio?: number }
export const AspectRatio = React.forwardRef<HTMLDivElement, AspectRatioProps>(({ className, ratio = 1, style, ...props }, ref) => <div ref={ref} className={cn("hd-aspect-ratio", className)} style={{ aspectRatio: ratio, ...style }} {...props} />)
AspectRatio.displayName = "AspectRatio"
