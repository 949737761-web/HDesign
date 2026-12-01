// Pass the installed Playwright CLI entry, session name and a code file.
// Using a native argv array avoids PowerShell/cmd corrupting JavaScript quotes.
import { readFileSync } from "node:fs"
import { spawnSync } from "node:child_process"

const [cli, session, file] = process.argv.slice(2)
if (!cli || !session || !file) throw new Error("Usage: node scripts/run-browser-qa.mjs <playwright-cli.js> <session> <code-file>")
const code = `async (page) => {\n${readFileSync(file, "utf8")}\n}`
const result = spawnSync(process.execPath, [cli, "--session", session, "run-code", code], { stdio: "inherit" })
process.exit(result.status ?? 1)
