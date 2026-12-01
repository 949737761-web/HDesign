import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../lib/cn"

const tableVariants = cva("abc-table", {
  variants: {
    density: {
      compact: "abc-table-compact",
      default: "abc-table-default",
      comfortable: "abc-table-comfortable",
    },
  },
  defaultVariants: { density: "default" },
})

export interface TableProps extends React.ComponentProps<"table">, VariantProps<typeof tableVariants> {}

export function Table({ className, density, ...props }: TableProps) {
  return <div className="abc-table-container"><table className={cn(tableVariants({ density }), className)} {...props} /></div>
}

export const TableHeader = ({ className, ...props }: React.ComponentProps<"thead">) => <thead className={cn("abc-table-header", className)} {...props} />
export const TableBody = ({ className, ...props }: React.ComponentProps<"tbody">) => <tbody className={cn("abc-table-body", className)} {...props} />
export const TableFooter = ({ className, ...props }: React.ComponentProps<"tfoot">) => <tfoot className={cn("abc-table-footer", className)} {...props} />
export const TableRow = ({ className, ...props }: React.ComponentProps<"tr">) => <tr className={cn("abc-table-row", className)} {...props} />
export const TableHead = ({ className, ...props }: React.ComponentProps<"th">) => <th className={cn("abc-table-head", className)} {...props} />
export const TableCell = ({ className, ...props }: React.ComponentProps<"td">) => <td className={cn("abc-table-cell", className)} {...props} />
export const TableCaption = ({ className, ...props }: React.ComponentProps<"caption">) => <caption className={cn("abc-table-caption", className)} {...props} />

export { tableVariants }
