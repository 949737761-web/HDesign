import * as React from "react"
import { cn } from "../lib/cn"
import { HDesignIcon } from "../icons"

export type SearchFieldType = "basic" | "clearable" | "suggestions" | "history" | "batch"
export type SearchFieldStatus = "default" | "searching" | "result" | "empty" | "error" | "disabled"
export interface SearchFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange" | "value" | "size"> {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  onSearch?: (value: string) => void
  onClear?: () => void
  type?: SearchFieldType
  status?: SearchFieldStatus
  suggestions?: string[]
  history?: string[]
  size?: "sm" | "md" | "lg"
  loading?: boolean
  batchPlaceholder?: string
}
export const SearchField = React.forwardRef<HTMLInputElement, SearchFieldProps>(({ value: valueProp, defaultValue = "", onValueChange, onSearch, onClear, type = "basic", status = "default", suggestions = [], history = [], size = "md", loading = false, batchPlaceholder = "支持多个关键词，用空格或换行分隔", className, placeholder, disabled, onKeyDown, ...props }, ref) => {
  const [innerValue, setInnerValue] = React.useState(defaultValue)
  const value = valueProp ?? innerValue
  const [focused, setFocused] = React.useState(false)
  const [activeIndex, setActiveIndex] = React.useState(-1)
  const listId = `hdesign-search-list-${React.useId().replace(/:/g, "")}`
  const list = type === "suggestions" ? suggestions : type === "history" ? history : []
  const visibleList = focused && list.length > 0 && (type === "suggestions" || type === "history")
  React.useEffect(() => { if (activeIndex >= list.length) setActiveIndex(-1) }, [activeIndex, list.length])
  function update(next: string) { if (valueProp === undefined) setInnerValue(next); onValueChange?.(next) }
  function submit(next = value) { onSearch?.(next) }
  function clear() { update(""); onClear?.() }
  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) { if (visibleList && event.key === "ArrowDown") { event.preventDefault(); setActiveIndex((index) => Math.min(index + 1, list.length - 1)); return } if (visibleList && event.key === "ArrowUp") { event.preventDefault(); setActiveIndex((index) => Math.max(index - 1, -1)); return } if (visibleList && event.key === "Enter" && activeIndex >= 0) { event.preventDefault(); update(list[activeIndex]); submit(list[activeIndex]); return } if (event.key === "Enter") submit(); onKeyDown?.(event) }
  const isBusy = loading || status === "searching"
  return <div className={cn("abc-search-field", `abc-search-field-${size}`, `abc-search-field-${status}`, focused && "is-focused", className)} aria-busy={isBusy || undefined}><HDesignIcon name="search" className="abc-search-icon" /><input ref={ref} value={value} disabled={disabled || status === "disabled"} placeholder={type === "batch" ? batchPlaceholder : placeholder ?? "搜索"} role={type === "suggestions" || type === "history" ? "combobox" : undefined} aria-autocomplete={type === "suggestions" || type === "history" ? "list" : "none"} aria-haspopup={type === "suggestions" || type === "history" ? "listbox" : undefined} aria-expanded={visibleList || undefined} aria-controls={visibleList ? listId : undefined} aria-activedescendant={activeIndex >= 0 ? `${listId}-option-${activeIndex}` : undefined} onChange={(event) => update(event.target.value)} onFocus={() => { setFocused(true); setActiveIndex(-1) }} onBlur={() => window.setTimeout(() => setFocused(false), 120)} onKeyDown={handleKeyDown} {...props} />{isBusy ? <HDesignIcon name="loading" className="abc-search-loading" /> : value && type !== "basic" ? <button type="button" className="abc-search-clear" aria-label="清空搜索内容" onMouseDown={(event) => event.preventDefault()} onClick={clear}><HDesignIcon name="close-circle-filled" /></button> : null}<button type="button" className="abc-search-submit" onClick={() => submit()} disabled={disabled || isBusy}>搜索</button>{visibleList ? <div className="abc-search-menu" id={listId} role="listbox" aria-label={type === "history" ? "历史搜索" : "搜索建议"}>{list.map((item, index) => <button type="button" id={`${listId}-option-${index}`} role="option" aria-selected={index === activeIndex} className={cn("abc-search-option", index === activeIndex && "is-active")} key={`${item}-${index}`} onMouseDown={(event) => event.preventDefault()} onClick={() => { update(item); submit(item); setFocused(false) }}>{type === "history" ? <HDesignIcon name="history" /> : null}<span>{item}</span></button>)}</div> : null}{status === "result" ? <span role="status" aria-live="polite" className="abc-search-status abc-search-status-result">已找到匹配结果</span> : status === "empty" ? <span role="status" aria-live="polite" className="abc-search-status">未找到匹配结果</span> : status === "error" ? <span role="alert" className="abc-search-status abc-search-status-error">搜索失败，请重试</span> : null}</div>
})
SearchField.displayName = "SearchField"

