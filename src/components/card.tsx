import * as React from "react"
import { cn } from "../lib/cn"

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) { return <section className={cn("abc-card", className)} {...props} /> }
export function CardHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) { return <header className={cn("abc-card-header", className)} {...props} /> }
export function CardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) { return <h2 className={cn("abc-card-title", className)} {...props} /> }
export function CardContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) { return <div className={cn("abc-card-content", className)} {...props} /> }

