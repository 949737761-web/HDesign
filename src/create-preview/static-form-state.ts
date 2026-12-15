// Local specimen validation only; these records never leave the preview frame.
export type FormIssue = { field: string; message: string }
export const feedbackTopics: Record<string, string> = {
  ai: 'AI', 'accounts-and-access-controls': '账户与访问控制', billing: '账单',
  cdn: 'CDN（防火墙、缓存）', 'ci-cd': 'CI/CD（构建、部署、环境变量）',
  'dashboard-interface': '仪表盘界面（导航、界面问题）', domains: '域名',
  frameworks: '框架', 'marketplace-and-integrations': '应用市场与集成',
  observability: '可观测性（日志、监控）', storage: '存储',
}
export function validateFeedback(topic: string, message: string): FormIssue | null {
  if (!Object.hasOwn(feedbackTopics, topic)) return { field: 'topic', message: '请选择反馈主题。' }
  if (message.trim().length < 10 || message.trim().length > 2000) return { field: 'feedback', message: '请填写 10 至 2000 个字符的反馈。' }
  return null
}
export const bugSeverities: Record<string, string> = { critical: '严重', high: '高', medium: '中', low: '低' }
export const bugComponents: Record<string, string> = { dashboard: '仪表盘', auth: '身份认证', api: 'API', billing: '账单' }
export type BugDraft = { title: string; severity: string; component: string; steps: string }
export function validateBug(draft: BugDraft): FormIssue | null {
  if (draft.title.trim().length < 4 || draft.title.trim().length > 120) return { field: 'bug-title', message: '请填写 4 至 120 个字符的问题标题。' }
  if (!Object.hasOwn(bugSeverities, draft.severity)) return { field: 'bug-severity', message: '请选择有效的严重程度。' }
  if (!Object.hasOwn(bugComponents, draft.component)) return { field: 'bug-component', message: '请选择有效的组件。' }
  if (draft.steps.trim().length < 10 || draft.steps.trim().length > 4000) return { field: 'bug-steps', message: '请填写 10 至 4000 个字符的复现步骤。' }
  return null
}
export const shippingCountries: Record<string, string> = { US: '美国', CA: '加拿大', UK: '英国' }
export const shippingRegions: Record<string, Record<string, string>> = {
  US: { CA: '加利福尼亚州', NY: '纽约州', TX: '得克萨斯州' },
  CA: { ON: '安大略省', QC: '魁北克省', BC: '不列颠哥伦比亚省' },
  UK: { ENG: '英格兰', SCT: '苏格兰', WLS: '威尔士', NIR: '北爱尔兰' },
}
export type ShippingDraft = { street: string; apt: string; city: string; region: string; zip: string; country: string; isDefault: boolean }
export const initialShippingDraft = (): ShippingDraft => ({ street: '', apt: '', city: '', region: 'CA', zip: '', country: 'US', isDefault: true })
export function normalizeShipping(draft: ShippingDraft): ShippingDraft {
  return { ...draft, street: draft.street.trim(), apt: draft.apt.trim(), city: draft.city.trim(), zip: draft.zip.trim().toUpperCase().replace(/\s+/g, ' ') }
}
export function validateShipping(raw: ShippingDraft): FormIssue | null {
  const draft = normalizeShipping(raw)
  if (!draft.street || draft.street.length > 160) return { field: 'shipping-street', message: '请填写 1 至 160 个字符的街道地址。' }
  if (draft.apt.length > 80) return { field: 'shipping-apt', message: '门牌号不能超过 80 个字符。' }
  if (!draft.city || draft.city.length > 80) return { field: 'shipping-city', message: '请填写 1 至 80 个字符的城市名称。' }
  if (!Object.hasOwn(shippingCountries, draft.country)) return { field: 'shipping-country', message: '请选择有效的国家。' }
  if (!Object.hasOwn(shippingRegions[draft.country], draft.region)) return { field: 'shipping-state', message: '请选择当前国家对应的省份或地区。' }
  const patterns: Record<string, RegExp> = { US: /^\d{5}(?:-\d{4})?$/, CA: /^[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTVWXYZ] ?\d[ABCEGHJ-NPRSTVWXYZ]\d$/, UK: /^(?:GIR 0AA|[A-Z]{1,2}\d[A-Z\d]? ?\d[A-Z]{2})$/ }
  if (!patterns[draft.country].test(draft.zip)) return { field: 'shipping-zip', message: `请填写有效的${shippingCountries[draft.country]}邮政编码（示例：${({ US: '94102', CA: 'K1A 0B1', UK: 'SW1A 1AA' })[draft.country]}）。` }
  return null
}
export const appointmentSlots = ['09:00', '10:30', '11:00', '13:30']
export function nextAppointmentDay(now = new Date()) {
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
  return `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, '0')}-${String(next.getDate()).padStart(2, '0')}`
}
export function appointmentSlotLabel(value: string) {
  const index = /^slot-[0-3]$/.test(value) ? Number(value.slice(5)) : -1
  return appointmentSlots[index] ?? ''
}
