import * as React from "react"
import { cn } from "../lib/cn"

export function Badge({ className, tone = "neutral", ...props }: React.HTMLAttributes<HTMLSpanElement> & { tone?: "neutral" | "success" | "warning" | "danger" | "info" }) {
  return <span className={cn("abc-badge", `abc-badge-${tone}`, className)} {...props} />
}

