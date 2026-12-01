import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "@radix-ui/react-slot"
import { cn } from "../lib/cn"

const buttonVariants = cva("abc-button", {
  variants: {
    variant: {
      primary: "abc-button-primary",
      secondary: "abc-button-secondary",
      outline: "abc-button-outline",
      ghost: "abc-button-ghost",
      danger: "abc-button-danger",
      link: "abc-button-link",
    },
    size: {
      sm: "abc-button-sm",
      md: "abc-button-md",
      lg: "abc-button-lg",
      icon: "abc-button-icon",
    },
  },
  defaultVariants: { variant: "primary", size: "md" },
})

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean
  asChild?: boolean
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, loading = false, disabled, asChild = false, children, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    const content = asChild ? children : <>{loading ? <span className="abc-spinner" aria-hidden="true" /> : null}<span className="abc-button-content">{children}</span></>
    return <Comp
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >{content}</Comp>
  },
)
Button.displayName = "Button"

export { buttonVariants }

