import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../lib/cn"

const itemVariants = cva("hd-item", { variants: { variant: { default: "hd-item-default", outline: "hd-item-outline", muted: "hd-item-muted" }, size: { sm: "hd-item-sm", default: "hd-item-default-size" } }, defaultVariants: { variant: "default", size: "default" } })
export interface ItemProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof itemVariants> { asChild?: boolean }
export const Item = React.forwardRef<HTMLDivElement, ItemProps>(({ className, variant, size, ...props }, ref) => <div ref={ref} data-variant={variant} data-size={size} className={cn(itemVariants({ variant, size }), className)} {...props} />)
Item.displayName = "Item"
export const ItemGroup = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => <div role="list" className={cn("hd-item-group", className)} {...props} />
export const ItemSeparator = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => <div role="separator" className={cn("hd-item-separator", className)} {...props} />
export const ItemMedia = ({ className, variant = "default", ...props }: React.HTMLAttributes<HTMLDivElement> & { variant?: "default" | "icon" | "image" }) => <div data-variant={variant} className={cn("hd-item-media", `hd-item-media-${variant}`, className)} {...props} />
export const ItemContent = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => <div className={cn("hd-item-content", className)} {...props} />
export const ItemTitle = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => <div className={cn("hd-item-title", className)} {...props} />
export const ItemDescription = ({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => <p className={cn("hd-item-description", className)} {...props} />
export const ItemActions = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => <div className={cn("hd-item-actions", className)} {...props} />
export const ItemHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => <div className={cn("hd-item-header", className)} {...props} />
export const ItemFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => <div className={cn("hd-item-footer", className)} {...props} />
export { itemVariants }
