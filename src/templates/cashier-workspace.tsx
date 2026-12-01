import * as React from "react"
import { Button } from "../components/button"
import { HDesignIcon } from "../icons"
import { ChargeItemsCard } from "../medical/charge-items-card"
import { PatientSummary, type PatientSummaryProps } from "../medical/patient-summary"
import { RecommendationDrawer, type RecommendationGroup } from "../medical/recommendation-drawer"

export interface CashierWorkspaceProps {
  patient: Pick<PatientSummaryProps, "name" | "patientNo" | "gender" | "age" | "department">
  items: React.ComponentProps<typeof ChargeItemsCard>["items"]
  recommendations?: RecommendationGroup[]
  onItemsChange?: (items: React.ComponentProps<typeof ChargeItemsCard>["items"]) => void
  onRecommendationSelect?: (item: RecommendationGroup["items"][number]) => void
}

export function CashierWorkspace({ patient, items, recommendations = [], onItemsChange, onRecommendationSelect }: CashierWorkspaceProps) {
  const [drawerOpen, setDrawerOpen] = React.useState(false)
  const updateQuantity = (index: number, quantity: number) => onItemsChange?.(items.map((item, itemIndex) => itemIndex === index ? { ...item, quantity } : item))
  const removeItem = (index: number) => onItemsChange?.(items.filter((_, itemIndex) => itemIndex !== index))
  return <section className="h-cashier-workspace"><header className="h-cashier-workspace-header"><div><p className="hdesign-eyebrow">MEDICAL TEMPLATE</p><h2>收银工作台</h2><p>患者上下文、收费项目与推荐项目的受控组合。</p></div><Button onClick={() => setDrawerOpen(true)}><HDesignIcon name="add" />添加推荐项目</Button></header><div className="h-cashier-workspace-grid"><PatientSummary {...patient} /><ChargeItemsCard items={items} onItemChange={updateQuantity} onRemove={removeItem} /></div><RecommendationDrawer open={drawerOpen} groups={recommendations} onOpenChange={setDrawerOpen} onSelect={(item) => { onRecommendationSelect?.(item); setDrawerOpen(false) }} /></section>
}

