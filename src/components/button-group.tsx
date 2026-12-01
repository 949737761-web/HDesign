import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../lib/cn"

const buttonGroupVariants = cva("hd-button-group", { variants: { orientation: { horizontal: "hd-button-group-horizontal", vertical: "hd-button-group-vertical" } }, defaultVariants: { orientation: "horizontal" } })
export interface ButtonGroupProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof buttonGroupVariants> {}
export const ButtonGroup = React.forwardRef<HTMLDivElement, ButtonGroupProps>(({ className, orientation, ...props }, ref) => <div ref={ref} role="group" data-orientation={orientation} className={cn(buttonGroupVariants({ orientation }), className)} {...props} />)
ButtonGroup.displayName = "ButtonGroup"
export const ButtonGroupText = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => <div className={cn("hd-button-group-text", className)} {...props} />
export const ButtonGroupSeparator = ({ className, orientation = "vertical", ...props }: React.HTMLAttributes<HTMLSpanElement> & { orientation?: "horizontal" | "vertical" }) => <span aria-hidden="true" data-orientation={orientation} className={cn("hd-button-group-separator", className)} {...props} />
export { buttonGroupVariants }
