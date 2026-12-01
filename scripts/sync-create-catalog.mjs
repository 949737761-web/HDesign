// Read static official token data without executing upstream application code.
import fs from "node:fs"
import ts from "typescript"
const vendor = "vendor/shadcn-ui/apps/v4/registry"
function array(name, file) {
  const source = fs.readFileSync(`${vendor}/${file}`, "utf8")
  const ast = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
  let result
  function visit(node) {
    if (ts.isVariableDeclaration(node) && node.name.getText(ast) === name) result = node.initializer
    ts.forEachChild(node, visit)
  }
  visit(ast)
  while (ts.isAsExpression(result) || ts.isSatisfiesExpression(result)) result = result.expression
  if (ts.isCallExpression(result) && ts.isPropertyAccessExpression(result.expression) && ts.isArrayLiteralExpression(result.expression.expression)) result = result.expression.expression
  return result
}
function value(node) {
  if (ts.isStringLiteral(node)) return node.text
  if (ts.isObjectLiteralExpression(node)) return Object.fromEntries(node.properties.filter(property => ts.isPropertyAssignment(property) && !["icon", "type"].includes(property.name.getText().replaceAll('"', ""))).map(property => [property.name.getText().replaceAll('"', ""), value(property.initializer)]))
  if (ts.isArrayLiteralExpression(node)) return node.elements.map(value)
  throw new Error(`Unsupported static token: ${node.getText().slice(0, 70)}`)
}
const catalog = {
  snapshot: "b4a618b97e35f5dadf3a00d51f410c84a2567d4d",
  styles: value(array("STYLES", "styles.tsx")),
  baseColors: ["neutral", "stone", "zinc", "mauve", "olive", "mist", "taupe"],
  themes: value(array("THEMES", "themes.ts")),
  radii: [{ value: "default", title: "默认", radius: "0.625rem" }, { value: "none", title: "无圆角", radius: "0" }, { value: "small", title: "小", radius: "0.45rem" }, { value: "medium", title: "中", radius: "0.625rem" }, { value: "large", title: "大", radius: "0.875rem" }],
  menus: [{ value: "default", title: "默认 / 实色" }, { value: "inverted", title: "反色 / 实色" }, { value: "default-translucent", title: "默认 / 半透明" }, { value: "inverted-translucent", title: "反色 / 半透明" }],
  accents: [{ value: "subtle", title: "柔和" }, { value: "bold", title: "强调" }],
}
fs.writeFileSync("registry/create-catalog.json", JSON.stringify(catalog, null, 2) + "\n")
for (const { name } of catalog.styles) fs.copyFileSync(`${vendor}/styles/style-${name}.css`, `src/create-preview/style-${name}.css`)
console.log(`Synced ${catalog.styles.length} styles, ${catalog.baseColors.length} base colors and ${catalog.themes.length} official themes`)
