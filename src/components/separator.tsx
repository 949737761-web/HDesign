import * as React from "react"
import { cn } from "../lib/cn"

export interface SeparatorProps extends React.HTMLAttributes<HTMLDivElement> { orientation?: "horizontal" | "vertical"; decorative?: boolean }
export const Separator = React.forwardRef<HTMLDivElement, SeparatorProps>(({ className, orientation = "horizontal", decorative = true, ...props }, ref) => <div ref={ref} role={decorative ? "none" : "separator"} aria-orientation={decorative ? undefined : orientation} data-orientation={orientation} className={cn("hd-separator", `hd-separator-${orientation}`, className)} {...props} />)
Separator.displayName = "Separator"
