import * as React from "react"
import { cn } from "../lib/cn"

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> { animated?: boolean }
export const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(({ className, animated = true, ...props }, ref) => <div ref={ref} aria-hidden="true" data-animated={animated || undefined} className={cn("hd-skeleton", animated && "hd-skeleton-animated", className)} {...props} />)
Skeleton.displayName = "Skeleton"
