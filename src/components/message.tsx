import * as React from "react"
import { cn } from "../lib/cn"

export const MessageGroup = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => <div className={cn("hd-message-group", className)} {...props} />
export const Message = ({ className, align = "start", variant = "default", ...props }: React.HTMLAttributes<HTMLDivElement> & { align?: "start" | "end"; variant?: "default" | "ghost" }) => <div data-align={align} data-variant={variant} className={cn("hd-message", `hd-message-${align}`, className)} {...props} />
export const MessageAvatar = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => <div className={cn("hd-message-avatar", className)} {...props} />
export const MessageContent = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => <div className={cn("hd-message-content", className)} {...props} />
export const MessageHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => <div className={cn("hd-message-header", className)} {...props} />
export const MessageFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => <div className={cn("hd-message-footer", className)} {...props} />
