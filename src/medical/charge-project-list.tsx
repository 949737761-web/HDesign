import * as React from "react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/accordion"
import { Card, CardContent, CardHeader, CardTitle } from "../components/card"
import { Checkbox } from "../components/checkbox"
import { Empty } from "../components/empty"
import { SearchField } from "../components/search-field"
import { cn } from "../lib/cn"

export interface ChargeProject { id: string; name: string; category?: string; unitPrice: number; unit?: string; description?: string; disabled?: boolean }
export interface ChargeProjectGroup { id: string; title: string; projects: ChargeProject[] }
export interface ChargeProjectListProps extends React.HTMLAttributes<HTMLDivElement> { groups: ChargeProjectGroup[]; selectedIds?: string[]; onSelectionChange?: (ids: string[]) => void; onSearch?: (value: string) => void; loading?: boolean; emptyMessage?: string }

export function ChargeProjectList({ groups, selectedIds = [], onSelectionChange, onSearch, loading = false, emptyMessage = "暂无收费项目", className, ...props }: ChargeProjectListProps) {
  const [query, setQuery] = React.useState("")
  const filteredGroups = groups.map((group) => ({ ...group, projects: group.projects.filter((project) => !query || `${project.name}${project.category ?? ""}`.toLowerCase().includes(query.toLowerCase())) })).filter((group) => group.projects.length > 0)
  function toggle(id: string, checked: boolean) { const next = checked ? Array.from(new Set([...selectedIds, id])) : selectedIds.filter((item) => item !== id); onSelectionChange?.(next) }
  return <Card className={cn("abc-charge-project-list", className)} {...props}><CardHeader><CardTitle>收费项目</CardTitle><span className="abc-card-subtitle">已选 {selectedIds.length} 项</span></CardHeader><CardContent className="abc-project-list-content"><SearchField type="clearable" size="sm" placeholder="搜索收费项目" value={query} onValueChange={setQuery} onSearch={onSearch} />{loading ? <div className="abc-empty-state" role="status">正在加载项目…</div> : filteredGroups.length === 0 ? <Empty title={emptyMessage} /> : <Accordion type="multiple" defaultValue={filteredGroups.map((group) => group.id)}>{filteredGroups.map((group) => <AccordionItem value={group.id} key={group.id}><AccordionTrigger>{group.title}<span className="abc-project-group-count">{group.projects.length}</span></AccordionTrigger><AccordionContent><div className="abc-project-list">{group.projects.map((project) => <label className={cn("abc-project-item", project.disabled && "is-disabled")} key={project.id}><Checkbox checked={selectedIds.includes(project.id)} disabled={project.disabled} onCheckedChange={(checked) => toggle(project.id, checked === true)} /><span className="abc-project-copy"><strong>{project.name}</strong>{project.description ? <small>{project.description}</small> : null}</span><span className="abc-project-price">¥{project.unitPrice.toFixed(2)}{project.unit ? <small>/{project.unit}</small> : null}</span></label>)}</div></AccordionContent></AccordionItem>)}</Accordion>}</CardContent></Card>
}

