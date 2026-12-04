const root = new URL('/HDesign/', page.url())
const assert = (value, message) => { if (!value) throw new Error(message) }
const metadata = []
page.on('response', response => { if (/\/assets\/docs\//.test(response.url())) metadata.push(response.url()) })
for (const [path, expected] of [['docs/components/base/dialog/', '/components/base/dialog-'], ['docs/ai-elements/radix/tool/', '/ai-elements/radix/tool-']]) {
  metadata.length = 0
  await page.goto(new URL(path, root).href)
  await page.locator('.hd-official-component-doc h1').waitFor()
  assert(metadata.length === 1 && metadata[0].includes(expected), 'Unrelated documentation was loaded: ' + JSON.stringify(metadata))
}
const resources = await page.evaluate(() => performance.getEntriesByType('resource').filter(entry => entry.name.includes('OfficialComponentDoc-')).map(entry => ({ url: entry.name, decoded: entry.decodedBodySize })))
assert(resources.length === 1 && resources[0].decoded > 0 && resources[0].decoded < 400000, 'Component document bundle exceeds budget: ' + JSON.stringify(resources))
return { result: 'passed', perRouteMetadataRequests: 1, componentDocumentBundle: resources[0].decoded, priorBundle: 2073365 }
