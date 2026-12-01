import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../lib/cn"

const headingVariants = cva("abc-heading", {
  variants: { level: { 1: "abc-heading-1", 2: "abc-heading-2", 3: "abc-heading-3", 4: "abc-heading-4" } },
  defaultVariants: { level: 2 },
})

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement>, VariantProps<typeof headingVariants> {
  as?: "h1" | "h2" | "h3" | "h4"
}

export function Heading({ as, level = 2, className, ...props }: HeadingProps) {
  const Component = as ?? (`h${level}` as "h1" | "h2" | "h3" | "h4")
  return <Component className={cn(headingVariants({ level }), className)} {...props} />
}

const textVariants = cva("abc-text", {
  variants: {
    size: { xs: "abc-text-xs", sm: "abc-text-sm", md: "abc-text-md", lg: "abc-text-lg" },
    tone: { primary: "abc-text-primary", secondary: "abc-text-secondary", tertiary: "abc-text-tertiary", danger: "abc-text-danger" },
    weight: { regular: "abc-text-regular", medium: "abc-text-medium", bold: "abc-text-bold" },
  },
  defaultVariants: { size: "md", tone: "primary", weight: "regular" },
})

export interface TextProps extends React.HTMLAttributes<HTMLParagraphElement>, VariantProps<typeof textVariants> {
  as?: "p" | "span" | "div"
}

export function Text({ as: Component = "p", size, tone, weight, className, ...props }: TextProps) {
  return <Component className={cn(textVariants({ size, tone, weight }), className)} {...props} />
}

export const InlineCode = ({ className, ...props }: React.ComponentProps<"code">) => <code className={cn("abc-inline-code", className)} {...props} />
export const Blockquote = ({ className, ...props }: React.ComponentProps<"blockquote">) => <blockquote className={cn("abc-blockquote", className)} {...props} />
export const TypographyList = ({ className, ...props }: React.ComponentProps<"ul">) => <ul className={cn("abc-typography-list", className)} {...props} />

export { headingVariants, textVariants }
