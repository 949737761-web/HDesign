import fs from "node:fs"
import path from "node:path"
import ts from "typescript"

const root = "vendor/shadcn-ui/apps/v4"
const upstream = root + "/registry/new-york-v4/charts"
const output = "src/charts"
const registryPath = "registry/registry.json"
const registry = JSON.parse(fs.readFileSync(registryPath, "utf8"))
const snapshot = registry.upstream.snapshot
const order = fs.readFileSync(root + "/app/(app)/charts/charts.tsx", "utf8")
const icons = {
  Activity: "IconActivity", ArrowDownFromLine: "IconArrowBarDown",
  ArrowUpFromLine: "IconArrowBarUp", Footprints: "IconShoe",
  GitCommitVertical: "IconGitCommit", TrendingDown: "IconTrendingDown",
  TrendingUp: "IconTrendingUp", Waves: "IconRipple",
}
const types = { area: "面积图", bar: "柱状图", line: "折线图", pie: "饼图", radar: "雷达图", radial: "径向图", tooltip: "图表提示" }
const variants = {
  Active: "高亮", Advanced: "高级", Axes: "坐标轴", "Custom Dots": "自定义数据点",
  "Custom Label": "自定义标签", "Custom label": "自定义标签", Default: "基础",
  Donut: "环形", "Donut Active": "高亮环形", "Donut with Text": "带中心文字",
  Dots: "数据点", "Dots Colors": "彩色数据点", Formatter: "格式化", Gradient: "渐变",
  Grid: "网格", "Grid Circle": "圆形网格", "Grid Circle - No lines": "无径向线",
  "Grid Circle Filled": "填充圆形网格", "Grid Custom": "自定义网格",
  "Grid Filled": "填充网格", "Grid None": "无网格", Horizontal: "横向", Icons: "图标",
  Interactive: "交互式", Label: "标签", "Label Formatter": "格式化标题", "Label List": "标签列表",
  Legend: "图例", "Line Indicator": "线型指示器", Linear: "直线", "Lines Only": "线框",
  Mixed: "混合", Multiple: "多系列", Negative: "正负值", "No Indicator": "无指示器",
  "No Label": "无标题", "Radius Axis": "径向坐标轴", "Separator None": "无分隔线",
  Shape: "自定义形状", Stacked: "堆叠", "Stacked + Legend": "堆叠与图例",
  "Stacked Expanded": "百分比堆叠", Step: "阶梯", Text: "中心文字",
}
const copy = {
  Desktop: "桌面端", Mobile: "移动端", Other: "其他", Visitors: "访客",
  "Page Views": "浏览量", Activities: "活动", Running: "跑步", Swimming: "游泳",
  "Last 3 months": "最近 3 个月", "Last 30 days": "最近 30 天", "Last 7 days": "最近 7 天",
  "Select a value": "选择时间范围", "Select a month": "选择月份",
  "Showing total visitors for the last 3 months": "展示最近 3 个月的访客总数",
  "Showing total visitors for the last 6 months": "展示最近 6 个月的访客总数",
  "Showing total visitors for the last 6months": "展示最近 6 个月的访客总数",
  "Trending up by 5.2% this month": "本月增长 5.2%",
  "January - June 2024": "2024 年 1–6 月", "January - May 2024": "2024 年 1–5 月",
  "for the last 6 months": "最近 6 个月", "This month": "本月",
}
const monthLabels = Object.fromEntries(["January", "February", "March", "April", "May", "June"].map((month, index) => [month, (index + 1) + " 月"]))
Object.assign(copy, monthLabels)
for (const [type, title] of Object.entries(types)) {
  const english = type === "tooltip" ? "Tooltip" : type[0].toUpperCase() + type.slice(1) + " Chart"
  copy[english] = title
  for (const [variant, label] of Object.entries(variants)) copy[english + " - " + variant] = title + " · " + label
}

