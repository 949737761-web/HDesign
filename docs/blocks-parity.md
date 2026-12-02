# HDesign 页面区块：适配范围

## 上游依据

- 仓库：shadcn-ui/ui
- 固定快照：`b4a618b97e35f5dadf3a00d51f410c84a2567d4d`
- 来源目录：`vendor/shadcn-ui/apps/v4/registry/new-york-v4/blocks`
- 保留 MIT 许可证，随 CLI 复制到 `src/blocks/LICENSE.md`。

机械适配脚本为 `scripts/sync-auth-blocks.mjs` 和 `scripts/sync-workspace-blocks.mjs`（`npm run sync:blocks`）；Dashboard / Sidebar 的本地交互定制集中在 `scripts/workspace-block-enhancements.mjs`。该命令会重建 `src/blocks` 中的生成文件；如需长期调整适配规则，应修改脚本后重新生成，避免丢失直接写在生成文件中的改动。

## 本轮范围

- `login-01` 至 `login-05`、`signup-01` 至 `signup-05`，以及 `dashboard-01`、`sidebar-01` 至 `sidebar-16`。
- 保留原始 JSX 组合、布局类、断点、表单顺序与图片布局。
- 中文文案，HDesign 品牌与 `#1c8da0` 主色，Noto Sans SC 字体变量，Tabler 图标。
- 隔离 iframe 预览，防止 Tailwind Preflight 改变主站旧组件。
- 预览 / 代码、文件分组、源码复制、桌面 / 平板 / 手机、刷新及独立打开。
- CLI 自动解析共享组件，复制样式 / 许可证 / 图片，补充 Tailwind 和 PostCSS 依赖。
- 源码页面透传根元素 props，表单通过 `onSubmit`、`onInput`、`onClick` 等回调接入业务。

## 接入边界

组件不包含认证服务，不保存邮箱或密码。网站预览拦截提交并展示校验结果，不能当作真实登录成功。消费项目需自行实现确认密码校验、认证 / 社交登录、提交状态、业务报错及合法的条款链接。

Dashboard 的编辑、审核人、收藏、增删、复制和排序保存到组件内存，跨表格翻页保留，重新挂载后恢复初始数据；新增抽屉取消不产生空行。Sidebar 的邮件搜索 / 未读筛选、日期选择和日历源勾选使用本地示例数据。导航链接和其余业务动作仍需调用方接入自己的路由或服务，上游占位内容按原结构保留。

CLI 已支持本地源码安装；npm 公共发布和线上部署不在当前验证结论内。已有 PostCSS 配置不会被自动覆盖，需要调用者确认启用了 `@tailwindcss/postcss`。

## 仍有差距

- 页面区块已接入上述 27 个快照，仍需把每个区块的视觉回归纳入持续集成；不能把 vendor 中存在源码等同于所有页面已经逐一验收。
- 代码页支持原始可复制源码，暂未对齐上游的语法高亮及完整可拖动预览面板。
- shadcn/ui 当前线上站可能晚于固定快照，后续升级应记录版本差异。
- 医疗功能只作为后续扩展，不以当前组件展示推断医疗合规或生产安全认证。

## 本地校验

```bash
npm run build
npm run build:lib
npm run validate:registry
npm run test:install
npm test
```

`test:install` 使用独立临时消费目录，安装 39 个 HDesign 组件、61 个上游核心组件及 27 个页面区块，检查源码、依赖、幂等复制、TypeScript API 和消费端 Tailwind 构建。依赖解析使用工作区现有 node_modules，不等同于全新机器的网络安装或 npm 发布验证。

## 浏览器验收（2026-11-19）

- 10 个认证区块分别检查 1920px、390px 宽度：未发现页面横向溢出，提交按钮为 `#1c8da0` / 白字，高度 36px。
- 10 个认证区块分别检查深色桌面模式：按钮与品牌色背景内图标为白色；本次检查未捕获控制台错误或页面异常。
- 注册分类实际包含 5 个区块；手机端源码区域与工具栏未撑宽页面，源码内部独立滚动。
- 手机预览切换到 390px，主站深色切换同步到 iframe。
- 源码切换到 `login-form.tsx` 后显示该文件的真实导出，复制操作显示成功反馈。
- 注册表单中两次密码不同时拦截，修改一致后显示明确的“组件预览”校验提示。
- 修复检查中发现的独立预览 favicon 404、链接按钮默认下划线及安装命令按钮缺少可访问名称。

截图存放于 `output/playwright/`，包括 `blocks-1920x1080-1119.png`、`blocks-source-1920x1080-1119.png`、`login-04-dark-1920x1080-1119.png` 和手机源码页截图。以上是本地页面与源码消费验收，不是上线或认证服务验收。
