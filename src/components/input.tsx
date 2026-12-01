import * as React from "react"
import { cn } from "../lib/cn"
import { HDesignIcon, type HDesignIconName } from "../icons"

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  size?: "sm" | "md" | "lg"
  leadingIcon?: HDesignIconName
  trailingIcon?: HDesignIconName
  /** Class name applied to the native input element rather than the outer control. */
  inputClassName?: string
  /** Accessible name for the trailing action when it is interactive. */
  trailingIconAriaLabel?: string
  onTrailingIconClick?: () => void
  error?: boolean
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, inputClassName, size = "md", leadingIcon, trailingIcon, trailingIconAriaLabel, onTrailingIconClick, error, ...props }, ref) => (
    <div className={cn("abc-input-wrap", `abc-input-${size}`, error && "abc-input-error", className)}>
      {leadingIcon ? <HDesignIcon name={leadingIcon} className="abc-input-icon abc-input-leading" /> : null}
      <input ref={ref} className={cn("abc-input", inputClassName)} aria-invalid={error || undefined} {...props} />
      {trailingIcon ? (
        <button type="button" className="abc-input-icon-button" onClick={onTrailingIconClick} tabIndex={onTrailingIconClick ? 0 : -1} aria-label={trailingIconAriaLabel ?? "输入框操作"}>
          <HDesignIcon name={trailingIcon} className="abc-input-icon" />
        </button>
      ) : null}
    </div>
  ),
)
Input.displayName = "Input"

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement> & { error?: boolean }>(
  ({ className, error, ...props }, ref) => <textarea ref={ref} className={cn("abc-textarea", error && "abc-input-error", className)} aria-invalid={error || undefined} {...props} />,
)
Textarea.displayName = "Textarea"

