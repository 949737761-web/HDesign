import * as React from "react"
import { cn } from "../lib/cn"

export interface FieldProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: string
  required?: boolean
  hint?: string
  error?: string
  orientation?: "vertical" | "horizontal"
}

export function Field({ label, required, hint, error, orientation = "vertical", className, children, ...props }: FieldProps) {
  return (
    <div className={cn("abc-field", `abc-field-${orientation}`, className)} {...props}>
      {label ? <label className="abc-field-label">{label}{required ? <span className="abc-required" aria-hidden="true">*</span> : null}</label> : null}
      <div className="abc-field-control">{children}</div>
      {error ? <p className="abc-field-error" role="alert">{error}</p> : hint ? <p className="abc-field-hint">{hint}</p> : null}
    </div>
  )
}

