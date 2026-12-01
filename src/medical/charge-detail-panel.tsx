import * as React from "react"
import { Button } from "../components/button"
import { Card, CardContent, CardHeader, CardTitle } from "../components/card"
import { Empty } from "../components/empty"
import { HDesignIcon } from "../icons"

export interface ChargeDetail { id: string; name: string; category?: string; unitPrice: number; quantity: number; unit?: string; description?: string; instructions?: string[] }
export interface ChargeDetailPanelProps extends React.HTMLAttributes<HTMLDivElement> { item?: ChargeDetail; onEdit?: () => void; onAdd?: () => void; readonly?: boolean }
export function ChargeDetailPanel({ item, onEdit, onAdd, readonly = false, className, ...props }: ChargeDetailPanelProps) {
  if (!item) return <Card className={className} {...props}><CardContent><Empty title="请选择收费项目" description="从项目列表选择一项查看详情" /></CardContent></Card>
  return <Card className={className} {...props}><CardHeader><CardTitle>{item.name}</CardTitle>{item.category ? <span className="abc-charge-detail-category">{item.category}</span> : null}<span className="abc-card-subtitle">项目详情</span></CardHeader><CardContent className="abc-charge-detail-content"><dl className="abc-detail-grid"><div><dt>单价</dt><dd className="abc-charge-total">¥{item.unitPrice.toFixed(2)}{item.unit ? ` / ${item.unit}` : ""}</dd></div><div><dt>数量</dt><dd>{item.quantity}</dd></div><div><dt>小计</dt><dd className="abc-charge-total">¥{(item.unitPrice * item.quantity).toFixed(2)}</dd></div></dl>{item.description ? <p className="abc-charge-detail-description">{item.description}</p> : null}{item.instructions?.length ? <div className="abc-charge-instructions"><strong>执行说明</strong><ul>{item.instructions.map((instruction) => <li key={instruction}>{instruction}</li>)}</ul></div> : null}<div className="abc-detail-actions">{onEdit ? <Button variant="outline" onClick={onEdit} disabled={readonly}><HDesignIcon name="edit" />编辑</Button> : null}{onAdd ? <Button onClick={onAdd}><HDesignIcon name="add" />加入收费单</Button> : null}</div></CardContent></Card>
}

