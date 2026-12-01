import * as React from "react"
import { cn } from "../lib/cn"
type MenubarContextValue = { open: string | null; setOpen: (value: string | null) => void }
const MenubarContext = React.createContext<MenubarContextValue | null>(null)
const MenubarMenuContext = React.createContext<string>("menu")
export const Menubar = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => { const [open, setOpen] = React.useState<string | null>(null); return <MenubarContext.Provider value={{ open, setOpen }}><div role="menubar" className={cn("hd-menubar", className)} {...props} /></MenubarContext.Provider> }
export const MenubarMenu = ({ value, children }: { value: string; children: React.ReactNode }) => <MenubarMenuContext.Provider value={value}><div data-value={value} className="hd-menubar-menu">{children}</div></MenubarMenuContext.Provider>
export const MenubarTrigger = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(({ className, onClick, ...props }, ref) => { const context = React.useContext(MenubarContext); const value = React.useContext(MenubarMenuContext); const open = context?.open === value; return <button ref={ref} type="button" aria-haspopup="menu" aria-expanded={open} className={cn("hd-menubar-trigger", className)} onClick={(event) => { context?.setOpen(open ? null : value); onClick?.(event) }} {...props} /> })
MenubarTrigger.displayName = "MenubarTrigger"
export const MenubarContent = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => { const context = React.useContext(MenubarContext); const value = React.useContext(MenubarMenuContext); if (context?.open !== value) return null; return <div role="menu" className={cn("hd-menubar-content", className)} {...props} /> }
export const MenubarItem = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement> & { inset?: boolean }>(({ className, onClick, ...props }, ref) => { const context = React.useContext(MenubarContext); return <button ref={ref} type="button" role="menuitem" className={cn("hd-menubar-item", className)} onClick={(event) => { context?.setOpen(null); onClick?.(event) }} {...props} /> })
MenubarItem.displayName = "MenubarItem"
export const MenubarSeparator = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => <div role="separator" className={cn("hd-menubar-separator", className)} {...props} />
export const MenubarLabel = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => <div className={cn("hd-menubar-label", className)} {...props} />
export const MenubarCheckboxItem = MenubarItem
export const MenubarRadioGroup = ({ children }: { children: React.ReactNode }) => <div role="group">{children}</div>
export const MenubarRadioItem = MenubarItem
export const MenubarShortcut = ({ className, ...props }: React.HTMLAttributes<HTMLElement>) => <kbd className={cn("hd-menubar-shortcut", className)} {...props} />
export const MenubarSub = ({ children }: { children: React.ReactNode }) => <div>{children}</div>
export const MenubarSubTrigger = MenubarItem
export const MenubarSubContent = MenubarContent
