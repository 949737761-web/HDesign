import * as React from "react"
import { cn } from "../lib/cn"
import { HDesignIcon } from "../icons"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./table"

export type DataTableColumn<T> = { id: string; header: React.ReactNode; accessor?: keyof T; cell?: (row: T) => React.ReactNode; sortable?: boolean }
export interface DataTableProps<T extends { id?: string | number }> extends React.HTMLAttributes<HTMLDivElement> {
  data: T[]
  columns: DataTableColumn<T>[]
  getRowId?: (row: T, index: number) => string
  selectedRowId?: string
  onRowSelect?: (row: T) => void
  onSortChange?: (columnId: string, direction: "asc" | "desc") => void
  emptyMessage?: React.ReactNode
  density?: "compact" | "default" | "comfortable"
}

export function DataTable<T extends { id?: string | number }>({ className, data, columns, getRowId = (row, index) => String(row.id ?? index), selectedRowId, onRowSelect, onSortChange, emptyMessage = "暂无数据", density = "default", ...props }: DataTableProps<T>) {
  const [sort, setSort] = React.useState<{ id: string; direction: "asc" | "desc" } | null>(null)
  const ordered = React.useMemo(() => {
    if (!sort) return data
    const column = columns.find((item) => item.id === sort.id)
    if (!column?.accessor) return data
    return [...data].sort((left, right) => { const a = left[column.accessor as keyof T]; const b = right[column.accessor as keyof T]; const result = String(a ?? "").localeCompare(String(b ?? ""), "zh-CN", { numeric: true }); return sort.direction === "asc" ? result : -result })
  }, [columns, data, sort])
  const toggleSort = (column: DataTableColumn<T>) => { if (!column.sortable) return; const direction = sort?.id === column.id && sort.direction === "asc" ? "desc" : "asc"; const next = { id: column.id, direction } as const; setSort(next); onSortChange?.(column.id, direction) }
  return <div className={cn("hd-data-table", className)} {...props}><Table density={density}><TableHeader><TableRow>{columns.map((column) => <TableHead key={column.id}>{column.sortable ? <button type="button" className="hd-data-table-sort" onClick={() => toggleSort(column)}>{column.header}<HDesignIcon name={sort?.id === column.id && sort.direction === "desc" ? "chevron-down" : "chevron-up"} size={13} /></button> : column.header}</TableHead>)}</TableRow></TableHeader><TableBody>{ordered.length ? ordered.map((row, index) => { const rowId = getRowId(row, index); return <TableRow key={rowId} tabIndex={onRowSelect ? 0 : undefined} aria-selected={selectedRowId === rowId} onClick={() => onRowSelect?.(row)} onKeyDown={(event) => { if (onRowSelect && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); onRowSelect(row) } }}>{columns.map((column) => <TableCell key={column.id}>{column.cell ? column.cell(row) : column.accessor ? String(row[column.accessor] ?? "") : null}</TableCell>)}</TableRow> }) : <TableRow><TableCell colSpan={columns.length}><div className="hd-data-table-empty">{emptyMessage}</div></TableCell></TableRow>}</TableBody></Table></div>
}
