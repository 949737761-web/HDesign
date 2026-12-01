import * as React from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { Button } from "../components/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/accordion"
import { HDesignIcon } from "../icons"
import { cn } from "../lib/cn"

export interface RecommendationGroup { id: string; title: string; items: Array<{ id: string; name: string; price: number; description?: string }> }

export interface RecommendationDrawerProps {
  open: boolean
  groups: RecommendationGroup[]
  onOpenChange: (open: boolean) => void
  onSelect: (item: RecommendationGroup["items"][number]) => void
}

export function RecommendationDrawer({ open, groups, onOpenChange, onSelect }: RecommendationDrawerProps) {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="abc-drawer-overlay" />
        <DialogPrimitive.Content className="abc-drawer" aria-describedby={undefined}>
          <div className="abc-drawer-header"><div><DialogPrimitive.Title className="abc-drawer-title">收费推荐</DialogPrimitive.Title><p className="abc-drawer-description">按治疗项目快速添加收费项</p></div><DialogPrimitive.Close asChild><Button variant="ghost" size="icon" aria-label="关闭收费推荐"><HDesignIcon name="close" /></Button></DialogPrimitive.Close></div>
          <div className="abc-drawer-body">
            {groups.length === 0 ? <div className="abc-empty-state">暂无推荐项目</div> : <Accordion type="multiple" defaultValue={groups.map((group) => group.id)}>{groups.map((group) => <AccordionItem value={group.id} key={group.id}><AccordionTrigger>{group.title}</AccordionTrigger><AccordionContent><div className="abc-recommendation-list">{group.items.map((item) => <button key={item.id} type="button" className={cn("abc-recommendation-item", item.description && "abc-recommendation-item-with-description")} onClick={() => onSelect(item)}><span><strong>{item.name}</strong>{item.description ? <small>{item.description}</small> : null}</span><span className="abc-recommendation-price">¥{item.price.toFixed(2)}</span><HDesignIcon name="chevron-right" /></button>)}</div></AccordionContent></AccordionItem>)}</Accordion>}
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

