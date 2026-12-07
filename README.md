# HDesign 医疗级前端组件系统

基于 shadcn/ui 开源源码与工程方法构建，融合 Figma 医疗视觉规范和 Tabler Icons 的垂直类前端组件系统。

## 当前实现

- React 19 + TypeScript + Vite
- Create 的里程碑、社交链接、通知偏好和转账卡片在 Base UI / Radix / React Aria 三套实现中支持校验、保存 / 取消及可核对的本地状态；转账仅更新样例余额。
- 文件选择 / 拖放、团队邀请和收款设置卡片提供可核对的本地队列、记录与脱敏摘要，包含校验、恢复和错误反馈；不会上传文件、发送邀请邮件或绑定真实账户。
- 账户访问和发票卡片支持表单校验、密码重置请求记录、归档 / 恢复、支付确认 / 演示回执及真实 PDF 下载。所有账户和支付操作仅更新本地状态；PDF 为 A4 图像型演示明细，不是正式财税票据。
- Noto Sans SC 字体和 Figma-derived HDesign Token
- Tabler Icons 官方图标适配层
- HDesign 官方 Logo 素材（`public/assets/hdesign-logo.png`）
- Radix headless primitives 封装
- 基础组件：Button、Input、Textarea、Field、Form、Select、Tabs、Accordion、Card、Badge、Dialog、Drawer、Popover、Tooltip、Checkbox、Radio、Switch、Empty、Pagination、Search Field
- 医疗组件：Patient Summary、Charge Item Row、Charge Items Card、Recommendation Drawer、Charge Project List、Charge Detail Panel、Cashier Patient Editor、Cashier Benefits Panel
- Registry 元数据和本地校验脚本（当前 168 个 HDesign 条目，含图表、区块与内部基础条目）
- 登录 / 注册各 5 个、仪表盘 1 个、侧边栏 16 个上游适配区块，支持真实响应式预览、源码浏览、CLI 安装
- `vendor/shadcn-ui` 完整上游源码快照与适配说明
- shadcn/ui `new-york-v4` 官方核心 UI 源码清单（61 个组件文件）与复制命令
- 响应式收费工作台 Playground

本地查看已构建网站：先执行 `npm run build`，再执行 `npm run preview`，打开 `http://127.0.0.1:5174`。开发热更新仍使用 `npm run dev -- --port 5174`；本轮组件回归与交付优先使用生产预览。

