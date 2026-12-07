import { describe, expect, it } from 'vitest'
import { MAX_LOCAL_FILE_BYTES, localFileKey, mergeLocalFiles, normalizeBankAccount, validateInvitations, validatePayout } from './workflow-state'
const file = (name = 'report.pdf', size = 123, type = 'application/pdf') => ({ name, size, type, lastModified: 1 })
describe('Create local file selection', () => {
  it('accepts supported files at the limit, preserves metadata without file contents', () => {
    const result = mergeLocalFiles([], [file('REPORT.PDF', MAX_LOCAL_FILE_BYTES), file('scan.jpg', 10, 'image/jpeg'), file('image.png', 10, '')])
    expect(result.added).toBe(3)
    expect(result.errors).toEqual([])
    expect(Object.keys(result.files[0]).sort()).toEqual(['lastModified', 'name', 'size', 'type'])
  })
  it('rejects extension and MIME mismatch, empty and oversized files', () => {
    const result = mergeLocalFiles([], [file('run.exe'), file('report.pdf', 12, 'image/png'), file('empty.pdf', 0), file('large.pdf', MAX_LOCAL_FILE_BYTES + 1)])
    expect(result.files).toEqual([])
    expect(result.errors).toHaveLength(4)
  })
  it('deduplicates within and across batches and allows reselecting after removal', () => {
    const result = mergeLocalFiles([file()], [file(), file('other.pdf'), file('other.pdf')])
    expect(result.files).toHaveLength(2)
    expect(result.errors).toHaveLength(2)
    expect(mergeLocalFiles(result.files.filter(item => localFileKey(item) !== localFileKey(file())), [file()]).added).toBe(1)
  })
  it('caps the accumulated queue, not merely each new selection', () => {
    const previous = Array.from({ length: 9 }, (_, i) => file(`${i}.pdf`))
    const result = mergeLocalFiles(previous, [file('new.pdf'), file('overflow.pdf')])
    expect(result.files).toHaveLength(10)
    expect(result.errors[0]).toContain('最多选择 10')
    expect(previous).toHaveLength(9)
  })
})
describe('Create invitation draft', () => {
  const initial = [{ id: 1, email: 'alex@example.com', role: 'editor' }]
  it('validates roles without translating their stable IDs', () => {
    expect(validateInvitations(initial)).toBeNull()
    expect(validateInvitations([{ ...initial[0], role: '编辑者' }])?.message).toContain('角色')
  })
  it('rejects invalid addresses and case-insensitive duplicates', () => {
    expect(validateInvitations([{ ...initial[0], email: 'bad email' }])?.index).toBe(0)
    expect(validateInvitations([...initial, { id: 2, email: ' ALEX@EXAMPLE.COM ', role: 'viewer' }])?.index).toBe(1)
  })
  it('checks row bounds', () => {
    expect(validateInvitations([])).not.toBeNull()
    expect(validateInvitations(Array.from({ length: 7 }, (_, i) => ({ id: i, email: `${i}@example.com`, role: 'viewer' })))).not.toBeNull()
  })
})
describe('Create payout draft - format only', () => {
  const bank = { holder: 'HDesign 演示工作室', method: 'bank' as const, bank: 'DE89 3704 0044 0532 0130 00', paypal: '' }
  it('normalizes bank account formatting and accepts numeric sample accounts', () => {
    expect(normalizeBankAccount(bank.bank)).toBe('DE89370400440532013000')
    expect(validatePayout(bank)).toBeNull()
    expect(validatePayout({ ...bank, bank: '6222020000000000' })).toBeNull()
  })
  it('associates holder and account errors with the actual input IDs', () => {
    expect(validatePayout({ ...bank, holder: ' ' })?.field).toBe('account-holder')
    expect(validatePayout({ ...bank, bank: '123' })?.field).toBe('iban')
  })
  it('uses the selected method only and keeps both draft values independent', () => {
    expect(validatePayout({ ...bank, method: 'paypal', paypal: 'demo@example.com', bank: '' })).toBeNull()
    expect(validatePayout({ ...bank, method: 'paypal', paypal: 'invalid' })?.message).toContain('PayPal')
  })
})
