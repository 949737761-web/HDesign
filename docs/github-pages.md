# GitHub 源码与在线预览

- 源码仓库：https://github.com/949737761-web/HDesign
- 预览目标：https://949737761-web.github.io/HDesign/
- 自动部署：`.github/workflows/deploy-pages.yml`

向 `main` 推送后，GitHub Actions 使用 Node.js 24 执行 `npm ci`、单元测试、注册表校验和生产构建，再部署到 GitHub Pages。仓库 Settings → Pages → Source 必须选择 **GitHub Actions**。

## 路径与刷新

部署构建设置 `HDESIGN_BASE_PATH=/HDesign/`。本地不设置该变量时仍使用根路径。`src/site-url.ts` 处理路由，`scripts/site-deployment.ts` 在 Vite 转换 JSX 时处理站内链接、图片和独立预览入口；下载给前端工程师的原始组件源码保持可移植。

组件文档、安装指南、Create、区块分类、图表和字样都生成各自的 `index.html`。访问规范地址 `/HDesign/docs/components/base/dialog/` 可直接得到页面。省略末尾斜杠时，GitHub Pages 将浏览器引导到规范地址并保留查询参数和锚点。未列入静态入口的旧分享链接仍可通过 `404.html` 恢复原始路由。

## 本地验证部署构建

PowerShell：

```powershell
$env:HDESIGN_BASE_PATH = '/HDesign/'
npm run build
npx vite preview --host 127.0.0.1 --port 5176 --strictPort --base /HDesign/
```

访问 `http://127.0.0.1:5176/HDesign/`。恢复根路径构建前执行 `Remove-Item Env:HDESIGN_BASE_PATH`。

构建后执行 `node scripts/preview-pages.mjs`，再运行 `scripts/qa-pages-deployment-browser.js`。此服务器从产物逐路由读取静态文件，模拟 GitHub Pages 的目录跳转与 404 回退。脚本检查代表性地址的 HTTP 状态、刷新时的参数与锚点，以及组件和区块交互。

本次本地部署验证：15 项单元测试、97 项 HDesign / 61 项上游核心注册表校验、根路径及 `/HDesign/` 生产构建通过。Pages 模拟服务器上的 13 类检查覆盖首页资源、深链刷新与 query/hash、Base/Radix 弹窗、Create 预设与深色、区块分类/独立 iframe/图片、认证模板跳转、静态文档清单。该结果不代替远程 Actions 和线上访问验收。

工作流只发布静态站点，不提供认证后端、数据持久化或 npm 包发布。公开 npm 配置与发布按用户要求继续暂停。
