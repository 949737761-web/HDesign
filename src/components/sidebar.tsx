import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../lib/cn"
import { HDesignIcon } from "../icons"
import { Button } from "./button"

type SidebarContextValue = {
  state: "expanded" | "collapsed"
  open: boolean
  setOpen: (open: boolean) => void
  toggleSidebar: () => void
}

const SidebarContext = React.createContext<SidebarContextValue | null>(null)

export function useSidebar() {
  const context = React.useContext(SidebarContext)
  if (!context) throw new Error("useSidebar must be used within SidebarProvider")
  return context
}

export interface SidebarProviderProps extends React.ComponentProps<"div"> {
  defaultOpen?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export function SidebarProvider({ defaultOpen = true, open: controlledOpen, onOpenChange, className, children, ...props }: SidebarProviderProps) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const open = controlledOpen ?? internalOpen
  const setOpen = React.useCallback((next: boolean) => {
    if (controlledOpen === undefined) setInternalOpen(next)
    onOpenChange?.(next)
  }, [controlledOpen, onOpenChange])
  const toggleSidebar = React.useCallback(() => setOpen(!open), [open, setOpen])

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "b" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        toggleSidebar()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [toggleSidebar])

  return <SidebarContext.Provider value={{ state: open ? "expanded" : "collapsed", open, setOpen, toggleSidebar }}><div className={cn("abc-sidebar-provider", className)} data-state={open ? "expanded" : "collapsed"} {...props}>{children}</div></SidebarContext.Provider>
}

export interface SidebarProps extends React.ComponentProps<"aside"> {
  side?: "left" | "right"
  variant?: "sidebar" | "floating" | "inset"
  collapsible?: "offcanvas" | "icon" | "none"
}

export function Sidebar({ side = "left", variant = "sidebar", collapsible = "icon", className, ...props }: SidebarProps) {
  const { state } = useSidebar()
  return <aside className={cn("abc-sidebar", className)} data-state={state} data-side={side} data-variant={variant} data-collapsible={collapsible} {...props} />
}

export function SidebarTrigger({ className, onClick, ...props }: React.ComponentProps<typeof Button>) {
  const { toggleSidebar, open } = useSidebar()
  return <Button type="button" variant="ghost" size="icon" className={cn("abc-sidebar-trigger", className)} aria-label={open ? "收起侧栏" : "展开侧栏"} aria-expanded={open} onClick={(event) => { onClick?.(event); toggleSidebar() }} {...props}><HDesignIcon name="menu" /></Button>
}

export const SidebarInset = ({ className, ...props }: React.ComponentProps<"main">) => <main className={cn("abc-sidebar-inset", className)} {...props} />
export const SidebarHeader = ({ className, ...props }: React.ComponentProps<"div">) => <div className={cn("abc-sidebar-header", className)} {...props} />
export const SidebarFooter = ({ className, ...props }: React.ComponentProps<"div">) => <div className={cn("abc-sidebar-footer", className)} {...props} />
export const SidebarContent = ({ className, ...props }: React.ComponentProps<"div">) => <div className={cn("abc-sidebar-content", className)} {...props} />
export const SidebarGroup = ({ className, ...props }: React.ComponentProps<"div">) => <div className={cn("abc-sidebar-group", className)} {...props} />
export const SidebarGroupLabel = ({ className, ...props }: React.ComponentProps<"div">) => <div className={cn("abc-sidebar-group-label", className)} {...props} />
export const SidebarGroupContent = ({ className, ...props }: React.ComponentProps<"div">) => <div className={cn("abc-sidebar-group-content", className)} {...props} />
export const SidebarMenu = ({ className, ...props }: React.ComponentProps<"ul">) => <ul className={cn("abc-sidebar-menu", className)} {...props} />
export const SidebarMenuItem = ({ className, ...props }: React.ComponentProps<"li">) => <li className={cn("abc-sidebar-menu-item", className)} {...props} />

const sidebarMenuButtonVariants = cva("abc-sidebar-menu-button", {
  variants: { size: { sm: "abc-sidebar-menu-button-sm", md: "abc-sidebar-menu-button-md", lg: "abc-sidebar-menu-button-lg" } },
  defaultVariants: { size: "md" },
})

export interface SidebarMenuButtonProps extends React.ComponentProps<"button">, VariantProps<typeof sidebarMenuButtonVariants> {
  active?: boolean
}

export function SidebarMenuButton({ className, size, active = false, ...props }: SidebarMenuButtonProps) {
  return <button type="button" className={cn(sidebarMenuButtonVariants({ size }), className)} data-active={active || undefined} {...props} />
}

export { sidebarMenuButtonVariants }
