import * as React from "react"
import { Button } from "./button"
import { HDesignIcon } from "../icons"
import { cn } from "../lib/cn"

export interface PaginationProps extends React.HTMLAttributes<HTMLElement> { page: number; pageCount: number; onPageChange: (page: number) => void; siblingCount?: number; disabled?: boolean }
export function Pagination({ page, pageCount, onPageChange, siblingCount = 1, disabled = false, className, ...props }: PaginationProps) {
  const pages = React.useMemo(() => { const result: Array<number | "ellipsis"> = []; const start = Math.max(2, page - siblingCount); const end = Math.min(pageCount - 1, page + siblingCount); result.push(1); if (start > 2) result.push("ellipsis"); for (let i = start; i <= end; i += 1) result.push(i); if (end < pageCount - 1) result.push("ellipsis"); if (pageCount > 1) result.push(pageCount); return result }, [page, pageCount, siblingCount])
  if (pageCount <= 1) return null
  return <nav className={cn("abc-pagination", className)} aria-label="分页" {...props}><Button variant="ghost" size="icon" aria-label="上一页" disabled={disabled || page <= 1} onClick={() => onPageChange(page - 1)}><HDesignIcon name="chevron-left" /></Button>{pages.map((item, index) => item === "ellipsis" ? <span key={`ellipsis-${index}`} className="abc-pagination-ellipsis">…</span> : <button key={item} type="button" className={cn("abc-pagination-item", item === page && "is-active")} disabled={disabled} aria-current={item === page ? "page" : undefined} onClick={() => onPageChange(item)}>{item}</button>)}<Button variant="ghost" size="icon" aria-label="下一页" disabled={disabled || page >= pageCount} onClick={() => onPageChange(page + 1)}><HDesignIcon name="chevron-right" /></Button></nav>
}

