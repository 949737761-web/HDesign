import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "../components/card"
import { ChargeItemRow, type ChargeItemRowProps } from "./charge-item-row"

export interface ChargeItemsCardProps {
  items: ChargeItemRowProps[]
  loading?: boolean
  emptyMessage?: string
  onItemChange?: (index: number, quantity: number) => void
  onRemove?: (index: number) => void
}

export function ChargeItemsCard({ items, loading = false, emptyMessage = "暂无收费项目", onItemChange, onRemove }: ChargeItemsCardProps) {
  return (
    <Card className="abc-charge-items-card">
      <CardHeader><CardTitle>收费项目 <span className="abc-card-count">{items.length}</span></CardTitle><span className="abc-card-subtitle">项目金额</span></CardHeader>
      <CardContent className="abc-charge-items-content">
        <div className="abc-charge-table-head"><span>项目名称</span><span>单价</span><span>数量</span><span>金额</span><span /></div>
        {loading ? <div className="abc-empty-state" role="status">正在加载收费项目…</div> : items.length === 0 ? <div className="abc-empty-state">{emptyMessage}</div> : items.map((item, index) => <ChargeItemRow key={`${item.name}-${index}`} {...item} onQuantityChange={(quantity) => onItemChange?.(index, quantity)} onRemove={() => onRemove?.(index)} />)}
      </CardContent>
    </Card>
  )
}

