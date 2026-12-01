import * as React from "react"
import { cn } from "../lib/cn"
import { HDesignIcon } from "../icons"

export const Breadcrumb = ({ className, ...props }: React.HTMLAttributes<HTMLElement>) => <nav aria-label="面包屑" className={cn("hd-breadcrumb", className)} {...props} />
export const BreadcrumbList = React.forwardRef<HTMLOListElement, React.OlHTMLAttributes<HTMLOListElement>>(({ className, ...props }, ref) => <ol ref={ref} className={cn("hd-breadcrumb-list", className)} {...props} />)
BreadcrumbList.displayName = "BreadcrumbList"
export const BreadcrumbItem = ({ className, ...props }: React.LiHTMLAttributes<HTMLLIElement>) => <li className={cn("hd-breadcrumb-item", className)} {...props} />
export const BreadcrumbLink = React.forwardRef<HTMLAnchorElement, React.AnchorHTMLAttributes<HTMLAnchorElement>>(({ className, ...props }, ref) => <a ref={ref} className={cn("hd-breadcrumb-link", className)} {...props} />)
BreadcrumbLink.displayName = "BreadcrumbLink"
export const BreadcrumbPage = ({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) => <span role="link" aria-current="page" aria-disabled="true" className={cn("hd-breadcrumb-page", className)} {...props} />
export const BreadcrumbSeparator = ({ children, className, ...props }: React.LiHTMLAttributes<HTMLLIElement>) => <li role="presentation" aria-hidden="true" className={cn("hd-breadcrumb-separator", className)} {...props}>{children ?? <HDesignIcon name="chevron-right" size={14} />}</li>
export const BreadcrumbEllipsis = ({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) => <span role="presentation" aria-hidden="true" className={cn("hd-breadcrumb-ellipsis", className)} {...props}>•••</span>
