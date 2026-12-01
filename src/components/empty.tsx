import * as React from "react"
import { cn } from "../lib/cn"
import { HDesignIcon } from "../icons"

export interface EmptyProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> { title?: React.ReactNode; description?: React.ReactNode; action?: React.ReactNode; icon?: React.ReactNode }
export function Empty({ title = "暂无数据", description, action, icon, className, ...props }: EmptyProps) {
  return <div className={cn("abc-empty", className)} {...props}><div className="abc-empty-icon">{icon ?? <HDesignIcon name="file-copy" size={24} />}</div><strong>{title}</strong>{description ? <p>{description}</p> : null}{action ? <div className="abc-empty-action">{action}</div> : null}</div>
}

