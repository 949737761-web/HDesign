import * as React from "react"
import { Drawer, DrawerTrigger, DrawerContent, DrawerClose, DrawerHeader, DrawerFooter, DrawerTitle, DrawerDescription } from "./drawer"

export const Sheet = Drawer
export const SheetTrigger = DrawerTrigger
export const SheetClose = DrawerClose
export const SheetContent = DrawerContent
export const SheetHeader = DrawerHeader
export const SheetFooter = DrawerFooter
export const SheetTitle = DrawerTitle
export const SheetDescription = DrawerDescription
export const SheetPortal = ({ children }: { children: React.ReactNode }) => <>{children}</>
export const SheetOverlay = ({ children }: { children?: React.ReactNode }) => <>{children}</>
