import * as React from "react"
import { Toaster as Sonner, toast, type ToasterProps } from "sonner"
import { HDesignIcon } from "../icons"
import { cn } from "../lib/cn"

export function Toaster({ className, position = "top-right", closeButton = true, ...props }: ToasterProps) {
  return <Sonner className={cn("abc-toaster", className)} position={position} closeButton={closeButton} icons={{ success: <HDesignIcon name="check-circle-filled" />, info: <HDesignIcon name="info-circle-filled" />, warning: <HDesignIcon name="info-circle-filled" />, error: <HDesignIcon name="error-circle-filled" />, loading: <HDesignIcon name="loading" className="abc-toast-loading" /> }} toastOptions={{ classNames: { toast: "abc-toast", title: "abc-toast-title", description: "abc-toast-description", actionButton: "abc-toast-action", cancelButton: "abc-toast-cancel", closeButton: "abc-toast-close" }, ...props.toastOptions }} {...props} />
}

export { toast }
