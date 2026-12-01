import * as React from "react"
import { cn } from "../lib/cn"

export type AvatarSize = "sm" | "default" | "lg"
export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> { size?: AvatarSize }
export const Avatar = React.forwardRef<HTMLSpanElement, AvatarProps>(({ className, size = "default", ...props }, ref) => <span ref={ref} data-size={size} className={cn("hd-avatar", `hd-avatar-${size}`, className)} {...props} />)
Avatar.displayName = "Avatar"

export const AvatarImage = React.forwardRef<HTMLImageElement, React.ImgHTMLAttributes<HTMLImageElement>>(({ className, onError, ...props }, ref) => {
  const [failed, setFailed] = React.useState(false)
  if (failed) return null
  return <img ref={ref} className={cn("hd-avatar-image", className)} onError={(event) => { setFailed(true); onError?.(event) }} {...props} />
})
AvatarImage.displayName = "AvatarImage"
export const AvatarFallback = React.forwardRef<HTMLSpanElement, React.HTMLAttributes<HTMLSpanElement>>(({ className, ...props }, ref) => <span ref={ref} className={cn("hd-avatar-fallback", className)} {...props} />)
AvatarFallback.displayName = "AvatarFallback"
export const AvatarBadge = ({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) => <span className={cn("hd-avatar-badge", className)} {...props} />
export const AvatarGroup = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => <div className={cn("hd-avatar-group", className)} {...props} />
export const AvatarGroupCount = ({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) => <span className={cn("hd-avatar-group-count", className)} {...props} />
