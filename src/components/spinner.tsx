import * as React from "react"
import { cn } from "../lib/cn"
import { HDesignIcon } from "../icons"

export interface SpinnerProps extends React.HTMLAttributes<HTMLSpanElement> { size?: "sm" | "md" | "lg"; label?: string }
export const Spinner = React.forwardRef<HTMLSpanElement, SpinnerProps>(({ className, size = "md", label = "加载中", ...props }, ref) => <span ref={ref} role="status" aria-label={label} data-size={size} className={cn("hd-spinner", `hd-spinner-${size}`, className)} {...props}><HDesignIcon name="loading" size={size === "sm" ? 14 : size === "lg" ? 24 : 18} /></span>)
Spinner.displayName = "Spinner"
