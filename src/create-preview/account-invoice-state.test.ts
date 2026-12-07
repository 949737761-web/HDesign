import { describe, expect, it } from 'vitest'
import { buildInvoicePdf, demoInvoice, invoiceSubtotal, invoiceTotal, validateAccess } from './account-invoice-state'

describe('local account security demo', () => {
  it('validates email before password and focuses its field', () => {
    expect(validateAccess('invalid', '')?.field).toBe('email-address')
    expect(validateAccess('test@example.com', '123')?.field).toBe('current-password')
  })
  it('accepts trimmed emails and limits password length', () => {
    expect(validateAccess(' test@example.com ', '12345678')).toBeNull()
    expect(validateAccess('test@example.com', 'x'.repeat(129))?.field).toBe('current-password')
    expect(validateAccess('test@example.com', 'x'.repeat(128))).toBeNull()
  })
  it('can validate a recovery email without collecting a password', () => {
    expect(validateAccess('test@example.com')).toBeNull()
    expect(validateAccess(' ')).not.toBeNull()
  })
})

describe('invoice PDF encoding', () => {
  it('uses the same totals as the visible invoice', () => {
    expect(demoInvoice.items).toHaveLength(3)
    expect(invoiceSubtotal).toBe(2437)
    expect(invoiceTotal).toBe(2437)
  })
  it('writes consistent byte offsets even with binary image data', () => {
    const image = new Uint8Array([0xff, 0xd8, 0x00, 0x80, 0xff, 0xd9])
    const bytes = buildInvoicePdf(image, 1654, 2339)
    const text = new TextDecoder('latin1').decode(bytes)
    expect(text.startsWith('%PDF-1.4')).toBe(true)
    expect(text).toContain('/Length 6 >>\nstream\n')
    const xref = Number(text.match(/startxref\n(\d+)/)?.[1])
    expect(text.slice(xref, xref + 4)).toBe('xref')
    const lines = text.slice(xref).split('\n')
    for (let id = 1; id <= 5; id++) {
      const offset = Number(lines[id + 2].slice(0, 10))
      expect(text.slice(offset, offset + 7)).toBe(`${id} 0 obj`)
    }
    expect(text.endsWith('%%EOF\n')).toBe(true)
  })
  it('rejects invalid images and dimensions', () => {
    expect(() => buildInvoicePdf(new Uint8Array(4), 1, 1)).toThrow()
    expect(() => buildInvoicePdf(new Uint8Array([255, 216, 255, 217]), 0, 1)).toThrow()
  })
})
