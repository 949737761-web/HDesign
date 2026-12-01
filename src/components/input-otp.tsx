import * as React from "react"
import { OTPInput, OTPInputContext } from "input-otp"
import { cn } from "../lib/cn"

export type InputOTPProps = React.ComponentProps<typeof OTPInput> & {
  containerClassName?: string
  error?: boolean
}

export function InputOTP({ className, containerClassName, error = false, ...props }: InputOTPProps) {
  return <OTPInput className={cn("abc-input-otp", className)} containerClassName={cn("abc-input-otp-container", error && "abc-input-otp-error", containerClassName)} aria-invalid={error || undefined} {...props} />
}

export function InputOTPGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("abc-input-otp-group", className)} {...props} />
}

export function InputOTPSlot({ index, className, ...props }: React.ComponentProps<"div"> & { index: number }) {
  const context = React.useContext(OTPInputContext)
  const { char, hasFakeCaret, isActive } = context?.slots[index] ?? {}
  return <div className={cn("abc-input-otp-slot", className)} data-active={isActive || undefined} {...props}>{char}{hasFakeCaret ? <span className="abc-input-otp-caret" aria-hidden="true" /> : null}</div>
}

export function InputOTPSeparator({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("abc-input-otp-separator", className)} role="separator" {...props}>-</div>
}
