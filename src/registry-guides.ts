export type GuideTopic = {
  eyebrow: string
  title: string
  description: string
  callout?: { body: string; link?: { label: string; href: string } }
  sections: Array<{
    title: string
    hideHeading?: boolean
    body: string
    code?: string
    example?: string
    link?: { label: string; href: string }
    links?: Array<{ label: string; href: string; icon?: string }>
    linkLayout?: "cards" | "list"
    table?: { columns: string[]; rows: string[][] }
  }>
}

const cli = "node scripts/hdesign-ui.mjs"
const registry = "注册表"

export const registryGuides: Record<string, GuideTopic> = {
  "/docs/registry": {
    eyebrow: registry,
    title: "注册表",
    description: "将组件、区块和样式作为可编辑的源码交付给项目。",
    sections: [
      { title: "注册表如何工作", body: "从 HDesign 源码仓库运行 CLI。安装器读取条目清单，解析依赖并把所需文件复制到目标项目。组件的布局与样式可在目标项目内维护。", code: `${cli} list` },
      { title: "选择安装方式", body: "使用 add 安装 HDesign 的组件和区块。使用 source add 选择 Base UI、React Aria 或 Radix 对应的组件源码。使用 upstream add 安装固定上游快照的核心组件。", code: `${cli} add card --cwd ../my-app\n${cli} source add dialog --base base --cwd ../my-app` },
      { title: "维护消费项目", body: "运行 CLI 后检查目标项目的文件与依赖变化，再用项目所选的包管理器安装依赖。保留同一套组件实现与路径别名。已有不同内容时安装器会提示冲突。" },
    ],
  },
  "/docs/registry/getting-started": {
    eyebrow: registry,
    title: "开始使用注册表",
    description: "从可运行的项目验证一个条目，再引入组合组件。",
    sections: [
      { title: "准备项目", body: "使用支持 React 的项目，确认 React、构建器和路径别名。以 HDesign 源码仓库作为 CLI 的工作目录，通过 --cwd 指向消费项目。", code: `${cli} init --cwd ../my-app --library base` },
      { title: "添加条目", body: "先尝试一个简单组件，确认目标目录、依赖与样式入口。组合示例会递归复制使用到的组件和工具函数。", code: `${cli} source add button dialog-demo --base base --cwd ../my-app` },
      { title: "运行消费项目", body: "安装新增依赖，在全局入口引入生成的 hdesign-official.css。以 Nova 样式为例，在根节点使用 style-nova，并按所选实现使用相应的组合 API。", code: 'import "@/styles/hdesign-official.css"' },
      { title: "验证安装", body: "检查渲染、键盘焦点与样式是否正确，再提交项目变更。可以从 HDesign 仓库运行源码消费测试。", code: "npm run test:official-source" },
    ],
  },
  "/docs/registry/github": {
    eyebrow: registry, title: "GitHub 注册表",
    description: "在 Git 中固定源码版本，并把分发入口与预览站点区分开。",
    sections: [
      { title: "固定仓库版本", body: "从已确认的 HDesign 提交或标签使用源码安装。复现时同时固定消费项目依赖和 HDesign 源码版本。", code: "git clone https://github.com/949737761-web/HDesign.git" },
      { title: "从本地仓库安装", body: "源码清单随仓库保存。GitHub Pages 展示可访问的示例与文档。安装时由本地 CLI 读取仓库清单。", code: `${cli} add chart-area-interactive --cwd ../my-app` },
      { title: "发布自己的注册表", body: "跨项目托管条目时，按所选 CLI 的公开 schema 生成条目 JSON，保留许可证，并在发布前用消费项目实测完整 URL 与依赖链。" },
    ],
  },
  "/docs/registry/registry-index": {
    eyebrow: registry, title: "注册表目录",
    description: "查找可分发的条目及对应源码入口。",
    sections: [
      { title: "本地目录", body: "HDesign 编译时读取 registry/registry.json 与上游清单。CLI 的 list 输出是本地可安装条目的依据。", code: `${cli} list\n${cli} upstream list` },
      { title: "提交社区注册表", body: "对接 shadcn 社区目录时，先准备公开条目 URL、维护说明和许可证，再按上游目录要求提交。站点目录可用于浏览 HDesign 已收录的来源。" },
    ],
  },
  "/docs/registry/health": {
    eyebrow: registry, title: "注册表健康度",
    description: "验证文件、依赖与目标项目实际构建。",
    sections: [
      { title: "检查清单", body: "校验项名、源文件路径和依赖引用。清单检查用于发现条目结构问题。", code: "npm run validate:registry" },
      { title: "检查消费项目", body: "使用干净的消费项目验证依赖解析、类型检查、样式编译和安装保护。", code: "npm run test:install\nnpm run test:official-source" },
    ],
  },
  "/docs/registry/examples": {
    eyebrow: registry, title: "注册表示例",
    description: "按条目类型复制源码。选择与预览一致的实现。",
    sections: [
      { title: "基础组件", body: "添加卡片并查看目标目录生成的组件文件。", code: `${cli} add card --cwd ../my-app` },
      { title: "完整区块", body: "区块会复制页面、共享 UI 和样式依赖，适合作为可修改的页面骨架。", code: `${cli} add dashboard-01 --cwd ../my-app` },
      { title: "官方示例", body: "按示例名添加完整组合。安装后引入生成的样式入口，再在项目中渲染示例。", code: `${cli} source add dialog-demo --base aria --cwd ../my-app` },
    ],
  },
  "/docs/registry/namespace": {
    eyebrow: registry, title: "命名空间",
    description: "为自托管的上游兼容条目配置命名空间。",
    sections: [
      { title: "配置命名空间", body: "使用 shadcn CLI 托管分发时，在消费项目的 components.json 中把命名空间映射到条目 URL 模板。以下是该 CLI 的配置示例。", code: '{\n  "registries": {\n    "@my-team": "https://example.com/r/{name}.json"\n  }\n}' },
      { title: "HDesign 本地条目", body: "HDesign 从本地清单解析条目名。选择一个实际条目，通过本地 CLI 安装到目标目录。", code: `${cli} add card --cwd ../my-app` },
    ],
  },
  "/docs/registry/authentication": {
    eyebrow: registry, title: "身份验证",
    description: "私有注册表的访问权限由托管端和消费端共同配置。",
    sections: [
      { title: "配置私有托管", body: "通过 HTTPS 提供条目 JSON。在托管端验证权限，并在上游兼容客户端引用部署环境变量。仓库示例使用变量名引用令牌。", code: '{\n  "registries": {\n    "@private": {\n      "url": "https://example.com/r/{name}.json",\n      "headers": { "Authorization": "Bearer ${REGISTRY_TOKEN}" }\n    }\n  }\n}' },
      { title: "测试权限", body: "在部署环境分别验证匿名请求与授权请求。期望匿名请求收到 401 或 403，授权的读取请求收到条目 JSON。HDesign 的本地 CLI 使用已检出的仓库文件。" },
    ],
  },
  "/docs/registry/dynamic-search": {
    eyebrow: registry, title: "动态搜索",
    description: "浏览本地清单，并了解远端注册表的查询方式。",
    sections: [
      { title: "查看条目", body: "本地可用条目以 CLI 输出为准。用已知条目名安装，再检查生成文件。", code: `${cli} list` },
      { title: "对接搜索服务", body: "为外部消费者实现搜索时，按上游动态搜索契约提供 JSON 响应、过滤和分页。部署前验证无结果、翻页和鉴权。HDesign 站点的搜索用于导航本站文档。" },
    ],
  },
  "/docs/registry/mcp": {
    eyebrow: registry, title: "MCP 服务",
    description: "为支持 MCP 的编辑器接入已有的注册表工具。",
    sections: [
      { title: "使用上游工具", body: "当项目使用 shadcn 托管注册表时，可按上游说明配置 shadcn MCP。把编辑器指向消费项目的工作根目录。", code: '{\n  "mcpServers": {\n    "shadcn": { "command": "npx", "args": ["shadcn@latest", "mcp"] }\n  }\n}' },
      { title: "安装 HDesign 源码", body: "从本地 CLI 的目录和源码安装命令获得可编辑文件。编辑器可直接使用这些文件与组件文档。", code: `${cli} source add button --base radix --cwd ../my-app` },
    ],
  },
  "/docs/registry/open-in-v0": {
    eyebrow: registry, title: "在生成器中打开",
    description: "让支持上游注册表协议的代码生成器读取公开条目。",
    sections: [
      { title: "准备条目地址", body: "提供生成器可以读取的 HTTPS 条目 JSON。用 URL 编码将条目地址作为 v0 的 url 参数。", code: 'https://v0.dev/chat/api/open?url=https%3A%2F%2Fexample.com%2Fr%2Fmy-card.json' },
      { title: "检查生成结果", body: "核验生成后的依赖、样式入口和组件实现。使用 HDesign 本地仓库的项目可以先用 CLI 安装源码，再交给编辑器修改。" },
    ],
  },
  "/docs/registry/api-reference": {
    eyebrow: registry, title: "API 参考",
    description: "理解本地清单与上游注册表工具的接口范围。",
    sections: [
      { title: "HDesign 本地接口", body: "list 列出 HDesign 条目，add 安装本地条目，source add 从三套实现中选择源码。脚本返回退出码，适合在 CI 中调用。", code: `${cli} list\n${cli} source add select --base aria --cwd ../my-app` },
      { title: "上游注册表接口", body: "编写远程注册表客户端时，可参考上游 shadcn/registry 与 shadcn/schema。固定依赖版本，并按相应 schema 验证响应对象。" },
    ],
  },
  "/docs/registry/registry-json": {
    eyebrow: registry, title: "registry.json",
    description: "用清单描述注册表及其可分发条目。",
    sections: [
      { title: "顶层结构", body: "名称用于标识注册表，items 声明条目，$schema 指向校验 schema。HDesign 仓库的 registry/registry.json 也记录图标库和上游快照。", code: '{\n  "$schema": "https://ui.shadcn.com/schema/registry.json",\n  "name": "my-registry",\n  "homepage": "https://example.com",\n  "items": []\n}' },
      { title: "校验文件", body: "新增条目时核对所有路径和依赖是否存在，并用一个消费项目验证入口。", code: "npm run validate:registry" },
    ],
  },
  "/docs/registry/registry-item-json": {
    eyebrow: registry, title: "registry-item.json",
    description: "声明单个条目的类型、文件和依赖。",
    sections: [
      { title: "条目字段", body: "使用唯一 name 和 registry 类型。files 声明可复制的源文件。dependencies 列出 npm 依赖，registryDependencies 引用其他注册表条目。", code: '{\n  "$schema": "https://ui.shadcn.com/schema/registry-item.json",\n  "name": "example-card",\n  "type": "registry:ui",\n  "files": [{ "path": "src/components/example-card.tsx", "type": "registry:ui" }]\n}' },
      { title: "测试消费", body: "验证独立安装、依赖递归解析、同名文件保护和生成后的 TypeScript 编译。", code: "npm run test:install" },
    ],
  },
}
