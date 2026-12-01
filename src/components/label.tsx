import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../lib/cn"

const labelVariants = cva("hd-label", { variants: { required: { true: "hd-label-required", false: "" } }, defaultVariants: { required: false } })
export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement>, VariantProps<typeof labelVariants> { required?: boolean }
export const Label = React.forwardRef<HTMLLabelElement, LabelProps>(({ className, required, children, ...props }, ref) => <label ref={ref} className={cn(labelVariants({ required }), className)} {...props}>{children}{required ? <span aria-hidden="true" className="hd-label-asterisk">*</span> : null}</label>)
Label.displayName = "Label"
export { labelVariants }
