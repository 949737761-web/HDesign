// Add local state to the original cards without modifying the pinned vendor tree.
export function enhanceStaticForms(file, source, implementation) {
  if (!file.startsWith('blocks/preview/cards/')) return source
  const shared = implementation === 'radix' ? '../../../' : '../../../../'
  const press = implementation === 'aria' ? 'onPress' : 'onClick'
  const disabled = implementation === 'aria' ? 'isDisabled' : 'disabled'
  const select = implementation === 'aria' ? 'onChange' : 'onValueChange'
  if (implementation === 'base' && /\/(report-bug|shipping-address)\.tsx$/.test(file)) {
    source = source.replace(/items=\{\[[\s\S]*?\]\}\s*/g, '').replace(/<Select\s+defaultValue="([^"]+)"\s*>/g, '<Select defaultValue="$1">')
  }
  const items = (values) => implementation === 'base' ? `items={Object.entries(${values}).map(([value, label]) => ({ value, label }))} ` : ''
  const replace = (from, to) => {
    if (!source.includes(from)) throw new Error(`Create static form drift: ${implementation}/${file}: ${from.slice(0, 70)}`)
    source = source.replace(from, to)
  }
  const state = (name, imports, code) => {
    source = `import * as React from "react"\nimport { ${imports} } from "${shared}static-form-state"\n` + source
    replace(`export function ${name}() {`, `export function ${name}() {\n${code}`)
  }
  const errors = `  const [error, setError] = React.useState<FormIssue | null>(null)
  const invalid = (issue: FormIssue) => { setError(issue); document.getElementById(issue.field)?.focus() }`
  const issue = (id) => `{error && <p id="${id}-error" role="alert" className="mt-3 text-sm text-destructive break-words">{error.message}</p>}`
  const props = (field, id) => `aria-invalid={error?.field === "${field}"} aria-describedby={error?.field === "${field}" ? "${id}-error" : undefined}`
  const ariaValidation = (field) => implementation === 'aria' ? `isInvalid={error?.field === "${field}"} validationBehavior="aria" ` : ''
  if (file.endsWith('/feedback-form.tsx')) {
    state('FeedbackForm', 'validateFeedback, feedbackTopics, type FormIssue', `${errors}
  const [topic, setTopic] = React.useState("")
  const [message, setMessage] = React.useState("")
  const [submitted, setSubmitted] = React.useState<{ topic: string; message: string } | null>(null)
  const edit = () => { setError(null); setSubmitted(null) }
  const reset = () => { setTopic(""); setMessage(""); edit(); document.getElementById("topic")?.focus() }
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); if (submitted) return
    const result = validateFeedback(topic, message)
    if (result) return invalid(result)
    setError(null); setMessage(message.trim()); setSubmitted({ topic, message: message.trim() })
  }`)
    replace('<form id="feedback-form">', '<form id="feedback-form" aria-label="反馈表单" noValidate onSubmit={submit}>')
    replace('<NativeSelect id="topic">', `<NativeSelect id="topic" value={topic} onChange={(event) => { setTopic(event.target.value); edit() }} ${props('topic', 'feedback-form')}>`)
    source = source.replace(/<NativeSelectOption value="ai">[\s\S]*?<\/NativeSelectOption>\s*<\/NativeSelect>/, `{Object.entries(feedbackTopics).map(([value, label]) => <NativeSelectOption key={value} value={value}>{label}</NativeSelectOption>)}\n              </NativeSelect>`)
    replace('id="feedback"', `id="feedback" className="max-h-48 overflow-y-auto" value={message} onChange={(event) => { setMessage(event.target.value); edit() }} ${props('feedback', 'feedback-form')}`)
    replace('placeholder="Your feedback helps us improve..."', 'placeholder="请描述你的建议，帮助我们改进……"')
    replace('</form>', `${issue('feedback-form')}
          {submitted && <div role="status" className="mt-3 grid min-w-0 gap-1 rounded-md border p-3 text-sm break-words"><p>反馈已记录在当前演示，未发送到服务器。</p><p className="font-medium">{feedbackTopics[submitted.topic]}</p><p tabIndex={0} className="max-h-40 overflow-y-auto whitespace-pre-wrap [overflow-wrap:anywhere]">{submitted.message}</p></div>}
        </form>`)
    replace('form="feedback-form"', `form="feedback-form" ${disabled}={!!submitted}`)
    replace('<CardFooter>', '<CardFooter className="flex-wrap gap-2">')
    replace('</CardFooter>', `{submitted && <Button type="button" variant="outline" className="ml-auto" ${press}={reset}>再次填写</Button>}</CardFooter>`)
  }
  if (file.endsWith('/report-bug.tsx')) {
    state('ReportBug', 'validateBug, bugSeverities, bugComponents, type BugDraft, type FormIssue', `${errors}
  const initial = (): BugDraft => ({ title: "", severity: "medium", component: "dashboard", steps: "" })
  const [draft, setDraft] = React.useState<BugDraft>(initial)
  const [submitted, setSubmitted] = React.useState<(BugDraft & { attachments: string[] }) | null>(null)
  const [files, setFiles] = React.useState<LocalFileInfo[]>([])
  const [fileErrors, setFileErrors] = React.useState<string[]>([])
  const fileRef = React.useRef<HTMLInputElement>(null)
  const update = (patch: Partial<BugDraft>) => { setDraft(current => ({ ...current, ...patch })); setError(null); setSubmitted(null) }
  const reset = () => { setDraft(initial()); setFiles([]); setFileErrors([]); setSubmitted(null); setError(null); document.getElementById("bug-title")?.focus() }
  const accept = (incoming: File[]) => { const result = mergeLocalFiles(files, incoming); setFiles(result.files); setFileErrors(result.errors); if (result.added) setSubmitted(null) }
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); if (submitted) return
    const result = validateBug(draft)
    if (result) return invalid(result)
    if (fileErrors.length) { document.getElementById("bug-file-errors")?.focus(); return }
    const clean = { ...draft, title: draft.title.trim(), steps: draft.steps.trim() }
    setError(null); setDraft(clean); setSubmitted({ ...clean, attachments: files.map(file => file.name) })
  }`)
    source = `import { mergeLocalFiles, localFileKey, type LocalFileInfo } from "${shared}workflow-state"\n` + source
    replace('<CardContent>', '<CardContent><form id="bug-form" noValidate onSubmit={submit}>')
    replace('id="bug-title"', `id="bug-title" value={draft.title} onChange={(event) => update({ title: event.target.value })} ${props('bug-title', 'bug-form')}`)
    replace('placeholder="Brief description of the issue"', 'placeholder="简要描述遇到的问题"')
    replace('<Select defaultValue="medium">', `<Select aria-label="严重程度" ${ariaValidation('bug-severity')}${items('bugSeverities')}value={draft.severity} ${select}={(value) => update({ severity: String(value ?? "") })}>`)
    replace('<Select defaultValue="dashboard">', `<Select aria-label="问题所属组件" ${ariaValidation('bug-component')}${items('bugComponents')}value={draft.component} ${select}={(value) => update({ component: String(value ?? "") })}>`)
    for (const field of ['bug-severity', 'bug-component']) replace(`id="${field}"`, `id="${field}" ${props(field, 'bug-form')}`)
    replace('>Auth</SelectItem>', '>身份认证</SelectItem>')
    replace('id="bug-steps"', `id="bug-steps" value={draft.steps} onChange={(event) => update({ steps: event.target.value })} ${props('bug-steps', 'bug-form')}`)
    replace('placeholder="1. Go to&#10;2. Click on&#10;3. Observe..."', 'placeholder="1. 打开页面&#10;2. 点击控件&#10;3. 描述实际结果与预期结果……"')
    replace('className="min-h-24 resize-none"', 'className="min-h-24 max-h-48 resize-none overflow-y-auto"')
    replace('</CardContent>', `${issue('bug-form')}</form>
        <input ref={fileRef} type="file" hidden multiple accept=".png,.jpg,.jpeg,.pdf" aria-label="选择问题附件" onChange={(event) => { const incoming = Array.from(event.currentTarget.files ?? []); event.currentTarget.value = ""; accept(incoming) }} />
        {fileErrors.length > 0 && <div id="bug-file-errors" role="alert" tabIndex={-1} className="mt-3 text-sm text-destructive break-words"><ul>{fileErrors.map((message, index) => <li key={index}>{message}</li>)}</ul><Button type="button" variant="outline" size="sm" className="mt-2" ${press}={() => setFileErrors([])}>忽略未添加的文件</Button></div>}
        {files.length > 0 && <ul aria-label="问题附件" className="mt-3 grid max-h-48 min-w-0 gap-2 overflow-y-auto" tabIndex={0}>{files.map(file => <li key={localFileKey(file)} className="flex min-w-0 items-center gap-2 text-sm"><span className="min-w-0 flex-1 truncate" title={file.name}>{file.name}</span><Button type="button" variant="ghost" size="sm" aria-label={"移除问题附件 " + file.name} ${press}={() => { setFiles(current => current.filter(item => localFileKey(item) !== localFileKey(file))); setSubmitted(null) }}>移除</Button></li>)}</ul>}
        {submitted && <div role="status" className="mt-3 grid min-w-0 gap-1 rounded-md border p-3 text-sm break-words"><p>问题已记录在当前演示，未创建真实工单或上传附件。</p><p className="font-medium [overflow-wrap:anywhere]">{submitted.title}</p><p>{bugSeverities[submitted.severity]} · {bugComponents[submitted.component]} · {submitted.attachments.length} 个本地附件</p><p tabIndex={0} className="max-h-40 overflow-y-auto whitespace-pre-wrap [overflow-wrap:anywhere]">{submitted.steps}</p><Button type="button" variant="outline" size="sm" className="w-fit" ${press}={reset}>新建问题</Button></div>}
      </CardContent>`)
    replace('<Button variant="outline" className="style-sera:flex-1">', `<Button type="button" variant="outline" className="style-sera:flex-1" ${press}={() => fileRef.current?.click()}>`)
    replace('<Button className="style-sera:flex-1">提交问题</Button>', `<Button type="submit" form="bug-form" className="style-sera:flex-1" ${disabled}={!!submitted}>提交问题</Button>`)
  }
  if (file.endsWith('/shipping-address.tsx')) {
    state('ShippingAddress', 'initialShippingDraft, normalizeShipping, validateShipping, shippingCountries, shippingRegions, type ShippingDraft, type FormIssue', `${errors}
  const [draft, setDraft] = React.useState<ShippingDraft>(initialShippingDraft)
  const [saved, setSaved] = React.useState<ShippingDraft | null>(null)
  const [notice, setNotice] = React.useState("")
  const update = (patch: Partial<ShippingDraft>) => { setDraft(current => ({ ...current, ...patch })); setError(null); setNotice("") }
  const restore = () => { setDraft(saved ? { ...saved } : initialShippingDraft()); setError(null); setNotice(saved ? "已恢复当前演示中保存的地址。" : "已取消填写并恢复初始状态。") }
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); const result = validateShipping(draft)
    if (result) { setNotice(""); return invalid(result) }
    const clean = normalizeShipping(draft); setDraft(clean); setSaved({ ...clean }); setError(null); setNotice("地址已保存在当前演示，未同步到服务器。")
  }`)
    replace('<CardContent>', '<CardContent><form id="shipping-form" noValidate onSubmit={submit}>')
    for (const [field, key, placeholder] of [['street', 'street', '例如：123 Main Street'], ['apt', 'apt', '选填，例如：4B'], ['city', 'city', '例如：San Francisco'], ['zip', 'zip', '例如：94102']]) {
      source = source.replace(new RegExp(`<Input id="shipping-${field}" placeholder="[^"]*" \\/>`), `<Input id="shipping-${field}" value={draft.${key}} onChange={(event) => update({ ${key}: event.target.value })} ${props('shipping-' + field, 'shipping-form')} placeholder="${placeholder}" />`)
    }
    // A controlled Radix Select can bubble a native form change while its
    // country-dependent options are replaced. Ignore empty/stale values and
    // clear dependent fields only for an actual country change.
    replace('<Select defaultValue="CA">', `<Select aria-label="省份或地区" ${ariaValidation('shipping-state')}${items('shippingRegions[draft.country] ?? {}')}value={draft.region} ${select}={(value) => { const region = String(value ?? ""); if (Object.hasOwn(shippingRegions[draft.country] ?? {}, region) && region !== draft.region) update({ region }) }}>`)
    replace('<Select defaultValue="US">', `<Select value={draft.country} aria-label="国家" ${ariaValidation('shipping-country')}${items('shippingCountries')}${select}={(value) => { const country = String(value ?? ""); if (Object.hasOwn(shippingCountries, country) && country !== draft.country) update({ country, region: "", zip: "" }) }}>`)
    for (const field of ['shipping-state', 'shipping-country']) replace(`id="${field}"`, `id="${field}" ${props(field, 'shipping-form')}`)
    replace('<SelectValue />', `<SelectValue${implementation === 'aria' ? '' : ' placeholder="选择省份或地区"'}>{${implementation === 'aria' ? '() => ' : ''}draft.region ? shippingRegions[draft.country]?.[draft.region] : "选择省份或地区"}</SelectValue>`)
    const itemKey = implementation === 'aria' ? 'id' : 'value'
    source = source.replace(/<SelectGroup>\s*<SelectItem [\s\S]*?<\/SelectGroup>/, `<SelectGroup>{Object.entries(shippingRegions[draft.country] ?? {}).map(([value, label]) => <SelectItem key={value} ${itemKey}={value}>{label}</SelectItem>)}</SelectGroup>`)
    const countryStart = source.indexOf('<Select value={draft.country}')
    source = source.slice(0, countryStart) + source.slice(countryStart).replace(/<SelectGroup>[\s\S]*?<\/SelectGroup>/, `<SelectGroup>{Object.entries(shippingCountries).map(([value, label]) => <SelectItem key={value} ${itemKey}={value}>{label}</SelectItem>)}</SelectGroup>`)
    const checkProps = implementation === 'aria' ? 'isSelected={draft.isDefault} onChange={(value) => update({ isDefault: value })}' : 'checked={draft.isDefault} onCheckedChange={(value) => update({ isDefault: value === true })}'
    replace(implementation === 'aria' ? '<Checkbox id="shipping-save" defaultSelected />' : '<Checkbox id="shipping-save" defaultChecked />', `<Checkbox id="shipping-save" aria-label="设为默认地址" ${checkProps} />`)
    replace('</CardContent>', `${issue('shipping-form')}</form>
        {notice && <p role="status" className="mt-3 text-sm text-muted-foreground break-words">{notice}</p>}
        {saved && <dl aria-label="当前演示中保存的地址" className="mt-3 grid min-w-0 gap-1 rounded-md border p-3 text-sm [overflow-wrap:anywhere]"><dt className="font-medium">{saved.isDefault ? "默认地址" : "收货地址"}</dt><dd>{saved.street}{saved.apt ? " · " + saved.apt : ""}</dd><dd>{saved.city} · {shippingRegions[saved.country]?.[saved.region]}</dd><dd>{saved.zip} · {shippingCountries[saved.country]}</dd></dl>}
      </CardContent>`)
    replace('<Button variant="outline" size="sm">', `<Button type="button" variant="outline" size="sm" ${press}={restore}>`)
    replace('<Button size="sm" className="ml-auto">', '<Button type="submit" form="shipping-form" size="sm" className="ml-auto">')
  }
  if (file.endsWith('/book-appointment.tsx')) {
    state('BookAppointment', 'nextAppointmentDay, appointmentSlots, appointmentSlotLabel', `
  const [day] = React.useState(nextAppointmentDay)
  const [slot, setSlot] = React.useState("slot-0")
  const [selectionVersion, setSelectionVersion] = React.useState(0)
  const [booked, setBooked] = React.useState<string | null>(null)
  const [error, setError] = React.useState("")
  const [notice, setNotice] = React.useState("")
  const slotsRef = React.useRef<HTMLDivElement>(null)
  const focusSlot = () => slotsRef.current?.querySelector<HTMLButtonElement>(slot ? '[data-appointment-slot="' + slot + '"]' : '[data-appointment-slot]')?.focus()
  const restoreFocus = React.useRef(false)
  React.useEffect(() => {
    if (!booked && restoreFocus.current) {
      restoreFocus.current = false
      const focus = requestAnimationFrame(focusSlot)
      return () => cancelAnimationFrame(focus)
    }
  }, [booked, slot])
  const choose = (value: string) => { setSlot(value); setError(""); setNotice("") }
  const book = () => {
    if (booked) return
    if (!appointmentSlotLabel(slot)) { setError("请选择一个预约时段。"); focusSlot(); return }
    setError(""); setBooked(slot); setNotice("预约已记录在当前演示，未联系医生或占用真实号源。")
  }`)
    replace('<FieldLabel>Available on March 18, 2026</FieldLabel>', '<FieldLabel id="appointment-date">{day} 可预约时段（演示）</FieldLabel>')
    const original = implementation === 'aria' ? '<ToggleGroup spacing={2} defaultSelectedKeys={["slot-0"]}>' : implementation === 'base' ? '<ToggleGroup spacing={2} defaultValue={["slot-0"]}>' : '<ToggleGroup type="multiple" spacing={2} defaultValue={["slot-0"]}>'
    const controlled = implementation === 'aria' ? 'selectionMode="single" selectedKeys={slot ? [slot] : []} onSelectionChange={(keys) => choose(Array.from(keys)[0]?.toString() ?? "")} isDisabled={!!booked}' : implementation === 'base' ? 'multiple={false} value={slot ? [slot] : []} onValueChange={(values) => choose(values[0] ?? "")} disabled={!!booked}' : 'type="single" value={slot} onValueChange={choose} disabled={!!booked}'
    replace(original, `<ToggleGroup key={selectionVersion} spacing={2} className="max-w-full flex-wrap" aria-labelledby="appointment-date" aria-describedby={error ? "appointment-error" : undefined} ${controlled}>`)
    replace('{["9:00 AM", "10:30 AM", "11:00 AM", "1:30 PM"].map(', '{appointmentSlots.map(')
    replace('<CardContent className="flex flex-col gap-4">', '<CardContent ref={slotsRef} className="flex flex-col gap-4">')
    replace('<ToggleGroupItem key={time}', '<ToggleGroupItem data-appointment-slot={`slot-${index}`} key={time}')
    replace('</CardContent>', `{error && <p id="appointment-error" role="alert" className="text-sm text-destructive">{error}</p>}
        {notice && <p role="status" className="text-sm text-muted-foreground break-words">{notice}</p>}
        {booked && <div className="grid min-w-0 gap-2 rounded-md border p-3 text-sm"><p className="font-medium">{day} · {appointmentSlotLabel(booked)}</p><div className="flex flex-wrap gap-2"><Button type="button" variant="outline" size="sm" ${press}={() => { restoreFocus.current = true; setBooked(null); setNotice("可重新选择预约时段。") }}>修改预约</Button><Button type="button" variant="outline" size="sm" ${press}={() => { restoreFocus.current = true; setBooked(null); setSlot(""); setSelectionVersion((version) => version + 1); setNotice("已取消当前演示预约，未影响真实号源。") }}>取消预约</Button></div></div>}
      </CardContent>`)
    replace('<Button className="w-full">预约</Button>', `<Button type="button" className="w-full" ${disabled}={!!booked} ${press}={book}>{booked ? "已预约（演示）" : "预约"}</Button>`)
  }
  return source
}
