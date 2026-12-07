// Validation for local Create specimens. No files or account data leave the page.
export const MAX_LOCAL_FILES = 10
export const MAX_LOCAL_FILE_BYTES = 10 * 1024 * 1024
export type LocalFileInfo = { name: string; size: number; type: string; lastModified: number }
export const localFileKey = (file: LocalFileInfo) => JSON.stringify([file.name, file.size, file.type, file.lastModified])
export function mergeLocalFiles(previous: LocalFileInfo[], incoming: LocalFileInfo[]) {
  const files = [...previous], errors: string[] = []
  const types: Record<string, string> = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', pdf: 'application/pdf' }
  for (const file of incoming) {
    const extension = file.name.split('.').pop()?.toLowerCase() ?? ''
    let error = ''
    if (!types[extension] || (file.type && file.type !== types[extension])) error = '仅支持 PNG、JPG 和 PDF 文件。'
    else if (!Number.isFinite(file.size) || file.size <= 0) error = '不能选择空文件。'
    else if (file.size > MAX_LOCAL_FILE_BYTES) error = '单个文件不能超过 10MB。'
    else if (files.some(item => localFileKey(item) === localFileKey(file))) error = '已选择该文件，不重复添加。'
    else if (files.length >= MAX_LOCAL_FILES) error = '最多选择 10 个文件，请先移除部分文件。'
    if (error) errors.push(`${file.name}：${error}`)
    else files.push({ name: file.name, size: file.size, type: file.type, lastModified: file.lastModified })
  }
  return { files, errors, added: files.length - previous.length }
}
export type InvitationDraft = { id: number; email: string; role: string }
export const invitationRoles: Record<string, string> = { admin: '管理员', editor: '编辑者', viewer: '查看者' }
export const validEmail = (value: string) => value.length <= 254 && /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(value)
export function validateInvitations(invites: InvitationDraft[]) {
  const seen = new Set<string>()
  for (const [index, invite] of invites.entries()) {
    const email = invite.email.trim().toLowerCase()
    if (!validEmail(email)) return { index, message: `第 ${index + 1} 行请输入有效的邮箱地址。` }
    if (seen.has(email)) return { index, message: `第 ${index + 1} 行的邮箱重复，请使用不同邮箱。` }
    if (!Object.hasOwn(invitationRoles, invite.role)) return { index, message: `第 ${index + 1} 行请选择有效的成员角色。` }
    seen.add(email)
  }
  if (!invites.length || invites.length > 6) return { index: 0, message: '每次请填写 1 至 6 位成员。' }
  return null
}
export type PayoutDraft = { holder: string; method: 'bank' | 'paypal'; bank: string; paypal: string }
export const normalizeBankAccount = (value: string) => value.replace(/[\s-]/g, '').toUpperCase()
export function validatePayout(draft: PayoutDraft) {
  if (!draft.holder.trim() || draft.holder.trim().length > 80) return { field: 'account-holder', message: '请输入 1 至 80 个字符的账户持有人。' }
  if (draft.method === 'paypal') {
    if (!validEmail(draft.paypal.trim())) return { field: 'iban', message: '请输入有效的 PayPal 邮箱。' }
  } else {
    const account = normalizeBankAccount(draft.bank)
    if (!/^(?:\d{6,34}|[A-Z]{2}\d{2}[A-Z0-9]{11,30})$/.test(account)) return { field: 'iban', message: '请输入 6 至 34 位数字账户，或符合格式的 IBAN。此处不验证真实账户或 IBAN 校验码。' }
  }
  return null
}
