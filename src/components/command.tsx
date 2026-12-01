import * as React from "react"
import { Command as CommandPrimitive } from "cmdk"
import { cn } from "../lib/cn"
import { HDesignIcon } from "../icons"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./dialog"

export const Command = React.forwardRef<React.ElementRef<typeof CommandPrimitive>, React.ComponentPropsWithoutRef<typeof CommandPrimitive>>(
  ({ className, ...props }, ref) => <CommandPrimitive ref={ref} className={cn("abc-command", className)} {...props} />,
)
Command.displayName = CommandPrimitive.displayName

export interface CommandDialogProps extends React.ComponentProps<typeof Dialog> {
  title?: string
  description?: string
  contentClassName?: string
  children?: React.ReactNode
}

export function CommandDialog({ title = "命令面板", description = "搜索要执行的命令", contentClassName, children, ...props }: CommandDialogProps) {
  return <Dialog {...props}><DialogContent className={cn("abc-command-dialog", contentClassName)}><DialogHeader className="abc-visually-hidden"><DialogTitle>{title}</DialogTitle><DialogDescription>{description}</DialogDescription></DialogHeader><Command>{children}</Command></DialogContent></Dialog>
}

export const CommandInput = React.forwardRef<React.ElementRef<typeof CommandPrimitive.Input>, React.ComponentPropsWithoutRef<typeof CommandPrimitive.Input>>(
  ({ className, ...props }, ref) => <div className="abc-command-input-wrap"><HDesignIcon name="search" /><CommandPrimitive.Input ref={ref} className={cn("abc-command-input", className)} {...props} /></div>,
)
CommandInput.displayName = CommandPrimitive.Input.displayName

export const CommandList = React.forwardRef<React.ElementRef<typeof CommandPrimitive.List>, React.ComponentPropsWithoutRef<typeof CommandPrimitive.List>>(
  ({ className, ...props }, ref) => <CommandPrimitive.List ref={ref} className={cn("abc-command-list", className)} {...props} />,
)
CommandList.displayName = CommandPrimitive.List.displayName

export const CommandEmpty = React.forwardRef<React.ElementRef<typeof CommandPrimitive.Empty>, React.ComponentPropsWithoutRef<typeof CommandPrimitive.Empty>>(
  ({ className, ...props }, ref) => <CommandPrimitive.Empty ref={ref} className={cn("abc-command-empty", className)} {...props} />,
)
CommandEmpty.displayName = CommandPrimitive.Empty.displayName

export const CommandGroup = React.forwardRef<React.ElementRef<typeof CommandPrimitive.Group>, React.ComponentPropsWithoutRef<typeof CommandPrimitive.Group>>(
  ({ className, ...props }, ref) => <CommandPrimitive.Group ref={ref} className={cn("abc-command-group", className)} {...props} />,
)
CommandGroup.displayName = CommandPrimitive.Group.displayName

export const CommandItem = React.forwardRef<React.ElementRef<typeof CommandPrimitive.Item>, React.ComponentPropsWithoutRef<typeof CommandPrimitive.Item>>(
  ({ className, ...props }, ref) => <CommandPrimitive.Item ref={ref} className={cn("abc-command-item", className)} {...props} />,
)
CommandItem.displayName = CommandPrimitive.Item.displayName

export const CommandSeparator = React.forwardRef<React.ElementRef<typeof CommandPrimitive.Separator>, React.ComponentPropsWithoutRef<typeof CommandPrimitive.Separator>>(
  ({ className, ...props }, ref) => <CommandPrimitive.Separator ref={ref} className={cn("abc-command-separator", className)} {...props} />,
)
CommandSeparator.displayName = CommandPrimitive.Separator.displayName

export function CommandShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return <span className={cn("abc-command-shortcut", className)} {...props} />
}
