export type AccessError = { field: 'email-address' | 'current-password'; message: string }

export function validateAccess(email: string, password?: string): AccessError | null {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || email.trim().length > 254) {
    return { field: 'email-address', message: '请输入有效的邮箱地址。' }
  }
  if (password !== undefined && (password.length < 8 || password.length > 128)) {
    return { field: 'current-password', message: '演示密码需为 8–128 个字符；此处不会进行真实身份验证。' }
  }
  return null
}

export const demoInvoice = {
  id: 'INV-2847',
  due: '2026 年 3 月 30 日',
  items: [
    { item: '设计系统许可', qty: 1, unitPrice: 499 },
    { item: '优先支持', qty: 12, unitPrice: 99 },
    { item: '定制组件', qty: 3, unitPrice: 250 },
  ],
  tax: 0,
} as const

export const invoiceSubtotal = demoInvoice.items.reduce((sum, item) => sum + item.qty * item.unitPrice, 0)
export const invoiceTotal = invoiceSubtotal + demoInvoice.tax
export const invoiceCurrency = (value: number) => new Intl.NumberFormat('zh-CN', { style: 'currency', currency: 'USD' }).format(value)

// One-page image PDF: byte offsets must be calculated on encoded bytes, not JS strings.
// Canvas supplies the Chinese glyphs without depending on a PDF viewer's installed fonts.
export function buildInvoicePdf(jpeg: Uint8Array, width: number, height: number): Uint8Array {
  if (!Number.isSafeInteger(width) || !Number.isSafeInteger(height) || width <= 0 || height <= 0 || jpeg.length < 4 || jpeg[0] !== 0xff || jpeg[1] !== 0xd8) throw new Error('无效的发票图像。')
  const encoder = new TextEncoder()
  const chunks: Uint8Array[] = []
  const offsets = [0]
  let length = 0
  const add = (chunk: string | Uint8Array) => { const bytes = typeof chunk === 'string' ? encoder.encode(chunk) : chunk; chunks.push(bytes); length += bytes.length }
  const object = (id: number, value: string) => { offsets[id] = length; add(`${id} 0 obj\n${value}\nendobj\n`) }
  add('%PDF-1.4\n')
  object(1, '<< /Type /Catalog /Pages 2 0 R >>')
  object(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>')
  object(3, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /InvoiceImage 4 0 R >> >> /Contents 5 0 R >>')
  offsets[4] = length
  add(`4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`)
  add(jpeg)
  add('\nendstream\nendobj\n')
  const content = 'q\n595.28 0 0 841.89 0 0 cm\n/InvoiceImage Do\nQ\n'
  object(5, `<< /Length ${encoder.encode(content).length} >>\nstream\n${content}endstream`)
  const xref = length
  add('xref\n0 6\n0000000000 65535 f \n')
  for (const offset of offsets.slice(1)) add(`${String(offset).padStart(10, '0')} 00000 n \n`)
  add(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`)
  const result = new Uint8Array(length)
  let cursor = 0
  for (const chunk of chunks) { result.set(chunk, cursor); cursor += chunk.length }
  return result
}

export async function downloadInvoicePdf(paid: boolean): Promise<void> {
  await document.fonts.load('28px "Noto Sans SC Variable"')
  await document.fonts.ready
  const canvas = document.createElement('canvas')
  canvas.width = 1654; canvas.height = 2339
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('当前浏览器无法创建 PDF 图像，请重试。')
  ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, canvas.width, canvas.height)
  const text = (value: string, x: number, y: number, size = 28, color = '#262626', align: CanvasTextAlign = 'left') => {
    ctx.font = `${size}px "Noto Sans SC Variable", sans-serif`; ctx.fillStyle = color; ctx.textAlign = align; ctx.fillText(value, x, y)
  }
  const rule = (y: number) => { ctx.strokeStyle = '#e5e5e5'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(120, y); ctx.lineTo(1534, y); ctx.stroke() }
  text('HDesign', 120, 180, 48, '#1c8da0')
  text('发票明细 · ' + demoInvoice.id, 120, 280, 40)
  text('到期日期：' + demoInvoice.due + '（示例）', 120, 350, 26, '#666666')
  text(paid ? '状态：已完成本地支付演示' : '状态：待处理', 120, 410, 26)
  rule(460)
  text('项目', 120, 530); text('数量', 930, 530, 28, undefined, 'right'); text('单价', 1210, 530, 28, undefined, 'right'); text('金额', 1534, 530, 28, undefined, 'right')
  demoInvoice.items.forEach((item, index) => {
    const y = 630 + index * 105
    text(item.item, 120, y); text(String(item.qty), 930, y, 28, undefined, 'right'); text(invoiceCurrency(item.unitPrice), 1210, y, 28, undefined, 'right'); text(invoiceCurrency(item.qty * item.unitPrice), 1534, y, 28, undefined, 'right')
  })
  rule(920)
  text('小计', 1050, 1000); text(invoiceCurrency(invoiceSubtotal), 1534, 1000, 28, undefined, 'right')
  text('税额', 1050, 1070); text(invoiceCurrency(demoInvoice.tax), 1534, 1070, 28, undefined, 'right')
  text('总额', 1050, 1160, 34); text(invoiceCurrency(invoiceTotal), 1534, 1160, 34, '#1c8da0', 'right')
  text('此文件为前端演示明细，不是正式财税票据。', 120, 1370, 26, '#666666')
  text('本地演示不扣款，也不产生真实交易。', 120, 1420, 26, '#666666')
  text('刷新页面后，演示状态将被清除。', 120, 1470, 26, '#666666')
  const image = await new Promise<Blob>((resolve, reject) => canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('PDF 图像生成失败。')), 'image/jpeg', 0.95))
  const bytes = buildInvoicePdf(new Uint8Array(await image.arrayBuffer()), canvas.width, canvas.height)
  const url = URL.createObjectURL(new Blob([bytes as BlobPart], { type: 'application/pdf' }))
  try {
    const link = document.createElement('a')
    link.href = url; link.download = `HDesign-${demoInvoice.id}.pdf`
    document.body.append(link); link.click(); link.remove()
  } finally { window.setTimeout(() => URL.revokeObjectURL(url), 60000) }
}
