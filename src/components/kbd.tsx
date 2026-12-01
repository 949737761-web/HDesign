import * as React from "react"
import { cn } from "../lib/cn"

export const Kbd = ({ className, ...props }: React.HTMLAttributes<HTMLElement>) => <kbd className={cn("hd-kbd", className)} {...props} />
export const KbdGroup = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => <span className={cn("hd-kbd-group", className)} {...props} />