function localize(source, name) {
  const ast = ts.createSourceFile(name + ".tsx", source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
  const edits = []
  function visit(node) {
    if (ts.isJsxText(node)) {
      const original = source.slice(node.pos, node.end)
      const translated = copy[original.trim()]
      if (translated) edits.push([node.pos, node.end, original.replace(original.trim(), translated)])
    } else if (ts.isStringLiteral(node) && copy[node.text]) {
      edits.push([node.getStart(ast), node.end, JSON.stringify(copy[node.text])])
    }
    ts.forEachChild(node, visit)
  }
  visit(ast)
  for (const [start, end, value] of edits.reverse()) source = source.slice(0, start) + value + source.slice(end)
  return source
}

const groups = {}
const chartItems = []
fs.mkdirSync(output + "/examples", { recursive: true })
for (const [type, title] of Object.entries(types)) {
  const section = order.match(new RegExp("  " + type + ": \\[([\\s\\S]*?)\\n  \\],"))?.[1]
  if (!section) throw new Error("Missing upstream chart group " + type)
  groups[type] = [...section.matchAll(/id: "(chart-[^"]+)",\s*component: (\w+),?(?:\s*(fullWidth: true),?)?/g)].map(([, name, component, wide]) => {
    const file = output + "/examples/" + name + ".tsx"
    let source = fs.readFileSync(upstream + "/" + name + ".tsx", "utf8").replaceAll("\r\n", "\n")
    const heading = source.match(/<CardTitle(?: [^>]*)?>([^<]+)<\/CardTitle>/)?.[1]?.trim()
    const chartTitle = copy[heading] ?? title
    source = localize(source, name)
      .replaceAll('from "@/registry/new-york-v4/ui/', 'from "../../blocks/ui/')
      .replaceAll('toLocaleDateString("en-US"', 'toLocaleDateString("zh-CN"')
      .replace(/import \{ ([^}]+) \} from "lucide-react"/g, (_, names) => {
        const imports = names.split(", ").map(icon => {
          if (!icons[icon]) throw new Error("Unmapped chart icon: " + icon)
          return icons[icon] + " as " + icon
        })
        return 'import { ' + imports.join(", ") + ' } from "@tabler/icons-react"'
      })
    if (name === "chart-area-interactive") {
      source = source.replace("hidden w-[160px] rounded-lg sm:ml-auto sm:flex", "flex w-[160px] max-w-full rounded-lg sm:ml-auto")
        .replace("展示最近 3 个月的访客总数", '{timeRange === "7d" ? "展示最近 7 天的访客总数" : timeRange === "30d" ? "展示最近 30 天的访客总数" : "展示最近 3 个月的访客总数"}')
    }
    if (name === "chart-radar-label-custom") {
      source = source.replace("x, y, textAnchor, index, ...props", "x, y, textAnchor, index")
        .replace("                    {...props}", '                    fill="currentColor"')
    }
    fs.writeFileSync(file, "// Adapted from shadcn/ui (MIT), snapshot " + snapshot + ".\n" + source.trimEnd() + "\n\nexport default " + component + "\n")
    chartItems.push({ name, title: chartTitle, type: "registry:block", categories: ["charts", type], registryDependencies: ["chart-gallery-primitives"], files: [{ path: file, type: "registry:component" }], meta: { requiresTailwind: true, snapshot } })
    return { name, title: chartTitle, wide: Boolean(wide) }
  })
}
const actual = fs.readdirSync(upstream).filter(name => /^chart-.*\.tsx$/.test(name)).length
if (chartItems.length !== actual || new Set(chartItems.map(item => item.name)).size !== actual) {
  throw new Error("Chart catalog includes " + chartItems.length + " examples, upstream contains " + actual)
}
const primitives = registry.items.find(item => item.name === "block-primitives")
if (!primitives) throw new Error("Run workspace block sync first")
const needed = new Set(["card.tsx", "chart.tsx", "select.tsx", "LICENSE.md"])
const chartPrimitives = {
  name: "chart-gallery-primitives", title: "图表示例基础源码", type: "registry:lib",
  dependencies: ["@tabler/icons-react", "radix-ui", "recharts", "tailwindcss", "@tailwindcss/postcss", "tw-animate-css", "clsx", "tailwind-merge"],
  files: [...primitives.files.filter(file => needed.has(path.basename(file.path))), { path: "src/lib/utils.ts", type: "registry:lib" }],
  meta: { requiresTailwind: true, snapshot },
}
registry.items = [...registry.items.filter(item => item.name !== chartPrimitives.name && !item.categories?.includes("charts")), chartPrimitives, ...chartItems]
fs.writeFileSync(registryPath, JSON.stringify(registry, null, 2) + "\n")
fs.writeFileSync(output + "/catalog.json", JSON.stringify(groups, null, 2) + "\n")
console.log("Adapted " + chartItems.length + " chart examples from the pinned MIT source.")
