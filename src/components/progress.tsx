import * as React from "react"
import * as ProgressPrimitive from "@radix-ui/react-progress"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../lib/cn"

const progressVariants = cva("abc-progress", {
  variants: {
    tone: {
      primary: "abc-progress-primary",
      success: "abc-progress-success",
      warning: "abc-progress-warning",
      danger: "abc-progress-danger",
    },
    size: {
      sm: "abc-progress-sm",
      md: "abc-progress-md",
      lg: "abc-progress-lg",
    },
  },
  defaultVariants: { tone: "primary", size: "md" },
})

export interface ProgressProps
  extends React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root>,
    VariantProps<typeof progressVariants> {
  indeterminate?: boolean
}

export const Progress = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  ProgressProps
>(({ className, value = 0, tone, size, indeterminate = false, ...props }, ref) => {
  const normalized = Math.min(100, Math.max(0, value ?? 0))

  return (
    <ProgressPrimitive.Root
      ref={ref}
      className={cn(progressVariants({ tone, size }), className)}
      value={indeterminate ? null : normalized}
      data-indeterminate={indeterminate || undefined}
      {...props}
    >
      <ProgressPrimitive.Indicator
        className="abc-progress-indicator"
        style={indeterminate ? undefined : { transform: `translateX(-${100 - normalized}%)` }}
      />
    </ProgressPrimitive.Root>
  )
})
Progress.displayName = ProgressPrimitive.Root.displayName

export { progressVariants }
