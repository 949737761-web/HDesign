import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "../components/card"
import { Radio, RadioGroup } from "../components/radio"
import { Empty } from "../components/empty"

export interface BenefitOption { id: string; name: string; description?: string; coverage: number; available?: boolean }
export interface CashierBenefitsPanelProps extends React.HTMLAttributes<HTMLDivElement> { options: BenefitOption[]; value?: string; onValueChange?: (id: string) => void; loading?: boolean }
export function CashierBenefitsPanel({ options, value, onValueChange, loading = false, className, ...props }: CashierBenefitsPanelProps) {
  return <Card className={className} {...props}><CardHeader><CardTitle>医保与优惠</CardTitle><span className="abc-card-subtitle">结算前确认适用方案</span></CardHeader><CardContent>{loading ? <div className="abc-empty-state" role="status">正在加载优惠方案…</div> : options.length === 0 ? <Empty title="暂无可用优惠" /> : <RadioGroup value={value} onValueChange={onValueChange} className="abc-benefits-list">{options.map((option) => <label className={`abc-benefit-item${option.available === false ? " is-disabled" : ""}`} key={option.id}><Radio value={option.id} disabled={option.available === false} /><span className="abc-benefit-copy"><strong>{option.name}</strong>{option.description ? <small>{option.description}</small> : null}</span><span className="abc-benefit-coverage">覆盖 {Math.round(option.coverage * 100)}%</span></label>)}</RadioGroup>}</CardContent></Card>
}

