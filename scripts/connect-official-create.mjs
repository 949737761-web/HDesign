// One-time mechanical replacement of the legacy hand-composed preview region.
import fs from "node:fs"
const file = "src/App.tsx"
let source = fs.readFileSync(file, "utf8")
source = source.replace('import { SavingsTargetsCard, InvestmentCard, RecentTransactionsCard, PairDeviceCard } from "./CreateExtras"', 'import { CreateOfficialPreview } from "./CreateOfficialPreview"')
const start = source.indexOf('<section className="hd-create-canvas-shell"><div className={`hd-create-canvas')
const modes = source.indexOf('<div className="hd-create-canvas-mode">', start)
const end = source.indexOf('</div></section><Dialog open={presetDialogOpen}', modes)
if (start >= 0 && modes >= 0 && end >= 0) source = source.slice(0, start) + '<section className="hd-create-canvas-shell hd-create-official-shell"><CreateOfficialPreview query={currentQuery} mode={canvasMode} />' + source.slice(modes, end) + source.slice(end + 6)
else if (!source.includes('<CreateOfficialPreview query={currentQuery}')) throw new Error("Preview boundary not found; no changes applied")
source = source.replace('type CreateKey, ', '')
for (const name of ["showPayout", "showAddCard", "currency", "currencyOpen", "amount", "notes", "preferenceCurrency", "preferenceCurrencyOpen", "publicStatistics", "emailNotifications", "chartMetric", "calendarMonth"]) {
  source = source.replace(new RegExp(`^  const \\[${name},[^\\n]+\\r?\\n`, "m"), "")
}
source = source.replace(/^  const currencyOptions =[^\n]+\r?\n/m, "").replace(/^  const currencySymbol =[^\n]+\r?\n/m, "")
for (const dependency of ["currencyOpen", "preferenceCurrencyOpen"]) {
  for (;;) {
    const effect = source.indexOf(`  React.useEffect(() => {\n    if (!${dependency}) return`)
    if (effect < 0) break
    const closing = source.indexOf(`  }, [${dependency}])`, effect)
    if (closing < 0) throw new Error("Unterminated legacy effect")
    source = source.slice(0, effect) + source.slice(closing + `  }, [${dependency}])`.length + 1)
  }
}
const rangeStart = source.indexOf('  React.useEffect(() => {\n    const range = document.querySelector<HTMLInputElement>(".hd-create-range")')
if (rangeStart >= 0) { const next = source.indexOf('  function renderControl', rangeStart); source = source.slice(0, rangeStart) + source.slice(next) }
source = source.replace('document.querySelector(".hd-create-canvas")?.scrollIntoView', 'document.querySelector(".hd-create-official-preview")?.scrollIntoView')
fs.writeFileSync(file, source)
