// Playwright CLI can emit a diagnostic while its process exits with code zero.
// A successful process alone must never certify a browser acceptance run.
export function readBrowserQaResult(output, processStatus, processError = false) {
  const match = output.match(/### Result\r?\n([\s\S]*?)(?=\r?\n### |$)/)
  let report, diagnostic = ''
  if (match) {
    try {
      report = JSON.parse(match[1].trim())
      if (report === null || typeof report !== 'object') diagnostic = 'Browser QA returned no inspectable evidence.'
    }
    catch { diagnostic = 'Browser QA returned an invalid JSON result.' }
  } else diagnostic = 'Browser QA did not return a structured result.'
  if (/^### Error\s*$/m.test(output)) diagnostic = 'Playwright CLI reported an error.'
  if (processError || processStatus !== 0) diagnostic = 'Playwright CLI did not finish successfully.'
  const failureFields = ['failures', 'failed', 'errors', 'pageErrors', 'runtime', 'geometry', 'overflow']
  const hasFailures = failureFields.some(field => Array.isArray(report?.[field]) && report[field].length > 0)
  const failed = !!diagnostic || report?.result === 'failed' || hasFailures
  return { report, diagnostic, exitCode: failed ? 1 : 0 }
}