源码仓库：[949737761-web/HDesign](https://github.com/949737761-web/HDesign)。GitHub Pages 预览目标：[HDesign 在线预览](https://949737761-web.github.io/HDesign/)。`main` 分支通过 GitHub Actions 自动构建部署，具体配置见 [部署说明](docs/github-pages.md)。链接是否已上线，以 Actions 部署结果为准。

## 作为组件库使用

当前已验证本地构建、CLI 源码安装与消费项目构建；公共 npm 发布仍暂停。可在本地通过打包产物消费：

在本仓库执行 `npm pack` 后，在消费项目安装生成的 `.tgz` 文件（替换为实际文件路径），或直接使用下文的本地 CLI。

```bash
npm install ../HDesign/hdesign-medical-ui-0.1.0.tgz
```

```tsx
import { Button, SearchField, PatientSummary } from "hdesign-medical-ui"
import "hdesign-medical-ui/styles.css"

export function Example() {
  return <Button onClick={() => console.log("确认")}>确认收费</Button>
}
```

本地开发时可以直接使用库构建：

```bash
npm run build:lib
```

产物为 `dist-lib/hdesign-medical-ui.js`、`dist-lib/hdesign-medical-ui.css` 和 TypeScript 声明文件；应用预览仍输出到 `dist/`。

## Create 项目与预设

Create 的“获取代码”弹窗提供新项目、现有项目与主题变量三种模式。选中的框架、Monorepo、RTL、光标和组件库会进入分享链接与命令；包管理器选择保存在浏览器本地。公共 npm 发布仍暂停，当前可从仓库运行：

```bash
node scripts/hdesign-ui.mjs create my-app --template vite --library aria --theme hdesign
node scripts/hdesign-ui.mjs create my-workspace --template next --library base --monorepo --rtl
```

创建后进入项目运行 `npm install` / `npm run dev`；Monorepo 使用 `pnpm install` / `pnpm dev`。生成器复制固定 shadcn/ui 快照的 Next.js、Vite、TanStack Start、React Router、Astro 模板，接入所选组件、Token、样式与一个可点击示例。它不会自动安装依赖。Laravel 先用官方 `laravel new` 创建 React Starter Kit；初始化能识别 `resources/js`。

```bash
node scripts/hdesign-ui.mjs apply --cwd ../my-app --library aria --theme blue
node scripts/hdesign-ui.mjs apply --cwd ../my-app --only theme --theme blue
node scripts/hdesign-ui.mjs apply --cwd ../my-app --only font --font geist
```

`apply` 更新配置和独立 CSS 区段，保留组件源码；完整预设切换组件库会停止，避免混装 API。对生成的项目，样式切换同步根元素的 `style-*` 类。Monorepo 从 `packages/ui` 执行预设与组件源码命令。需要自行接入的现有项目按 CLI 输出设置根类和全局样式。

`npm run test:create` 验证 30 组模板生成和修改保护。五种框架的 Base UI 单项目与 Monorepo 均已实际安装、生产构建及浏览器点击；Vite 的 React Aria 和 Radix 单项目同样通过。生成通过不等于所有实现组合均完成运行验证，Laravel 目前只验证了既有 React Starter Kit 结构的源码写入。具体边界见 [还原核验](docs/parity-audit.md)。

## 官方组件源码接入

截至 2026-12-01，已接入 66 类组件文档，提供 Base UI / React Aria / Radix 三套实现。React Aria 对应 64 类文档；官方没有提供的 Menubar / Navigation Menu 会明确标记，不以其他实现替代。原固定快照之外，Code Block / Trace 官方新增源码由 `vendor/shadcn-additions/manifest.json` 记录独立提交号与 SHA-256。页面可切换对应版本，查看真实示例、组合结构、API 与源码。Aria / Radix 通知保留官方 Sonner 实现；数据表格与日期选择器按组合安装；排版页以工具类示例安装。覆盖数量不代表每个状态和全部像素均已验收，逐项记录见 `docs/parity-audit.md`。

```bash
node scripts/hdesign-ui.mjs source add button dialog input --base base --cwd ../your-app
node scripts/hdesign-ui.mjs source add button dialog input --base radix --cwd ../another-app
node scripts/hdesign-ui.mjs source add button dialog select --base aria --cwd ../aria-app
node scripts/hdesign-ui.mjs source add dialog-demo combobox-demo calendar-demo --base aria --cwd ../aria-app
node scripts/hdesign-ui.mjs source add date-picker-demo drawer-demo --base base --cwd ../your-app
node scripts/hdesign-ui.mjs source add data-table-demo sidebar-demo questionnaire-validation --base radix --cwd ../another-app
node scripts/hdesign-ui.mjs source add code-block trace --base base --cwd ../your-app
node scripts/hdesign-ui.mjs source add code-block-demo trace-demo --base radix --cwd ../another-app
```

默认使用 `src/components/ui` 与 `@/*`；检测到 React Router 配置时使用 `app/components/ui`，并保留已有的 `~/*` 别名。完整示例写入 `components/examples`，所需 UI、hooks、Markdown / 消息动画、图片 / 链接适配器、Tabler 图标、8 种官方样式与 MIT 许可证一起递归复制，并补充 package.json 依赖清单。完成后运行包管理器安装依赖。`all` 只安装基础组件；完整示例按名称显式安装。

```tsx
import "@/styles/hdesign-official.css"
import { Button } from "@/components/ui/button"
// 根 html 元素加入 className="style-nova"；深色时加入 dark。
// 使用消息类官方 Rhea 示例时，将示例容器设置为 className="style-rhea"。
```

三套实现使用各自的官方 API：Base UI 通常使用 `render`，Radix 通常使用 `asChild`；React Aria 使用 `onPress`、`isDisabled`、`isOpen`、`selectedKey` 等对应属性，日期值使用 `@internationalized/date`。不要在同一组件目录混装不同实现。已有不同内容时安装器会停止，保留用户修改；检查后再决定是否使用 `--overwrite`。React Aria 消费应用请在根部使用 `I18nProvider locale="zh-CN"`，需要 RTL 时使用对应语言环境。

`npm run sync:component-docs` 从固定上游快照生成这些文件，行为修正在 `scripts/official-doc-enhancements.mjs`，中文内容位于 `scripts/component-doc-*.json` 与 `scripts/ai-element-*.json`。`npm run test:official-source` 验证消费端的三套实现、React Router 别名、依赖、TypeScript、Tailwind 与覆盖保护。它是本地验证，不代表公共 npm 发布。

## AI Elements 组合源码

`/docs/ai-elements/` 提供 21 类官方组合模式，包含对话、消息、提示输入、模型选择、计划、任务队列、工具调用、确认、检查点与子代理等。三套实现共 63 个文档页、96 个独立示例，使用同一份源码安装器递归安装依赖。

```bash
node scripts/hdesign-ui.mjs source add prompt-input-demo tool-demo queue-demo --base base --cwd ../your-app
```

```tsx
import "@/styles/hdesign-official.css"
import { PromptInputDemo } from "@/components/examples/prompt-input-demo"

export function Example() {
  return <div className="style-rhea"><PromptInputDemo /></div>
}
```

这些组合使用本地预设数据。输入、附件、检查点、状态流与确认可在浏览器体验；模型服务、工具执行、文件上传存储与鉴权由消费项目接入。文档逐页加载，`npm run test:doc-pages` 校验 259 个组件与 AI 文档的数据、源码入口及索引一致。

以下为既有 HDesign 封装及旧上游源码的安装入口，API 与上述官方 Nova 入口分别维护。

```bash
node scripts/hdesign-ui.mjs init --preset b0 --cwd ../my-app
node scripts/hdesign-ui.mjs add button input select --cwd ../my-app
```

`init` 会生成可编辑的 `components.json` 和 `src/styles/tokens.css`。Create 页选择的颜色、圆角、字体等配置会成为 CLI 参数，写入语义变量；已有同名文件时默认停止，只有明确传入 `--overwrite` 才会覆盖。字体文件由消费项目加载。默认 Noto Sans SC 如需与 HDesign 站点同样自托管，可执行 `npm install @fontsource-variable/noto-sans-sc`，并在应用全局入口引入 `import "@fontsource-variable/noto-sans-sc"`。未加载时会回退到系统字体。

Create 支持 Base UI / React Aria / Radix 三套官方画布，每套包含 01 / 02 两组完整组合。组件库选项与颜色配置分别保存，分享、锁定随机及浏览器历史均保留当前实现。旧分享链接继续使用原 Radix 画布。初始化后，`source add` 默认跟随保存的实现；显式 `--base base|aria|radix` 仍可选择源码版本。

Create 配置也可以直接在命令行传入，例如：

```bash
node scripts/hdesign-ui.mjs init --preset b1 --library aria --style sera --base olive --theme violet --chart amber --heading noto-sans-sc --font inter --radius large --menu inverted --accent bold --cwd ../my-app
```

可用参数：`--style vega|nova|maia|lyra|mira|luma|sera|rhea`；基础色为 `neutral|stone|zinc|mauve|olive|mist|taupe`；主题包含 HDesign 品牌色和 24 种官方配色，图表色支持同一套 24 种官方配色；`--heading` / `--font noto-sans-sc|inter|geist`；`--radius default|none|small|medium|large`；`--menu default|inverted|default-translucent|inverted-translucent`；`--accent subtle|bold`。半透明菜单自动使用 `subtle`，与官方约束一致。旧链接中的 gray / compact / rounded / soft / solid 等值会迁移到当前配置。

`init` 同时生成官方组件样式和当前主题，在使用源码组件的应用入口导入 `@/styles/hdesign-official.css`，根元素使用命令指定的 `style-*` 类。菜单外观可在应用根组件的 effect 中调用安装生成的 `observeMenuAppearance(document, "inverted")`，并返回清理函数；实际参数使用 `components.json` 的 `hdesign.menu`。浅深色 Token、菜单强调和 CLI 输出共用 `registry/create-theme.mjs`。字体仍由消费项目加载，公共 npm 发布尚未恢复。

官方源码的深色主题使用根元素 `.dark`，旧 HDesign 扩展使用 `data-theme="dark"`。可通过 `source add theme-provider` 安装支持系统主题、持久化与跨标签页同步的源码 Provider；六种框架的接入说明位于站内 `/docs/dark-mode/`。

在 `components.json` 设置 `tsx: false` 后，`source add` 会输出保留 JSX 的 `.jsx` / `.js` 文件，并阻止与已有同名 TypeScript 源码并存。`create` 的框架模板仍使用 TypeScript。源码安装也支持 `package.json#imports` 的本地 `#` 字符串映射；`aliases` 的五个根需与映射一致，组件文件和内部导入会按映射生成。详见 `/docs/javascript/` 和 `/docs/package-imports/`。

本地仓库调试也可以直接运行：

```bash
node scripts/hdesign-ui.mjs list
node scripts/hdesign-ui.mjs add patient-summary search-field --cwd ../your-app
```

`add` 会递归解析 `registryDependencies`，按原目录结构复制源码；目标文件已存在时默认停止，确认后可追加 `--overwrite`。

完整 shadcn/ui 源码位于 `vendor/shadcn-ui`，其中官方 `new-york-v4` 核心 UI 可直接复制：

```bash
node scripts/hdesign-ui.mjs upstream list
node scripts/hdesign-ui.mjs upstream add button table calendar --cwd ../your-app
node scripts/hdesign-ui.mjs upstream add all --cwd ../your-app
```

这些文件保持 shadcn/ui 官方行为和 Tailwind 类结构，默认写入消费者项目的 `src/components/ui`。CLI 会根据源码导入自动补充外部依赖、递归复制内部 UI 依赖，并把仓库内部别名规范化为消费者可用的 `@/components/ui`、`@/lib` 和 `@/hooks` 路径；HDesign 覆盖组件则继续使用本项目的 Token、Tabler Icons 和医疗交互约束。

`upstream add` 同时生成 `src/styles/upstream.css` 和 `postcss.config.mjs`，补充 Tailwind v4、PostCSS 及浮层动效依赖。Vite 应用需在入口依次导入 `./styles/tokens.css`、`./styles/upstream.css`，并在执行应用构建前安装依赖。若项目已有 PostCSS 配置，CLI 不会覆盖，需确认其中启用了 `@tailwindcss/postcss`。当前上游源文件仍沿用 shadcn/ui 的 Lucide 图标；Tabler 图标约束适用于 HDesign 覆盖组件，不能把上游源码直接宣称为全量 Tabler 适配。

## 图表目录

`/charts/area` 提供面积图、柱状图、折线图、饼图、雷达图、径向图和图表提示，共 70 个 Recharts 示例。每张卡片提供可交互预览、语法高亮和源码复制。可在 HDesign 源码目录安装单个示例。

```bash
node scripts/hdesign-ui.mjs add chart-area-interactive --cwd ../your-app
```

在消费项目中导入 `src/charts/examples/chart-area-interactive.tsx` 的默认导出，在应用入口导入 `src/styles/tokens.css` 和 `src/styles/upstream.css`。示例数据、系列配置和渲染在复制的源码中可直接修改。

## 页面区块

`/blocks` 展示精选页面区块；`/blocks/login`、`/blocks/signup` 各展示 5 个认证区块，并包含仪表盘与 16 种侧边栏。页面结构和 Tailwind 类来自固定 shadcn/ui 快照，仅适配中文、HDesign 变量、Tabler 图标及交互字段元数据。

```bash
node scripts/hdesign-ui.mjs init --cwd ../your-app
node scripts/hdesign-ui.mjs add login-03 signup-04 --cwd ../your-app
node scripts/hdesign-ui.mjs add dashboard-01 sidebar-07 --cwd ../your-app
```

CLI 同时复制共享 UI、变量、许可证及图片，配置 Tailwind/PostCSS 依赖。安装依赖后，在应用入口导入 `./styles/tokens.css` 和 `./styles/upstream.css`，不要将旧 `components.css` 的全局规则作为这些上游区块的样式依赖。

Dashboard 的数值编辑、审核人、收藏、抽屉修改、新增 / 复制 / 删除与拖动排序更新当前组件状态；翻页会保留这些修改，重新加载会重置。Sidebar 邮件示例支持搜索和未读筛选，日历示例支持选择日期与勾选日历源。业务路由、数据库保存和邮件服务由接入项目实现。New York 区块以 `--hd-block-radius` 独立控制圆角，默认 10px，对应官方 Card 的 14px 圆角；不会修改现有 HDesign 组件的圆角变量。

```tsx
import LoginPage from "./blocks/login-03/page"

export function SignIn() {
  return <LoginPage onSubmit={async event => {
    event.preventDefault()
    const form = event.target as HTMLFormElement
    const data = new FormData(form)
    // 将 data 交给你自己的认证接口；组件不内置账号服务。
    console.log(data.get("email"))
  }} />
}
```

原生必填、邮箱和密码长度约束保留。确认密码一致性、认证接口、错误消息、提交中状态、服务条款链接和社交登录由业务层接入；网站预览的校验提示不是登录或注册成功。详见 [区块适配与验收范围](docs/blocks-parity.md) 和 [认证接入](docs/auth-integration.md)。

## 启动

```bash
npm install
npm run dev
```

构建和校验：

```bash
npm run build
npm run validate:registry
```

## 目录

```text
src/tokens       Token 源文件
src/styles       CSS Variables 和组件样式
src/icons        Tabler 图标适配
src/components   基础组件
src/medical      医疗业务组件
registry         shadcn 风格 Registry
scripts          校验脚本
vendor/shadcn-ui 完整 shadcn/ui 上游源码快照
```

## 设计原则

Figma 文件只作为视觉、Token、状态和业务语义参考，不作为运行时依赖，也不在本项目中写回 Figma。

医疗业务组件只接收受控数据，不自行持久化患者信息。生产接入时，收费金额应使用整数分或 Decimal，敏感操作应由业务层提供权限、审计、幂等和二次确认契约。

## 组件分层

- `src/components`：无业务语义的可访问原子组件，内部使用 Radix headless primitives。
- `src/medical`：面向收银、患者和收费流程的受控业务组件。
- `src/styles`：全局 Token 与组件样式，运行时不依赖 Figma。
- `registry`：按 shadcn/ui 方式描述依赖、类别、状态和医疗约束，后续可接入 CLI 分发。
