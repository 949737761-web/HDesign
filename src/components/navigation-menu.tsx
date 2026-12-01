import * as React from "react"
import { cn } from "../lib/cn"

type NavigationContextValue = { active: string | null; setActive: (value: string | null) => void }
const NavigationContext = React.createContext<NavigationContextValue | null>(null)
const NavigationItemContext = React.createContext<string>("menu")
export const NavigationMenu = ({ className, ...props }: React.HTMLAttributes<HTMLElement>) => { const [active, setActive] = React.useState<string | null>(null); return <NavigationContext.Provider value={{ active, setActive }}><nav aria-label="站点导航" className={cn("hd-navigation-menu", className)} {...props} /></NavigationContext.Provider> }
export const NavigationMenuList = ({ className, ...props }: React.HTMLAttributes<HTMLUListElement>) => <ul className={cn("hd-navigation-menu-list", className)} {...props} />
export const NavigationMenuItem = ({ value = "menu", className, children, ...props }: React.LiHTMLAttributes<HTMLLIElement> & { value?: string }) => <NavigationItemContext.Provider value={value}><li data-value={value} className={cn("hd-navigation-menu-item", className)} {...props}>{children}</li></NavigationItemContext.Provider>
export const NavigationMenuTrigger = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(({ className, onClick, ...props }, ref) => { const context = React.useContext(NavigationContext); const value = React.useContext(NavigationItemContext); return <button ref={ref} type="button" aria-expanded={context?.active === value} className={cn("hd-navigation-menu-trigger", className)} onMouseEnter={() => context?.setActive(value)} onFocus={() => context?.setActive(value)} onClick={(event) => { context?.setActive(context?.active === value ? null : value); onClick?.(event) }} {...props} /> })
NavigationMenuTrigger.displayName = "NavigationMenuTrigger"
export const NavigationMenuContent = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => { const context = React.useContext(NavigationContext); const value = React.useContext(NavigationItemContext); if (context?.active !== value) return null; return <div className={cn("hd-navigation-menu-content", className)} {...props} /> }
export const NavigationMenuLink = React.forwardRef<HTMLAnchorElement, React.AnchorHTMLAttributes<HTMLAnchorElement>>(({ className, ...props }, ref) => <a ref={ref} className={cn("hd-navigation-menu-link", className)} {...props} />)
NavigationMenuLink.displayName = "NavigationMenuLink"
export const NavigationMenuIndicator = ({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) => <span aria-hidden="true" className={cn("hd-navigation-menu-indicator", className)} {...props} />
export const NavigationMenuViewport = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => <div className={cn("hd-navigation-menu-viewport", className)} {...props} />
export const navigationMenuTriggerStyle = "hd-navigation-menu-trigger"
