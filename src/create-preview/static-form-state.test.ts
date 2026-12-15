import { describe, expect, it } from 'vitest'
import { appointmentSlotLabel, initialShippingDraft, nextAppointmentDay, normalizeShipping, validateBug, validateFeedback, validateShipping } from './static-form-state'

describe('Create local feedback and bug reports', () => {
  it('requires a known topic and bounded trimmed feedback', () => {
    expect(validateFeedback('unknown', '反馈说明内容足够长用于测试')?.field).toBe('topic')
    expect(validateFeedback('billing', '    short    ')?.field).toBe('feedback')
    expect(validateFeedback('billing', '测'.repeat(2001))?.field).toBe('feedback')
    expect(validateFeedback('billing', '反馈说明内容足够长用于测试')).toBeNull()
  })
  it('rejects unknown report selections and validates real steps', () => {
    const draft = { title: '按钮无法正常提交', severity: 'medium', component: 'dashboard', steps: '打开预览页面，点击提交后没有反馈。' }
    expect(validateBug(draft)).toBeNull()
    expect(validateBug({ ...draft, title: ' x ' })?.field).toBe('bug-title')
    expect(validateBug({ ...draft, severity: '严重' })?.field).toBe('bug-severity')
    expect(validateBug({ ...draft, component: 'unknown' })?.field).toBe('bug-component')
    expect(validateBug({ ...draft, steps: '测'.repeat(4001) })?.field).toBe('bug-steps')
  })
})
describe('Create shipping validation', () => {
  const draft = { ...initialShippingDraft(), street: ' 123 Main Street ', city: ' San Francisco ', zip: '94102' }
  it('normalizes without mutating the draft and accepts US ZIP+4', () => {
    expect(validateShipping(draft)).toBeNull()
    expect(validateShipping({ ...draft, zip: '94102-1234' })).toBeNull()
    expect(normalizeShipping(draft).street).toBe('123 Main Street')
    expect(draft.street).toBe(' 123 Main Street ')
  })
  it('requires country and matching region and validates postal formats by country', () => {
    expect(validateShipping({ ...draft, country: 'CA' })?.field).toBe('shipping-state')
    expect(validateShipping({ ...draft, country: 'CA', region: 'ON', zip: 'k1a 0b1' })).toBeNull()
    expect(validateShipping({ ...draft, country: 'UK', region: 'ENG', zip: 'SW1A 1AA' })).toBeNull()
    expect(validateShipping({ ...draft, country: 'UK', region: 'ENG', zip: '94102' })?.field).toBe('shipping-zip')
    expect(validateShipping({ ...draft, country: '__proto__' })?.field).toBe('shipping-country')
    expect(validateShipping({ ...draft, city: ' ' })?.field).toBe('shipping-city')
  })
})
describe('Create appointment sample', () => {
  it('uses the next local calendar day across year boundaries', () => {
    expect(nextAppointmentDay(new Date(2026, 11, 31, 23, 59))).toBe('2027-01-01')
    expect(nextAppointmentDay(new Date(2028, 1, 28))).toBe('2028-02-29')
  })
  it('accepts one of the four fixed slot IDs only', () => {
    expect(appointmentSlotLabel('slot-1')).toBe('10:30')
    for (const value of ['', 'slot-4', 'slot-01', 'slot-1extra']) expect(appointmentSlotLabel(value)).toBe('')
  })
})
