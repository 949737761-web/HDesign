export function readBrowserQaResult(output: string, processStatus: number | null, processError?: boolean): {
  report: unknown
  diagnostic: string
  exitCode: number
}
