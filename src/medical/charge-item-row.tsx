import * as React from "react"
import { Badge } from "../components/badge"
import { Button } from "../components/button"
import { HDesignIcon } from "../icons"

export interface ChargeItemRowProps {
  name: string
  category: string
  quantity: number
  unitPrice: number
  selected?: boolean
  disabled?: boolean
  onQuantityChange?: (quantity: number) => void
  onRemove?: () => void
}

export function ChargeItemRow({ name, category, quantity, unitPrice, selected = false, disabled = false, onQuantityChange, onRemove }: ChargeItemRowProps) {
  const total = quantity * unitPrice
  return (
    <div className={`abc-charge-row${selected ? " abc-charge-row-selected" : ""}${disabled ? " abc-charge-row-disabled" : ""}`} aria-disabled={disabled}>
      <div className="abc-charge-main"><span className="abc-charge-name">{name}</span><Badge tone="info">{category}</Badge></div>
      <div className="abc-charge-cell">¥{unitPrice.toFixed(2)}</div>
      <div className="abc-quantity-control"><Button variant="ghost" size="icon" aria-label="减少数量" disabled={disabled || quantity <= 1} onClick={() => onQuantityChange?.(quantity - 1)}>−</Button><output aria-label="数量">{quantity}</output><Button variant="ghost" size="icon" aria-label="增加数量" disabled={disabled} onClick={() => onQuantityChange?.(quantity + 1)}>+</Button></div>
      <div className="abc-charge-total">¥{total.toFixed(2)}</div>
      <Button variant="ghost" size="icon" aria-label={`删除${name}`} disabled={disabled} onClick={onRemove}><HDesignIcon name="close" /></Button>
    </div>
  )
}

