import { describe, expect, it } from 'vitest'
import { readBrowserQaResult } from '../scripts/browser-qa-result.mjs'

describe('Browser acceptance exit status', () => {
  it('accepts structured evidence and ignores the echoed source after the result', () => {
    const result = readBrowserQaResult('### Result\n{"result":"passed","checks":["route"]}\n### Ran Playwright code\nreturn "not evidence"', 0)
    expect(result.exitCode).toBe(0)
    expect(result.report).toMatchObject({ checks: ['route'] })
  })
  it('does not treat a caught browser failure as a passing process', () => {
    const result = readBrowserQaResult('### Result\r\n{"result":"failed","stage":"mobile/dialog"}\r\n### Page\r\nurl', 0)
    expect(result.exitCode).toBe(1)
    expect(result.report).toMatchObject({ stage: 'mobile/dialog' })
  })
  it('rejects CLI errors even when the process exits zero', () => {
    expect(readBrowserQaResult('### Error\nTimeout waiting for button', 0).exitCode).toBe(1)
    expect(readBrowserQaResult('### Result\n{"result":"passed"}\n### Error\nTarget closed', 0).exitCode).toBe(1)
  })
  it('rejects nonempty failure lists from older audit scripts', () => {
    for (const field of ['failures', 'failed', 'errors', 'pageErrors', 'runtime', 'geometry', 'overflow']) {
      expect(readBrowserQaResult('### Result\n' + JSON.stringify({ result: 'passed', [field]: ['regression'] }), 0).exitCode).toBe(1)
      expect(readBrowserQaResult('### Result\n' + JSON.stringify({ [field]: [] }), 0).exitCode).toBe(0)
    }
  })
  it('rejects missing, malformed, truncated or crashed results', () => {
    for (const output of ['', '### Page\nUI loaded', '### Result\n{bad}', '### Result\n{"result":', '### Result\nnull', '### Result\ntrue']) expect(readBrowserQaResult(output, 0).exitCode).toBe(1)
    expect(readBrowserQaResult('### Result\n{"result":"passed"}', 1).exitCode).toBe(1)
    expect(readBrowserQaResult('### Result\n{"result":"passed"}', null, true).exitCode).toBe(1)
  })
})
