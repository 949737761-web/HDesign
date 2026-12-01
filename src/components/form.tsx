import * as React from "react"
import { cn } from "../lib/cn"

export interface FormProps extends React.FormHTMLAttributes<HTMLFormElement> {
  /** Locks submit controls while an async submit is in flight. */
  loading?: boolean
}

/**
 * A small, dependency-free form primitive. It intentionally mirrors the
 * composable shape used by shadcn/ui while leaving validation ownership to
 * the application or its preferred form library.
 */
export const Form = React.forwardRef<HTMLFormElement, FormProps>(
  ({ className, loading = false, onSubmit, ...props }, ref) => {
    const handleSubmit: React.FormEventHandler<HTMLFormElement> = (event) => {
      if (loading) {
        event.preventDefault()
        return
      }
      ;(onSubmit as React.FormEventHandler<HTMLFormElement> | undefined)?.(event)
    }

    return <form ref={ref} className={cn("hd-form", className)} aria-busy={loading || undefined} onSubmit={handleSubmit} {...props} />
  },
)
Form.displayName = "Form"

export interface FormItemProps extends React.HTMLAttributes<HTMLDivElement> {
  invalid?: boolean
}

export const FormItem = React.forwardRef<HTMLDivElement, FormItemProps>(({ className, invalid = false, ...props }, ref) => (
  <div ref={ref} data-invalid={invalid || undefined} className={cn("hd-form-item", className)} {...props} />
))
FormItem.displayName = "FormItem"

export const FormLabel = React.forwardRef<HTMLLabelElement, React.LabelHTMLAttributes<HTMLLabelElement>>(({ className, ...props }, ref) => (
  <label ref={ref} className={cn("hd-form-label", className)} {...props} />
))
FormLabel.displayName = "FormLabel"

export const FormControl = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("hd-form-control", className)} {...props} />
))
FormControl.displayName = "FormControl"

export const FormDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(({ className, ...props }, ref) => (
  <p ref={ref} className={cn("hd-form-description", className)} {...props} />
))
FormDescription.displayName = "FormDescription"

export const FormMessage = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(({ className, ...props }, ref) => (
  <p ref={ref} role="alert" className={cn("hd-form-message", className)} {...props} />
))
FormMessage.displayName = "FormMessage"
