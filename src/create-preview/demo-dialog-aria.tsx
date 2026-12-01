import type { ReactNode } from "react"
import { DialogTrigger, Dialog as DialogContent } from "./aria/ui/dialog"
export { DialogContent }
export { DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "./aria/ui/dialog"
// A local adapter for demo-only notices; the installed Aria APIs stay intact.
export function Dialog({ open, onOpenChange, children }: { open: boolean; onOpenChange: (open: boolean) => void; children: ReactNode }) {
  return <DialogTrigger isOpen={open} onOpenChange={onOpenChange}>{children}</DialogTrigger>
}
