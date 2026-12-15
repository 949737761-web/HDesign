// Pass the installed Playwright CLI entry, session name and a code file.
// Using a native argv array avoids PowerShell/cmd corrupting JavaScript quotes.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import path from "node:path"
import { spawnSync } from "node:child_process"
import { readBrowserQaResult } from "./browser-qa-result.mjs"

const [cli, session, file] = process.argv.slice(2)
if (!cli || !session || !file) throw new Error("Usage: node scripts/run-browser-qa.mjs <playwright-cli.js> <session> <code-file>")
const code = `async (page) => {\n${readFileSync(file, "utf8")}\n}`
const result = spawnSync(process.execPath, [cli, "--session", session, "run-code", code], { encoding: "utf8", maxBuffer: 16 * 1024 * 1024 })
const output = result.stdout ?? ""
const { report, diagnostic, exitCode } = readBrowserQaResult(output, result.status, !!result.error)
const destination = path.join("output", "playwright", `${path.basename(file, ".js")}-${session}-result.json`)
const evidence = report && typeof report === "object" ? report : { result: "failed", diagnostic }
mkdirSync(path.dirname(destination), { recursive: true })
// Overwrite a previous pass even if this run crashes before returning JSON.
writeFileSync(destination, JSON.stringify({ ...evidence, ...(exitCode ? { result: "failed", diagnostic } : {}), checkedAt: new Date().toISOString() }, null, 2) + "\n")
if (report && typeof report === "object") console.log(JSON.stringify({ ...report, flows: Array.isArray(report.flows) ? report.flows.length : report.flows, layouts: Array.isArray(report.layouts) ? report.layouts.length : report.layouts, captures: Array.isArray(report.captures) ? report.captures.length : report.captures, report: destination }, null, 2))
else console.log(output)
if (result.stderr) process.stderr.write(result.stderr)
if (result.error) console.error(result.error.message)
if (diagnostic) console.error(diagnostic)
process.exit(exitCode)
