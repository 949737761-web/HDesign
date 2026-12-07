# HDesign / shadcn/ui 还原核验

更新日期：2026-12-07。npm 配置与发布按用户要求暂停。

## 2026-12-07 第二十三批 · 文件、邀请与收款设置

- 在三套原语中补齐 File Upload、Invite Team 和 Receiving Method 的前端状态。保持默认卡片结构、按钮与字段排版；错误、草稿和保存结果使用原有卡片内容区，未修改 vendor 原始源码。
- 文件区连接原生选择器与拖放，支持多次追加、重复检测、移除后重新选择、PNG / JPG / PDF 扩展名与 MIME 一致性、空文件 / 10MB / 10 个累计文件上限校验。只保留文件名、大小、类型和修改时间，不读取文件内容或上传。队列和多条错误各自限制高度并可键盘滚动；小于 1KB 显示字节，长文件名省略并保留完整 title。
- 邀请区支持最多六行、添加后聚焦、移除后恢复焦点、邮箱 / 重复地址 / 角色校验、Enter 提交及按当前邮箱和角色生成本地记录。重复保存替换当前记录，不重复追加。演示链接跟随站点部署路径，等待真实剪贴板写入完成才报告复制成功；拒绝写入会提供手动复制提示。记录和链接均明确不发送邮件或授予权限。
- 收款设置区分银行账户与 PayPal 邮箱草稿，切换方式不会覆盖另一份草稿；支持必填、格式校验、错误焦点、Enter 保存、脱敏摘要、恢复最近保存设置与关闭卡片。银行账户仅做演示格式校验，不检查真实账户或 IBAN 校验码；未接入真实绑定与付款服务。
- 行为放在 `scripts/create-workflow-enhancements.mjs`，校验在 `src/create-preview/workflow-state.ts`，三套卡片可通过 `npm run sync:create-preview` 重建。新增十项边界测试，33 项单元测试、168 / 61 项注册表校验、259 页文档数据一致性校验通过。

### 第二十三批验收记录

- 验收入口：`scripts/qa-create-workflows-browser.js`。本批生产构建通过，仍有主站大 chunk 与 Zod 注释警告；不据此声称性能问题已经解决。
- 开发服务和最终生产包均通过三套原语共 9 组工作流、54 组（3 类卡片 × 3 套原语 × 1920 / 615 / 390px × 浅深色）状态布局检查。覆盖格式 / 重复 / 上限 / 空值校验、错误焦点、Enter 保存、银行 / PayPal 独立草稿和恢复、文件追加 / 拖放 / 去重 / 移除重选，以及邀请记录 / 角色 / 剪贴板成功与拒绝。无页面异常或网络 POST。生产包另核对主按钮品牌色 `#1c8da0`、白色文字和垂直居中。
- 各卡片状态截图保存在 `output/playwright/create-workflow-{文件上传|邀请团队|收款方式}-{light|dark}-{1920|390}-1207.png`；这些是独立卡片局部高清图，不将局部图当成完整页面截图。截图核验后限制长队列和错误信息高度，避免撑大整张卡片。
- 三套原语均单独验证“浏览文件 → 原生文件选择器 → 选择本地 PNG → 卡片显示正确文件名 / 大小 / 未上传状态”。`qa-create-picker-browser.js` 触发选择器后，使用 CLI `upload` 完成选择再断言，避免把直接设置文件输入等同于浏览按钮已经可用。

后续继续 Account Access / Invoice、其他菜单与示例动作、全站状态截图基线、中文长正文、跨框架消费矩阵和性能优化。npm 公共发布保持暂停。

## 2026-12-07 第二十二批 · Create 表单与画布可达性

- 按固定上游卡片结构补齐 Base UI / Radix / React Aria 三套的 New Milestone、Social Links、Notification Settings、Transfer Funds，共 12 个卡片实现。默认排版沿用上游，仅在错误、保存或确认时显示对应状态。
- 里程碑支持名称必填、金额精度 / 范围、目标日期校验、Enter 提交、真实目标列表及取消草稿；日期默认值改为下一年年底，避免固定的过期日期。社交链接区分已保存与草稿，验证 HTTP / HTTPS 链接和用户名，放弃恢复最近保存值。
- 通知支持全选、取消全选、部分选择、键盘操作及保存当前选择，修改后清除旧的保存反馈。转账使用当前输入和所选账户，校验金额格式 / 精度 / 可用余额，核对后再更新样例余额；取消不扣款，完成后不再显示确认按钮。以上状态仅在当前画布生效，刷新清除，没有银行、支付或真实账户写入。
- 修复画布 `overflow: visible` 覆盖官方横向滚动的问题；原先被 paint containment 裁切的右侧卡片现可滚动到达。保持七列官方展示画布，父页面不产生额外横向溢出。
- 行为适配保存在 `scripts/create-form-enhancements.mjs`，可通过 `npm run sync:create-preview` 重建。生成器维护 React 客户端声明位置，为新增使用 Hook 的卡片补充声明；扫描 324 个 TSX 模块，其中 240 个客户端模块均以声明开头。
- 修复 Invite Team 中文化后角色默认值为空的问题：数据保留 `editor/viewer` 稳定标识，选项仍展示中文，不再将翻译后的文案转换为选项 ID。邀请的新增、复制和发送动作仍列为后续任务。

### 第二十二批验证

- `qa-create-forms-browser.js` 在开发服务及本地生产预览通过三套共 12 组表单流程；生产预览额外检查通知的部分选择与键盘保存。覆盖空值 / 日期 / 金额 / 链接校验、焦点、Enter、保存与恢复、取消 / 确认及余额显示。1920 / 615 / 390px 的浅深色共 18 组检查无父页横向溢出、可见控件越出卡片或浮层越出 iframe；无页面异常与网络 POST。
- 23 项单元测试、168 / 61 项注册表校验、259 页文档数据一致性、三套官方源码 TypeScript / Tailwind 消费构建通过。五种项目模板 × 三套原语 × 单项目 / Monorepo 的 30 种生成组合通过，不能据此视为所有组合已在真实服务端运行。
- 站点生产构建通过；主站大 chunk 与 Zod 注释警告仍存在。预览初次测量期间仍可能出现 Recharts 零尺寸警告，需结合稳定后实际图形核验，不能声称控制台完全无警告。
- `qa-create-libraries-browser.js` 在生产预览回归三套原语 × 八种官方样式 × 两套画布，共 48 组结构 / 浅深色检查、9 组宽度检查，以及货币 / 滑块 / 偏好重置 / 目标 / 投资确认 / CLI 复制、分享、刷新和锁定流程；无页面异常。该回归覆盖所列动作和布局，不等于每张卡片所有状态完成像素验收。
- `qa-create-invite-browser.js` 在开发服务和本地生产预览各检查三套原语 × Nova / Lyra / Sera 共 9 组默认角色、管理员 / 编辑者切换与控件边界；无页面异常。对应截图为 `output/playwright/create-invite-{base|radix|aria}-1207.png`。
- 提交 `a7a5e87` 的 Pages 工作流已成功；线上直达路由 / 刷新参数和锚点、文档弹层、区块入口 / 图片、文档索引与链接、静态资源检查通过。三套表单 12 组流程和 18 组浅深布局在线复测通过，未捕获页面异常、资源失败或网络 POST；这不代表真实认证或支付服务已经接通。
- 1920×1080 与手机对照图：`output/playwright/create-transfer-{light|dark}-{1920|390}-1207.png`；长目标名与已保存数据：`output/playwright/create-goal-populated-1207.png`。

后续优先处理 Receiving Method、Account Security、File Upload、Invite Team、Invoice 等剩余静态动作，继续全站状态、视觉基线、中文长正文、消费项目运行矩阵与性能验收。npm 公共发布保持暂停。

## 2026-12-04 第二十一批 · 消息操作与对话上下文

- 补齐三套 `message-pattern` 的问题 / 回复复制、编辑、取消、保存并发送、反馈与重新生成。复制等待剪贴板写入成功后才展示成功状态，失败提供可访问反馈；编辑支持空白校验、输入法组合状态、Escape 取消和焦点恢复。回复在本地逐段生成，进行中禁止重复重试与编辑，完成后恢复操作。显式转发按钮 ref，避免只依赖 React 19 的 ref 属性行为。
- Chat 的图片 / 文件菜单现在激活本地文件选择器，支持多附件、追加、移除与同文件重新选择；发送时将文件名和模式保存到对应用户消息元数据，清空当前附件草稿。只展示文件名，不读取或上传文件内容。
- 深度研究 / 网页搜索支持选择、切换、清除，当前模式旁明确标注本地预设数据，不连接外部服务。停止按钮中止本地消息流；用户取消显示“已停止”，独立保存到对应消息，继续发送后不会把旧取消误报为工具失败。按钮保持 `type="button"` 并显式请求提交，避免停止状态切换后触发浏览器默认提交、意外发送下一轮。重置清空对话、附件、模式和停止状态，恢复初始预设输入。
- 补齐消息回复和 Chat 三轮 Markdown 的中文内容，保留代码标识符、命令与日志。建议示例没有附件实现，相关占位按钮明确禁用。默认布局沿用官方消息、气泡、操作栏与滚动结构，编辑态和已添加上下文状态按既有原语排版。
- 行为定制保存于 `scripts/official-message-enhancements.mjs`，由组件生成器调用，原始 vendor 源码保持不变。源码消费检查先在空目录安装 `message-pattern` 与 `chat-demo`，确认 Textarea、Attachment 等新增依赖可独立带入，再执行完整组件 / 示例 TypeScript 与 Tailwind 构建。

### 第二十一批验证

- `qa-message-actions-browser.js` 覆盖三套共 18 组真实流程和编辑 / 对话上下文的 36 组 1920 / 615 / 390px 浅深色布局：复制内容、拒绝的剪贴板写入、互斥反馈、重新生成、焦点、取消、空白校验、输入法、编辑后回复、多附件、模式、发送、停止、继续、重置及建议回应。未捕获页面异常或网络 POST。
- 23 项单元测试、259 页数据一致性、168 / 61 项注册表校验、三套源码消费构建与站点生产构建通过。大 chunk 与 Zod 注释提示仍保留；本批没有将本地消息流表述为真实模型或医疗业务服务。
- 本地 Windows 构建曾间歇性把 HTML 入口的绝对路径当作产物名；Vite 显式从配置文件位置解析根目录后，生产构建通过。官方和本地消息操作栏实测均为 28px 高、28×28px 按钮、14px 字号。
- 高清和手机截图位于 `output/playwright/hdesign-{message-editor|chat-context}-{light|dark}-{1920|390}-1204.png`。

后续继续处理其余静态展示动作、全站逐状态视觉差异、长正文中文化、跨框架 / 原语消费矩阵和主站依赖分割。npm 公共发布继续暂停。

## 2026-12-04 第二十批 · AI Elements 与文档按页加载

- 接入固定官方补充提交 `c1ead5c92572ce6e95dc7bb3221feaf2b3aa59a7` 的 21 类 AI 组合，保留原始源码与逐文件 SHA-256。Base UI / Radix / React Aria 各 21 页、32 个独立示例，共 63 页和 96 个示例。三套组件文档与 AI 文档合计 259 页，未混用不同原语 API。
- 新增 AI Elements 总览、迁移对照、侧栏导航、检索与静态直达地址。每个组合展示自己的源码、组合用法、安装依赖与状态说明；安装命令复制完整示例及其依赖图，可在消费项目直接编译。浏览器内的工具与模型流使用官方本地模拟，没有接入真实模型或执行命令。
- 文档数据拆为按路由加载。生产实测每次只请求一个文档数据模块；共用文档模块由 2,073,365 字节降至约 295 KB。保留轻量目录索引，生成数据一致性校验加入 Pages 构建。
- 中文输入法确认字符时不再把 Enter 当作发送。修复附件读取实时 FileList 导致清空输入后附件不显示的问题；删除附件使用 `type="button"`，不会提交表单。覆盖多文件、追加、移除后重新选择同一文件、发送后清空的状态流。
- 提示输入与模型选择器在手机下缩短模型名，并隐藏推理强度的可视前缀，完整名称仍保留在无障碍标签。修正推理强度“中号”为“中”，补齐计划、队列、测试结果、终端和研究步骤的中文动态状态。React Aria 中未实现的附件占位明确禁用。
- 高清截图对照发现首例前多余说明和画布留白：恢复官方的“首例 → 组件说明 → 安装”顺序，补回各模式的中文原始介绍，AI 预览默认最小高度从 288px 调整为 240px；其他组件仍使用原先的默认高度。现场官网与本地提示输入均为 512×112px、18px 圆角、32px 按钮高度及 14px 字号；中文与品牌字体的按钮文字宽度仍有预期差异。

### 第二十批验证

- 23 项单元测试、168 / 61 项注册表校验、259 页数据一致性校验、三套完整官方源码的 TypeScript / Tailwind 消费构建、网站及组件库生产构建通过。主站和独立示例仍有大 chunk、Zod 注释提示，不能据此宣称性能优化全部完成。
- 96 个独立 AI 示例在 390px 浅深色共 192 组扫描中未捕获运行异常或根页面横向溢出。63 页 × 浅深色 × 1920 / 615 / 390px 共 378 组文档布局检查通过；同时核验介绍段落完整、首例 / 介绍 / 安装的顺序及 240px 画布。三套实现的手机内嵌菜单选择、点击父页关闭与源码展开另有 3 组通过。
- `qa-ai-interactions-browser.js` 验证三套共 18 组流程：输入法确认、Shift+Enter、模型 / 推理强度、附件 / 发送重置、文件树展开与选择、检查点恢复与继续、工具允许 / 拒绝、子代理渐进与最终状态。`qa-ai-input-details-browser.js` 另覆盖 33 组多附件、长文件名 / 模型名、按钮品牌色 / 白色图标、三档浅深布局与确认结果。两组均无页面异常或网络 POST。
- 1920×1080 对照图保存在 `output/playwright/reference-ai-prompt-1920-1204.png`、`hdesign-ai-prompt-{light|dark}-1920-1204.png`；长文件名和模型名称另有 `hdesign-ai-prompt-populated-{light|dark}-{1920|390}.png`。截图禁用主题过渡动画，避免把中间帧作为最终样式。

当前仍需继续：全站逐状态视觉差异、剩余静态展示动作和长正文中文化、所有框架与原语组合的运行矩阵、主站及预览依赖进一步分割。npm 发布保持暂停，真实认证和医疗业务服务尚未接通。

## 2026-12-04 第十九批 · 基础指南与真实源码接入

- 补齐 components.json、主题、深色模式、Monorepo、JavaScript、包导入、技能和 Figma 资源八个模块；新增 Next.js、Vite、Astro、Remix、TanStack Start、React Router 六个主题接入页。主题说明按官方的介绍、Token、圆角、自定义变量、基础色与默认 CSS 结构组织，保留 HDesign 的实际接入差异。
- 修正指南中仅设置 data-theme 就能切换官方源码的错误说明。官方源码使用 .dark；新增可通过 source add theme-provider 安装的源码 Provider，支持系统主题、存储异常回退、持久化、跨标签页同步。独立演示不被外层预览消息覆盖主题，表面与文字一起切换。
- source add 读取 tsx=false，通过 TypeScript 编译器输出可编辑 JSX / JS，保留 use client，阻止同名 TS / JS 共存，并保留现有文件的修改保护。三套实现的全部 UI 源码转换、包含按钮 / 对话框 / Provider 的消费构建通过；真实浏览器验证三套点击、弹层、持久化、系统变化、跨标签同步及 9 组尺寸。
- 支持 package.json 的本地 # 字符串映射与通配符：按照 components.json aliases 放置 UI / 示例 / 工具与 hooks、重写内部导入、处理目标扩展名并为自定义目录生成稳定的 CSS 扫描路径。TypeScript 目标带扩展名、导入带扩展名、JavaScript 三种消费构建，以及逐次添加、重复添加、非法映射不写入验证通过。条件对象、远程目标与跨应用自动分流不在此实现范围。
- init 输出的 style、Tailwind v4 样式入口、灰阶和 utils 别名与实际安装契约对齐；apply 对已有初始化项目也同步 style 元数据。修复通用指南顶部多余层级、Token 表格竖线、固定的前后导航和 Markdown 丢失代码 / 表格 / 部署前缀的问题。
- 本地生产预览通过 14 路由 × 浅深色 × 390 / 615 / 1920px 共 84 组布局；框架图标、主题菜单、源码 / Provider / Markdown 复制和文档前后导航均通过。Windows 剪贴板的 CRLF 在断言中归一化。全站主要入口与 llms.txt 的纯文本响应和链接回归通过。1920×1080 官方 / HDesign 主题对照与 390px 截图保存于 output/playwright/。
- 补跑已有表单回归发现提示浮层使 iframe 拦截整页点击。非模态预览现在只裁切并接收示例区与实际浮层（含阴影余量）的点击，父页面点击仍可关闭下拉；模态弹窗保持全屏。三套选择器的桌面 / 手机选择、外部关闭、源码按钮 6 组通过，已有指南的 28 组布局与五个表单 / 工具交互通过。
- 23 项单元测试、30 组工程生成、三套官方源码 TypeScript / Tailwind 消费检查、安装回归、168 / 61 项注册表校验、站点与库构建通过。Pages 构建加入 JavaScript 和 # 导入消费构建检查；公共 npm 发布仍暂停。

本批继续保留的范围：主站与文档清单仍有大 chunk 提示；所有组件的逐状态视觉差异与官网当前新增内容（例如新增的 AI Elements 导航）还需继续核对。create 的框架模板仍使用 TypeScript；本批验证了共用 Provider 的消费端运行，不代表六种框架的全部主题方案均完成独立生产构建。真实认证与医疗业务仍不属于本批接通结果。

## 2026-12-04 第十八批 · 品牌可变字体与回归

- 首页、独立区块、Create 画布和组件 iframe 从站点自托管资源加载 Noto Sans SC Variable，浏览器验证了 100–900 的可变字重范围及同源 WOFF2 加载。语义标题、正文和获取代码弹窗共用字体配置，Create 导出的默认字体栈与预览一致。消费项目仍可自行决定是否加载字体资源。
- 上一批 Pages 部署 `47084975965` 成功。Dashboard / Sidebar 线上 102 组布局、16 个移动抽屉、13 组交互均通过；三套消息滚动器的 6 组窄屏浅深色回归均无溢出。
- 字体生产预览通过 13 项主要站点交互与直达回归；23 项单元测试、30 组工程生成、三套源码消费构建通过。与固定上游相比，品牌字体字形和中文换行属于预期差异。
- 196 个组件文档在真实字体下通过 390 / 615 / 1920px 共 588 组布局。Create 获取代码默认复制仓库源码命令，自动附上依赖安装步骤。生产预览验证了复制、现有项目主题更新命令、工作区选项、RTL 恢复和三档弹窗布局。
- Pages 部署 `47253971037` 完成后复测了同源字体加载与 Create 的命令复制。文档加入可直达的 UTF-8 `llms.txt` 索引，浏览器回归检查纯文本响应及站内链接。

## 2026-12-03 第十七批 · 工作区运行及线上组件验收

- React Router 和 TanStack Start 工作区构建成功后，生产渲染曾把共享 UI 依赖解析到父目录，导致 React 运行时分裂；Astro 同类问题发生在预渲染。生成器统一应用与 UI 包的 React 版本，源码安装器为生成的工作区补齐应用的直接运行时依赖。修复后用新工作区安装依赖并重新构建，三个生产预览均通过浏览器点击和品牌变量检查。
- Next.js 工作区补齐 pnpm 的 esbuild 构建声明并对齐两端 React；新工作区完成生产构建、预渲染和浏览器点击。TanStack Start 产物纳入 Turbo 缓存契约。更新样式预设时同步写回 components.json。
- `qa-component-route-matrix-browser.js` 在 Pages 检查 196 个组件文档的直达、首例加载，以及 390 / 615 / 1920px 标题与操作区边界，共 588 组通过。测量使用标题实际文字范围，不把填充区计作遮挡。
- 线上通过三套实现的核心交互回归、React Aria 的深色及 RTL 日历、Dialog 反白、源码和安装命令复制、57 组典型复杂组件布局。现场 shadcn/ui Base Dialog 触发器为 32px 高、14px 字号、10px 圆角及 10px 横内边距；中文按钮宽度随文案变化。
- 615×603 的 Blocks 页头「新建」按钮内容垂直偏移为 0px；新版 Charts 圆环示例的中心文字 SVG 锚点在横纵两个方向的误差均为 0px。
- 线上 `qa-example-viewport-matrix-browser.js` 已扫描 1,485 个独立示例，390px 下浅深色共 2,970 组，没有运行异常。扫描发现三套 Message Scroller 共用的目录按钮超出 24px，适配为窄屏内置、桌面保持侧置。区块回归还发现生产构建中 Dashboard 字体基准受全站样式顺序影响，已提高独立预览规则的优先级。两项修复需重新部署后回归。
- Pages 构建增加源码安装与 30 组项目生成回归检查。Vite 的 Radix 单项目补做了真实生产浏览器点击。
- Pages 部署 `47080339926` 成功，14 个新增及更新指南的 28 组布局、五个交互示例和站点关键直达入口已线上复测。此编号对应上一批文档提交 `80f0e10`。

## 2026-12-03 第十六批 · 文档补齐与消费端运行

- 介绍与安装拆成独立路由，补齐更新日志、旧版入口、三种表单、两种上游消息助手和两种 CSS 工具。安装与官方组件文档默认展示仓库源码命令。GitHub Pages 子路径的安装框架链接支持直达和新标签页。
- 三种表单沿用固定上游源码的卡片、字段和提交结构，示例可校验、提交、重置并查看可复制源码。消息助手明确是确定性的本地模拟，无真实 API 或模型；滚动渐隐与扫光使用源码安装器已有的 Tailwind 工具。
- `qa-additional-guides-browser.js` 本地通过 14 路由 × 1440 / 390px 共 28 组布局，三种表单和两种 CSS 工具的操作、减少动画、框架图标和源码命令均通过。
- 继 Vite、React Router 后，Next.js、Astro、TanStack Start 的 Base UI 单项目实际安装并构建，Vite + Base UI Monorepo 安装并跨包构建。四个新消费端的生产预览通过 HTTP、主题变量、RTL 和按钮点击计数验证。Next.js 在嵌套测试目录报告多锁文件的根目录推断警告；Vite Monorepo 有上游 `__dirname` 的未来兼容性提示。
- Pages 部署 `47073778666` 已成功；线上首页五档布局、16 个卡片区及关键交互、14 个注册表指南通过复测。以上仅指已部署的第十五批，不代表本节改动已部署。

## 2026-12-03 第十五批 · 首页与注册表文档

- 按官网五列示例顺序补齐储蓄目标、股息收入、账户访问、付款和用电量卡片。快捷操作使用现有下拉菜单原语，支持 Escape 和焦点恢复。账户表单只做本地校验并清空密码，付款卡片展示本地详情。
- 官网手机首页使用裁切的展示图。HDesign 沿用同一响应式布局，桌面与平板保留交互卡片。浏览器覆盖 1920、1440、1024、768 和 390px。
- 注册表补齐 14 个入口的中文正文、可复制命令和配置。按公开能力说明 HDesign 本地安装与上游托管协议。
- 本轮源码 CLI 消费验证与 30 组模板生成回归通过。Vite + React Aria、React Router + Base UI 单项目补充了实际依赖安装和生产构建验证。

## 2026-12-03 第十四批 · 站点直达路由

- 组件文档按照三套实现与扩展清单生成独立静态入口。安装指南、Create、Blocks 和文档导航入口也纳入构建。此前仅靠 404 回退进入的组件目录与 Blocks 可以直接访问。
- Playwright 在模拟 Pages 的生产构建上核验 10 条直达地址，并检查刷新 query/hash、Base UI 弹窗、Radix 切换、Create 预设、区块和独立登录示例。

## 2026-12-03 第十三批 · Typeset 独立预览

- 五个样例分别使用 `/preview/typeset/<样例>/`，可直接打开和刷新。独立链接保留字体和排版参数。已有 `/typeset-preview.html?item=…` 链接继续生效。
- 编号切换器补齐悬停和键盘焦点提示。Escape 收起提示，焦点留在原按钮。Ctrl+Y 可重做，并支持从预览 iframe 触发快捷键。独立标签页跟随工作台的主题切换。
- Playwright 回归覆盖 1920×1080、1024×1080 和 390×1080 布局、五条直达地址和旧链接，同时检查独立预览能恢复系统等宽标题和 Figtree 正文。

## 2026-12-03 第十二批 · Typeset 接入文档

- 新增站内 `/docs/typeset/`，依照官网顺序提供 11 节中文说明和 13 段代码，沿用 HDesign 文档布局。桌面目录锚点支持直达和刷新恢复，手机宽表在正文内滚动。
- 工作台桌面栏和手机代码抽屉都可打开站内文档。文档可进入工作台、获取原始 CSS、复制代码和整页 Markdown。非 Next.js 的字体导入及预设分步展示，整套 CSS 仍可一次复制。
- 对照 1920×1080 与 390×1080 的官网截图。正文按 Noto Sans SC、中文语句和偶数字号重排。定位、复制、窄屏、主题和往返路径由 `scripts/qa-typeset-guide-browser.js` 回归。

## 2026-12-03 第十一批 · Typeset 字体选择与导出

- 标题、正文和等宽选择器都接入官网的 23 款字体，按无衬线、衬线、等宽分组。保留 Noto Sans SC 和系统等宽，共 25 个选项。24 款字体随站点自托管，构建产物附带字体许可证。
- 控件显示当前字体渲染的 Aa。标题跟随正文时显示正文字体名称。桌面鼠标停留和键盘浏览只更新预览，离开或按 Escape 清除临时状态。手机菜单在控件上方展开。
- 文章旧链接恢复 Inter 正文、Geist 标题、14px 字号和 90ch 行宽。Next.js 和 Vite 导出随实选字体变化。排版尺寸保留 HDesign 的偶数字号与 16px 默认值。

## 2026-12-03 第十批 · Typeset 字样

- 将静态字样示例更新为官方布局的排版工作台。七项控制即时同步到独立 iframe，支持悬停预览、锁定随机、撤销重做、快捷键、URL 恢复和独立预览。五个样例和排版 CSS 来自固定的 shadcn/ui 快照。
- 文档和提示词使用当前设置生成。开发者可复制原始排版 CSS、框架字体配置和预设。窄屏通过代码抽屉访问接入说明，关闭后焦点回到触发按钮。GitHub Pages 提供直达页面、独立预览和可下载的 CSS。
- Playwright 对照 1920×1080、1024×1080 和 390×1080。三档预览与控制区的位置和尺寸与官网实测一致。验证了五种内容切换、悬停预览、锁定随机、键盘历史、URL 刷新、独立预览、明暗主题、手机代码抽屉和剪贴板。对照图在 `output/playwright/{reference|hdesign}-typeset-{1920|1024|390}.png`。
- HDesign 默认使用 Noto Sans SC 和 16px 基础字号，样例换行随字体度量变化。字体选择目前覆盖 Noto Sans SC、Geist、Inter、Geist Mono 和系统等宽字体。上游完整字体清单、首页和剩余文档仍待逐项核验。

## 2026-12-03 第九批：Charts

- 接入 MIT 快照的 7 个分类和 70 个 Recharts 示例，保留官方顺序与全宽示例，适配中文、Tabler 图标与 HDesign 主色。雷达分类保留源码中全部 14 个示例，官网画廊当前展示前 12 个。移动端保留时间筛选操作。
- 实测 1920px 下全宽预览为 1472×460px，普通预览列宽 464px，工具栏高 44px，与官网一致。第一张预览起点相差 1px。桌面源码面板宽 700px，移动端从底部打开，支持 Escape、焦点恢复、语法高亮和源码复制。
- Chart Gallery 和源码按需加载。示例可通过 `node scripts/hdesign-ui.mjs add chart-area-interactive --cwd ../your-app` 接入。生成入口为 `scripts/sync-chart-gallery.mjs`。
- `qa-chart-gallery-browser.js` 覆盖 70 个实际图形、14 组平板与手机布局和 9 组交互，包括时间段、图表提示、柱状图系列、源码复制与浅深主题。23 项单元测试、168 / 61 项注册表校验、生产构建和 70 个图表示例的消费端源码安装通过。构建仍有既有大文件和 Zod 注释提示。
- 1920×1080 官网及 HDesign 对照截图保存在 `output/playwright/`，文件名为 `reference-charts-area-1920-1203.png` 和 `hdesign-charts-area-1920-1203.png`。还有深色、源码面板和 390px 手机截图。后续核验范围包括 Typeset、首页和文档页面。

## 2026-12-02 第八批：Dashboard / Sidebar 尺寸与状态

- 现场对照官网 `new-york-v4/dashboard-01` 与全部 16 个 Sidebar，在 1920×1080 和 390×1080 下测量侧栏位置 / 宽度、页头高度、首卡和设置弹窗。修复预览页被旧样式覆盖为 14px 的 body 基准，恢复官方 16px。区块新增独立 `--hd-block-radius: 10px`，恢复 small / medium / large / extra-large 的 6 / 8 / 10 / 14px 关系；原先 Card 错误计算成 16.8px。现有 HDesign 组件的 4 / 8 / 12px 圆角变量保留，旧项目缺少新变量时提供回退值。
- Dashboard 的行内目标 / 上限现在回车和失焦保存到真实行状态，Escape 取消未保存输入；翻页与抽屉读取相同数据。审核人写回数据，收藏菜单可切换取消收藏；删除仅清除对应行的选择 / 收藏。新增章节提交前保持草稿，取消不会创建空行；编辑、复制、删除保留本地数据流。键盘拖动接入 `sortableKeyboardCoordinates`。
- 修复行菜单进入编辑抽屉后关闭时残留 `body pointer-events: none` 的连续操作问题：行菜单使用非模态模式，将焦点交给模态抽屉，抽屉关闭回到原按钮。图表时间段不再允许取消成空值，中文描述随 90 / 30 / 7 天范围更新；表格分页、抽屉说明和遗漏选项中文化。
- Sidebar 移动抽屉关闭后恢复原触发按钮焦点；成功提示层级降至菜单和模态层下方，避免右下角提示拦截行菜单“删除”等操作。
- Sidebar 邮件示例接入搜索、未读筛选与无结果状态，避免直接修改共享原始数组；主题、日期和正文中文化。日历源勾选与日期单选改为真实状态。保留上游占位内容和布局，业务路由、邮件服务、数据库写入仍由消费项目接入。
- 区块画廊将未发布的 npm 安装文案改成真实本地源码命令 `node scripts/hdesign-ui.mjs add <block> --cwd ../my-app`，与当前 npm 发布暂停状态一致。

### 第八批验证范围

- `qa-workspace-reference-browser.js` 的 17 区块 × 2 视口共 34 组官网 / 本地尺寸对照通过。实测 Dashboard 1920px 下侧栏 288px、页头 48px、首卡 382×184px / 14px 圆角；基础 Sidebar 宽 256px；设置弹窗 800×500px / 10px 圆角。卡片正文因中英文换行产生的高度差不计为像素一致。
- 官网 Sidebar 12 / 15 本次出现 React #418 hydration 错误，已记录在对照输出中；尺寸在渲染稳定后读取。本地错误单独记录，不能把官网异常算成本地错误或略去后宣称官网无异常。
- 23 项单元测试、97 / 61 项 registry 校验、网站与组件库构建通过；消费端安装验证覆盖 39 个 HDesign 源码组件、61 个官方源码组件和全部 27 个区块。构建仍有大 chunk 与 Zod 注释提示。
- 浏览器已完成 17 区块 × 1920 / 615 / 390px × 浅深色共 102 组布局，全部无页面横向溢出；16 个含移动抽屉的区块验证 288px 宽度、Escape 关闭与焦点恢复。另覆盖行内保存 / Escape / 翻页、审核人、收藏、抽屉增改取消、复制删除、选中 / 列可见、键盘排序、图表时间范围、版本切换、图标折叠 / 快捷键 / 嵌套菜单、邮件搜索 / 未读、日历、设置导航，以及画廊源码 / 设备 / 重置 / 安装文案。
- 最终 `qa-workspace-blocks-browser.js` 返回 13 组交互检查、102 组布局、16 组移动抽屉全部通过，页面异常和资源请求失败均为空。此处只指上述脚本执行覆盖的页面和状态。
- 高清图 `hdesign-{dashboard-01|sidebar-07|sidebar-09|sidebar-13}-{light|dark}-1920-1202.png` 与官网对照图保存在 `output/playwright/`，均为 1920×1080。构建和尺寸匹配不代表全站逐像素或全部业务动作验收完成。其余组件状态、Charts / Typeset / 首页和正文逐路由还原、源码高亮 / 可拖动预览、性能及其他项目模板独立运行继续推进；npm 发布保持暂停。

## 2026-12-02 第七批：获取代码与真实项目模板

- 按官方 `project-form.tsx` 还原获取代码的三种模式：新项目、现有项目、主题。桌面弹窗宽 448px、top 64px、18px 圆角、零容器内边距，与官网指定几何一致；深色弹窗、模板两列、组件库三列、选项分隔、包管理器条与独立代码滚动区保留。中文文案及额外的本地源码入口使总高度与官网英文不同。
- 顶部和侧栏获取代码按钮都打开同一弹窗，Escape 后回到真实触发按钮。包管理器、框架、组件库与项目选项生成对应内容；模板、RTL、Monorepo 和手型光标保存在分享 URL，恢复、历史和现有组件样式配置兼容。RTL 同步到画布方向与三套原语 Provider。
- 新 `create` 命令复制固定 MIT 快照中的 Next.js、Vite、TanStack Start、React Router、Astro 单项目 / Monorepo 模板，自动接入所选真实 Button、样式、依赖清单、全局 CSS、根类、中文 / RTL 和有状态示例；保留模板许可证。只在不存在的新目录创建；路径名与目标碰撞检查通过。不自动执行依赖安装。Laravel 按官网流程先创建 React Starter Kit，HDesign 初始化识别 `resources/js`。
- 新 `apply` 命令实现完整预设、仅主题、仅字体。独立 CSS 区段可重复更新，保留已编辑组件；只改颜色时不动字体，只改字体时不动颜色。完整预设拒绝静默切换组件库；生成项目的根 `style-*` 类同步更新，后续源码安装保留已经应用的变量。
- 官方源码安装器增加 Next.js 根目录、React Router app、Laravel resources/js 与 Monorepo UI 包目录 / 别名支持。新项目的 Aria 通过 I18nProvider 与 onPress，Base / Radix 通过自己的原语和点击契约运行。

### 第七批验证与边界

- `npm run test:create`：5 框架 × 3 原语 × 2 种项目结构共 30 组生成验证；包含真实组件和依赖、品牌变量、根类 / RTL、路径碰撞、已有文件保护、三种 apply、应用后再安装组件、CSS 无重复和 Laravel 目录识别。
- 独立 Vite + Base UI 项目实际执行网络安装（192 个包）、TypeScript 与 Vite 8 生产构建通过；浏览器按钮从 0 次增加到 1 次。稳定状态实测 32px 高、`#1c8da0` 背景、白字、pointer 光标与 RTL 根属性。其余 29 组生成结果不等于已完成各自的完整网络安装 / SSR / 构建验收。
- 23 项单元测试、三套官方源码消费端 TypeScript / Tailwind、registry、网站和库构建通过。仍有大 chunk、Zod 注释与上游 Vite 模板的 `__dirname` 迁移提示。
- `qa-project-dialog-browser.js`：7 组交互与三档布局通过，覆盖两处触发 / 焦点、选项与复制命令、Laravel 禁用 Monorepo、apply 与本地源码命令、浅深色 CSS 复制、URL / 刷新、键盘模式切换及独立滚动。Windows 剪贴板会将多行命令换行为 CRLF，核验时按平台换行规范化。
- 既有 Create 的 18 项交互、Nova / Vega / Maia × 两套画布和 1280 / 615 / 390px 回归通过；旧校验脚本同步到“先打开获取代码弹窗、再复制”的新流程。
- 官网参考图 `reference-get-code-{new|existing|theme}-1920-1201.png`，本地高清图 `hdesign-get-code-{new|existing|theme}-1920-1201.png` 保存在 `output/playwright/`。单项目运行图为 `scaffold-vite-base-live-1920-1202.png`。
- npm 公共发布保持暂停，弹窗标明本地源码入口；没有把未发布包名命令当成已能从 npm 下载。其他框架 / Monorepo 的完整消费端运行验收、Dashboard / Sidebar 全量逐区块视觉、主站性能和字体资源继续推进。

## 2026-12-01 第六批：Create 三套官方画布

- Create 从单一 Radix 预览扩展为 Base UI / React Aria / Radix，每套保留官方的 01 / 02 完整画布和七列布局；分别生成 107 / 109 / 107 个源文件，共 323 个。三套使用各自的原语源码与 Provider，未通过同一套 Radix 组件更改标签冒充切换。两套画布按需加载，切换实现或画布时重置本地演示状态。
- `docs/create-source-manifest.json` 增加按实现划分的来源清单，保持原始固定快照不变。70 个 Tabler 图标及全部 8 套官方样式共用。中文、HDesign 主色与现有字体约束保留。
- 组件库配置独立使用 `library`，不占用既有基础色 `base` 参数。URL、分享、预设导入、刷新、浏览器历史、随机锁定及 CLI 命令都包含实现选择；旧链接继续沿用 Radix 画布。
- CLI `init --library base|aria|radix` 保存实现；后续 `source add` 未显式提供 `--base` 时按项目配置安装对应的真实源码。保留显式覆盖选择、修改保护与颜色配置。消费检查实际执行 Aria 初始化及默认源码安装，确认产生 Aria Button、依赖和可通过 TypeScript 的消费代码。
- 新画布的本地演示按各自 API 适配选择器、开关、禁用、菜单动作、模态窗口；基础 UI API 保留官方接口。Aria 画布增加中文 I18nProvider，交易表和发票表补充可访问名称。
- 现场从官网“获取代码”中用键盘选择 React Aria，确认官网 iframe 使用 `/preview/aria/preview-02?base=aria`。Nova 首卡实测宽 374.84375px、高 471px、圆角 14px、内边距 `16px 0 0`、gap 16px，本地同项一致。官网截图 `output/playwright/reference-create-aria-1920-1201.png`。

### 第六批验证与边界

- 21 项单元测试、网站构建、registry 校验、消费端安装 / TypeScript / CSS 验证通过。npm 发布仍暂停，构建仍有大 chunk 提示。
- `qa-create-libraries-browser.js`：三套各 6 组核心交互通过，覆盖货币与保存反馈、滑块步进、偏好开关与重置、新目标 / 进度、订单校验 / 确认，以及 CLI / 分享 / 刷新 / 锁定；3 套 × 8 样式 × 2 画布共 48 组加载与深浅色切换检查通过，三套各 1920 / 615 / 390px 共 9 组布局检查通过。
- 最终构建的 `qa-create-library-switch-browser.js`：配置面板用键盘切换三套真实画布、浏览器前进后退、三套报告 Dialog、两套新增实现各 4 种菜单共 8 组实际弹出 / 选择通过。半透明菜单实测为 `blur(40px) saturate(1.5)`；浅色关键金额的颜色与当前 `--foreground` 一致。保存 6 张稳定的 1920×1080 截图 `create-{base|aria|radix}-{01|02}-1920-1201.png`。
- 高清截图等待 iframe 收到浅色状态及图表动画稳定，避免将主题消息传递过程中的过渡帧当作最终颜色；首卡宽度和全部组件节点的加载不等于每个卡片状态均通过视觉验收。
- 官网完整“获取代码”弹窗包含新项目 / 现有项目 / 主题、模板及项目选项。本批实现的是运行时和源码实现选择，当前在配置面板提供选择、仍复制真实的现有项目初始化命令；完整官方安装弹窗和新项目脚手架流程仍待还原，不能将本批说成 Create 全量 1:1 完成。
- Dashboard / Sidebar 全部区块、其余页面逐路由截图、长文案、字体与生产资源优化继续推进。
- 控制台仍有部分图表在画布切换 / 窄屏初次测量时的零尺寸提示，以及密码示例未放入表单的浏览器提示；未据此宣称全站无警告或所有辅助功能已验收。

## 2026-12-01 第五批：React Aria 官方实现

- 组件文档增加 React Aria 第三套实现，接入 64 类、493 个示例引用 / 489 个独立示例。全站组件文档累计 66 类，三套合计 1497 个引用 / 1485 个独立示例，收集 187 个 UI 文件与 1704 个源码依赖文件。数量描述接入范围，不代表所有状态或像素已验收。
- 保留 Base UI、React Aria、Radix 各自的源码和 API。React Aria 使用 `onPress`、`isDisabled`、`isOpen`、`selectedKeys` 和 `@internationalized/date` 日期模型，不把 Base / Radix 属性套在 Aria 上。文档源码、安装命令、依赖与 API 外链跟随实现切换。
- 官网固定快照未提供 React Aria 的 Menubar / Navigation Menu。对应入口明确解释并禁用缺失实现，仍可用键盘进入已有实现；不以其他原语伪装。侧栏和组件分页保持当前实现。
- `source add --base aria` 安装真实源码、依赖、Tabler 适配器、全部八套样式及菜单外观 helper。React Router 的 `app` 目录 / `~/*` 别名、重复安装和用户修改保护保持有效。消费端应使用 `I18nProvider` 设置中文或 RTL 语言环境。
- 原始 vendor 快照不变；追加清单扩展到 143 个官方文件，包含 Aria 的 Code Block / Trace 与示例，仍使用独立固定提交及逐文件 SHA-256。
- 预览增加 Aria 的中文与 RTL Provider、浮层状态观察；Dialog / Sheet 主示例提供本地保存、必填校验、重开回填及取消草稿。修正保存反馈挤偏触发按钮的问题，反馈放在居中按钮下方；两套既有实现同步修复。普通日期和日期范围明确使用中文显示；自然语言输入注明英文解析，非法输入不沿用旧日期。
- 官网 Aria 对话框现场测量：模态容器宽 384px、圆角 14px、内边距 16px，内部 Dialog 宽 352px。本地同项几何一致；中文文案、字体与图标差异保留，不据此宣称整页像素一致。

### 第五批验证

- 网站构建、库构建、20 项单元测试和 registry 校验通过，仍有大 chunk 与 Zod 注释提示。官方源码消费验证覆盖三套实现、全部已收集 UI 源码和 22 类完整示例的 TypeScript / Tailwind 构建、依赖、别名及修改保护。
- `qa-aria-render-browser.js`：489 个独立 Aria 示例全部非空渲染，未捕获页面异常；640px 预览未检测到根页面横向溢出。此项只验收基础渲染。
- `qa-aria-interactions-browser.js`：10 组真实交互，包括资料保存 / 必填 / 重开 / Escape / 弹窗居中、实现切换和侧栏保持、Select、Checkbox、Switch、Tabs、Combobox 搜索 / 空结果 / 选择、Command 搜索 / 动作关闭、日历键盘 / 翻月、Tooltip 关联 / 关闭，以及缺失实现说明。7 个组件 × 1920 / 615 / 390px 共 21 次布局检查。
- `qa-aria-details-browser.js`：侧边页保存 / 取消 / 回填、菜单多选 / 禁用 / 重开保持、原生 range 键盘步进、禁用复选框、日期选值 / 中文显示 / 三档弹层边界、自然语言有效 / 无效反馈、深色品牌色 / 白字 / Noto Sans SC、日历 RTL 键盘选择。深色保存按钮实测背景 `rgb(28,141,160)`、文字白色。
- 共享预览改动的 Base UI / Radix 12 组核心交互、深色主按钮及 React Router 安装页三档布局继续回归。
- 1920×1080 高清图：`output/playwright/reference-aria-dialog-1920-1201.png`、`aria-dialog-doc-1920-1201.png`、`aria-dialog-dark-1920-1201.png`。官网 Tooltip 首次直接悬停与本地同样未建立鼠标模式；改用实际指针移动路径后本地悬停 / 键盘焦点正常，未为测试修改组件原语。

### 本批后仍未完成

1. Create 的 React Aria 画布切换、其余字体与模板 / 框架创建流程；文档的 Aria 切换不等于 Create 已支持三套运行时。
2. 所有三套示例每个状态的深浅色、RTL、触屏、极窄布局与截图差异验收，以及 Dashboard / Sidebar 的全部区块逐项对照。
3. 首页、Charts、Typeset 与其余文档的完整逐路由视觉对照；长正文 / 样例数据中文化、自托管字体和生产资源分割仍需继续。
4. npm 配置与公开发布继续暂停；本地保存 / 消息流是演示行为，真实认证和医疗业务尚未接通。

后文保留历史检查点，接入数量与 React Aria 状态以本节为准。

## 2026-12-01 第四批：Create 官方配置与品牌素材

- 网站 Logo 替换为用户提供的 `1280X1280.PNG`，实际图片为 1280×259。公开资源与原图 SHA-256 一致；导航中使用原始比例，地址带版本参数避免旧缓存。保留原图白色背景，在深色导航中保证黑色字标可读。
- Create 补齐官方 Vega、Nova、Maia、Lyra、Mira、Luma、Sera、Rhea 共 8 种样式。官网现场样式选择器确认了 8 项；对应 CSS 来自既有固定官方快照，未手写近似样式。
- `registry/create-catalog.json` 通过 AST 读取官方静态数据，包含 7 套基础色、24 套官方主题 / 图表色、5 档圆角、4 种菜单外观、2 种菜单强调。HDesign 主色额外保留 `#1c8da0`；字体保留 Noto Sans SC / Inter / Geist，图标固定 Tabler。
- 画布、配置控件、分享链接和 CLI 共用配置与 Token 计算。修复预览仅更改页面底色、不完整使用 card / popover / secondary / sidebar / foreground 的问题，浅深色使用官方各自的色值。
- 弹出菜单按官方方式处理反色类、半透明类与后挂载 Portal；半透明使用官方伪元素的 40px 背景模糊与 150% 饱和度。实色强调使用主色与对应反白文字；半透明菜单强制使用柔和强调。
- 旧 URL / CLI 的 gray、compact、rounded、soft、solid 等配置迁移为现行配置。随机功能保留锁定的强调值，同时避开不兼容的半透明组合；配色选择器增加可滚动高度，避免长列表挤出视口。
- CLI `init` 输出当前 Token 和官方组件 CSS，源码安装保留 8 套样式与菜单外观 helper。`components.json` 的配置和浏览器使用相同的 `registry/create-theme.mjs`，消费项目可以直接调用安装后的组件与样式。

### 第四批验证

- 19 项单元测试、官方源码消费端 TypeScript / Tailwind 构建、HDesign / 区块安装验证、网站构建、库构建通过。包体积警告仍在。
- `qa-create-expansion-browser.js`：8 套样式 × 2 个画布在浅色 / 深色均加载；4 套菜单实际弹出并选择成功；CLI 复制、完整分享预设、刷新恢复、锁定随机、25 项主题选项通过。1920 / 615 / 390px 根页面不横向溢出，预览高度均大于 400px。
- Logo 实测天然尺寸 1280×259、桌面显示 102×20.625px，无拉伸。1920×1080 的各样式截图保存为 `output/playwright/create-{style}-light-1920-1201.png`。
- 原 Create 的 18 项表单 / 订单演示 / 目标 / 滑块交互、6 个既有画布组合继续通过；共享样式影响到的 Base UI / Radix 12 组基础组件交互及安装页三档布局回归通过，深色主按钮实测为品牌色背景与白字。
- 官网实际切换 Lyra / Rhea 后测量：Lyra 首卡 336×466.5px、圆角 0、间距 16px；Rhea 首卡 374.84375×484px、圆角 24px、内边距 20px、间距 20px，与本地对应卡片相同。两张 1920×1080 官网图为 `reference-create-lyra-1920-1201.png`、`reference-create-rhea-1920-1201.png`；此处只验收指定卡片几何，中文、字体和其余状态仍分别记录。

仍待完成的配置范围：官网更多字体、React Aria 实现切换、模板 / 框架创建方式和所有具体示例的逐状态验收；目前没有据此宣称 Create 全量验收或全站像素完全相同。

## 2026-12-01 第三批：Code Block / Trace 官方新增组件

- 保留原始 `b4a618b97e35f5dadf3a00d51f410c84a2567d4d` 快照，在 `vendor/shadcn-additions` 中追加官方提交 `c1ead5c92572ce6e95dc7bb3221feaf2b3aa59a7` 的 96 个源文件与样式。清单包含逐文件 SHA-256；`npm run sync:upstream-additions` 可重新校验与拉取，不会静默覆盖已修改的补充源码。
- 两套实现各接入 25 个代码块、16 个追踪面板示例，共新增 82 个示例。组件文档累计 66 类、1004 个示例引用、996 个独立示例文件、126 个 UI 源文件、1143 个源依赖文件。目录中的两项从待同步跳转改为本地真实页面。
- Code Block 保留标题与悬浮操作、行号与起始行号、换行、差异 / 高亮行、高度 / 展开、尺寸 / 错误、终端 ANSI、按需语言、流式、Markdown 和消息组合。Trace 保留静态行、完成 / 运行中 / 错误 / 待执行、受控与默认展开、来源、嵌套步骤、变更记录、Dialog / Sheet 和模拟工具流。
- 所有新增 Lucide 图标映射到 Tabler，保留中文操作文案、HDesign 变量与品牌。新增 Rhea / Nova 样式仅抽取 Trace / Code Block 选择器；没有整体更新旧组件样式。
- 文档 API 参考现在呈现官方实际属性说明和表格；修复类型联合中的转义 `\|` 被拆成额外列、段内锚点被显示为原始 Markdown 的问题。高亮 hook `.ts` 也能正确展示与复制。
- CLI 安装 `code-block` 会一并带入可选语法高亮 hook、Shiki 工具、依赖和补充样式。新增完整示例加入 Base UI / Radix 的独立消费端 TypeScript / Tailwind 验证；已有编辑保护保持生效。
- 现场官网测量：主代码块宽 512px、圆角 18px、文字 14px、操作按钮 24px；Trace 图标 16px、行间距 8px。1920×1080 官网图保存在 `output/playwright/reference-code-block-1920-1201.png` 与 `reference-trace-1920-1201.png`。
- 实测发现新追踪标题的 `motion-reduce:shimmer-none` 只隐藏渐变，仍保留背景动画。补充减少动态效果的显式动画停止规则，连同旋转图标停止运动；行为修正保存在生成器中。

### 第三批验证

- `npm test`：16 项通过；`npm run validate:registry`、网站生产构建、库构建通过。构建仍有大 chunk 与 Zod 注释提示，没有据此宣称性能验收完成。
- `npm run test:official-source`：两套实现、React Router 别名、22 类完整示例、Shiki 直接依赖与高亮 hook / 工具、补充样式、编辑保护和消费端 TypeScript / Tailwind 构建通过。
- `qa-official-additions-render-browser.js`：最终生产构建的 82 个新增示例全部非空渲染，没有捕获页面异常或根页面横向溢出。
- `qa-official-additions-browser.js`：两套实现共 12 组交互通过，覆盖高亮、换行、复制内容不含行号、实际文件下载、展开 / 收起、流式增量及复制禁用、键盘折叠、状态与减少动态效果、Dialog 与 Escape；RTL 代码保持 LTR。2 类文档 × 2 套实现 × 1920 / 615 / 390px 共 12 次页面布局和 API 表格列数检查通过。
- 高清图：`official-code-block-base-1920-1201.png`、`official-code-block-radix-1920-1201.png`、`official-trace-doc-dark-1920-1201.png`，均位于 `output/playwright/`。

原第二批中的“Code Block / Trace 待接入”条目已由本节替代；React Aria、Create 其余样式、剩余长正文中文化以及全站逐状态视觉验收继续保留。新增追踪流沿用官方本地模拟，没有接通真实 AI 服务。

## 2026-12-01 第二批：固定快照内文档接入

- 新增剩余 19 类文档：Attachment、Bubble、Carousel、Chart、Combobox、Command、Data Table、Direction、Field、Marker、Menubar、Message Scroller、Message、Navigation Menu、Questionnaire、Resizable、Sidebar、Toast、Typography。
- 累计 64 类、Base UI / Radix 两个版本，922 个示例引用（462 / 460），去重为 914 个独立示例文件；122 个 UI 文件（每套 61 个），1053 个源依赖文件。这个范围覆盖本地固定快照的组件文档，不能等同于当前官网全部内容或所有状态均已验收。
- 保留官方实现差异：Radix 通知使用 Sonner；数据表格与日期选择器按组合模型提供安装命令；Typography 以工具类完整示例安装，不提供不存在的根组件。组合 API 引用不再错误固定到 Calendar / Popover。
- 自动收集官方 app components 与 lib 依赖，增加 Markdown、消息动画与模拟消息流的源码安装。源码复制路径与安装器一致。保留原始 MIT 快照，未修改 vendor 文件。
- 消息类示例根据官方声明加载 Rhea 样式，其余使用 Nova；CLI 同时复制两份样式，代码展开区标注 Rhea 容器类。所有新增运行时图标均适配为 Tabler，未保留 Lucide / Next 运行时导入。
- 接入官方 preview 的 align、hideCode 和 block 参数。Sidebar 固定定位限制在预览区域；两套阅读方向分别使用对应的 DirectionProvider。
- 修复菜单示例勾选 / 单选状态：在示例根组件持有状态，浮层关闭后重开仍保留选择；不修改基础组件的官方受控 API。命令弹窗选择条目后关闭，并给出对应演示反馈。
- 文档中的说明、代码块与示例按官方原顺序呈现，补充表格、编号列表、引用与链接显示；重复章节标题生成唯一锚点，避免目录跳转冲突。
- 修复固定 iframe 导致 loading="lazy" 失效的问题：基于文档占位元素的 IntersectionObserver 加载示例。实测组合框文档共 12 个预览，初始仅加载 1 个，滚动后逐步加载；已加载示例保留当前状态。
- 补充中文标题、说明、菜单、问卷与消息演示控件；英文长正文和部分样例数据仍需继续本地化。

### 第二批验证

- 914 个独立示例在生产预览中全部加载、非空渲染，未捕获页面异常；640px 根页面未检测到横向溢出。此项只证明基础渲染可用，不覆盖每个状态和全部像素差异。
- `qa-official-completion-browser.js`：两种实现各 8 组，共 16 组通过。包含组合框搜索 / 空结果 / 键盘 / 清空 / 多选 / 移除、命令搜索与选择关闭、菜单子项与勾选、导航浮层、数据表格筛选 / 排序 / 选择 / 列显隐、键盘调整面板与通知撤销。
- `qa-official-completion-details-browser.js`：两种实现各 5 组，共 10 组通过。包含轮播、问卷单选多选提交、跨字段校验、侧边栏折叠 / Control+B / 定位边界、预设消息流播放与重置。19 个页面 × 1920 / 615 / 390 三档宽度共 57 次布局检查通过。
- `qa-official-menu-persistence-browser.js`：两套菜单复选及 Radix 单选关闭重开后的值保持通过。
- 最终状态补丁后，单页顺序回归受影响的 79 个菜单 / 命令示例（包含 RTL），全部渲染通过，无页面异常及根页面横向溢出。
- `qa-official-doc-loading-browser.js`：按需加载、重复标题锚点、Data Table 隐藏代码面板、组合安装、Typography 安装、Sidebar 属性表共 6 项通过。
- 官网组合框现场测量：高 32px、字号 14px、圆角 10px，与本地一致；本地宽 233.20px、官网 237.20px，保留字体与文案宽度差异。对照图为 `reference-combobox-1920-1201.png`，本地有两套 `official-combobox-*`、`official-menubar-*`、`official-navigation-*`、`official-sidebar-*` 和 `official-data-table-1920-1201.png`，均为 1920×1080。
- 独立消费项目验证扩展到 15 种完整示例，包括表格、问卷校验、Sidebar、消息流和 Markdown；Base UI / Radix、React Router 别名、TypeScript、Tailwind 和用户改动保护通过。既有 `test:install` 的 39 个 HDesign 组件、61 个旧上游组件、27 个区块与认证适配器回归通过。
- 新增依赖后修复 Streamdown 和 Zod 的生产依赖通告；`npm audit --omit=dev` 实测 0 项。不代表开发依赖或产品安全审计已经全部完成。
- 本批最终网站构建、库构建、12 项单元测试、registry 校验与消费端源码检查通过。构建仍报告大 chunk，以及 Zod 中纯函数注释被 Rollup 忽略的提示；这两项仍保留在后续优化范围。
- 收尾时开发服务重启后仍发生请求超时，已将 5174 切换为已构建的生产预览并实测 HTTP 200；`npm run preview` 可复用该模式，运行前需先 `npm run build`。文档清单在预览中可通过 `/registry/official-docs.json` 读取，浏览器回归不再依赖开发服务器。

### 第二批后仍未完成

1. 官网 React Aria 第三套实现，以及固定快照后新增的 Code Block、Trace 等内容。
2. 64 类文档每个示例的所有状态、RTL、深浅色、触屏和视觉差异验收；当前仅对指定核心交互做了实测。
3. Create 其余官方配置、Dashboard / Sidebar 所有区块逐项回归，以及 Charts / Typeset / 首页与其余文档的完整对照。
4. 长正文和样例数据中文化、自托管字体、生产包与文档数据分割、预览 CSS 裁剪，以及开发模式启动和资源压力。当前仍有大 chunk 警告，Markdown 语法包也增加了按需资源；本轮交付先使用稳定的生产预览。
5. 公共 npm 配置与发布继续暂停。消息流为官方预设的本地模拟，不连接真实 AI / 账户服务，也不代表医疗业务或生产认证已经完成。

下面第一批的未完成条目保留为历史检查点；组件文档数量与接入范围以本节为准。

## 2026-12-01 新增进展

- 官方独立文档由 12 类扩展到 45 类：新增提示、纵横比、头像、面包屑、按钮组、日历、卡片、可折叠区域、上下文菜单、日期选择器、抽屉、下拉菜单、空状态、悬停卡片、输入组合、验证码、列表项、快捷键、标签、原生选择器、分页、进度、单选组、滚动区域、分割线、侧边页、骨架屏、滑块、加载指示器、表格、切换按钮及切换按钮组。各自保留 Base UI 与 Radix 实现、官方变体和组合结构。
- 共有 653 个文档示例引用（Base UI 328、Radix 325），去重为 649 个独立示例文件；另有 90 个基础 UI 文件。生成器记录 746 个源码依赖文件，此数不包含生成的 shared 适配器。数量用于描述接入范围，不等同于全部状态、移动端和视觉均已验收。
- 安装器新增完整示例安装：`source add date-picker-demo drawer-demo --base base`。示例写入 `components/examples`，递归处理 UI、app hooks、工具函数、Tabler 图标、图片 / 链接适配器；消费端 Tailwind 扫描所有已安装组件与示例。
- 修复依赖识别把 `react-day-picker` 等误当 React 核心而跳过的问题；保留源码改动保护与重复安装。支持 React Router 的 `app` 与 `~/*`。
- 日期选择器保持官方组合模型：安装 button / calendar / popover 和 date-fns，显示真实组合源码，不再输出不存在的独立 `date-picker.tsx` 或无效安装命令。复制示例时 hooks、shared、UI 导入路径与安装器输出一致。
- 隔离预览保持稳定的视口尺寸，平时裁切到示例区，打开浮层时解除裁切，触发器始终按原位置锚定；预览占位与代码区不变。避免 Base UI Select 因 iframe resize 自动关闭，日历、子菜单也不再被裁切。Dialog / Drawer / Sheet 的模态行为保留。
- 将 Create 的满屏最小高度、背景和滚动规则限定到 `.hd-create-canvas`，不再影响文档中的日历、骨架屏、卡片与滚动组件；将保护性最大宽度规则放入基础样式层，组件自身的 `max-w-*` 优先。画布内边距恢复官方 40px。
- Sheet 资料示例增加本地保存、必填禁用、重新打开回填及取消草稿；Radix Drawer 增加本地目标确认提示；统一加载 Toaster。Context Menu 主示例的固定勾选值改为可切换的默认值。没有接通真实账户、配送或医疗业务。
- 标题与常用交互中文化，日历默认 zhCN，日期格式使用中文 locale；自然语言解析准确标注仍使用英文 chrono 规则。正文链接、列表、强调与行内代码可正常显示，长行内代码在窄屏换行，代码块仍独立横向滚动。
- 开发预览预打包新增原语依赖并消除 React 重复实例；开发热更新复用 React root。最初头像扫描错误发生在 Vite 追加依赖重优化期间，生产构建逐例扫描通过，不能把该次失败当作已通过结果。

### 本轮核验结果

- `npm run build`、`npm run build:lib`、`npm test`（12 项）、`npm run validate:registry`、`npm run test:install` 均通过；旧 registry 的 97 / 61 计数与新官方文档 45 类是不同范围。
- `qa-official-batch-render-browser.js`：最终生产构建中 649 个独立文档示例均完成真实浏览器加载、非空渲染且未捕获页面异常，640px 宽度未检测到根页面横向溢出。653 个引用中有重复使用的同一示例，未重复计数。
- `npm run test:official-source`：两套基础组件及 7 类完整示例（日期选择、自然语言日期、抽屉、自定义输入、头像菜单、链接面包屑、图片列表项）在隔离消费项目通过 TypeScript、Tailwind、依赖、React Router 别名与用户修改保护。包含示例的 `w-[212px]` 工具类确实生成。
- `qa-official-batch-ui-browser.js`：两套实现各 4 组，共 8 组交互通过，覆盖日期选值、菜单与子菜单、菜单勾选 / 禁用、抽屉值变更与关闭；另验证打开浮层后触发器与代码区位置变化小于 1px。
- `qa-official-batch-details-browser.js`：两套实现各 6 组，共 12 组交互通过，覆盖 OTP 受控 / 禁用、范围滑块键盘步进、多选切换、折叠展开、内部滚动、Sheet 保存 / 校验 / 取消。15 页 × 1920 / 615 / 390 三档宽度共 45 次布局检查通过，并核验三档日期弹层均在视口内。
- `qa-official-source-and-theme-browser.js`：深色日历选中态 `rgb(28,141,160)` 背景 / 白字，Noto Sans SC；抽屉 hook 与图片适配器复制路径正确，完整示例命令存在，组合安装与 date-fns 依赖存在，手动安装显示真实组合代码。
- `qa-official-interactions-browser.js`：本轮重新回归首批组件的 12 组交互、Dialog 深色主按钮白字与 React Router 安装页三档宽度，均通过。中途发现 Select 被 iframe 尺寸变化关闭的回归，已修复后重测。
- Create 样式作用域修正后，重新运行 `qa-official-create-browser.js`：18 项交互、Nova / Vega / Maia × 01 / 02 六组画布、1280 / 615 / 390px 三档布局均通过。
- 现场访问官网日历：宽 214px、日期格 28×28px、字号 14px、圆角 10px；本地对应尺寸一致。本地总高 261.19px、官网 264.39px，locale 与字形布局仍有差异，未宣称像素完全一致。
- 1920×1080 高清图在 `output/playwright/`：`reference-calendar-1920-1201.png`、`official-calendar-1920-1201.png`、`official-calendar-dark-1920-1201.png`，以及两套 date-picker / dropdown / drawer 的 `*-1920-1201.png`。

### 本轮之后仍需推进

1. 固定快照内其余 19 类文档仍为既有实现或待独立适配：attachment、bubble、carousel、chart、combobox、command、data-table、direction、field、marker、menubar、message-scroller、message、navigation-menu、questionnaire、resizable、sidebar、toast、typography。其组件源文件可能已由依赖带入，但不能据此算作文档与全部交互完成。
2. 官网 React Aria 实现、更新的 Code Block / Trace 与其他晚于固定快照的内容尚未覆盖。
3. 45 类已接入文档的所有示例仍需进一步逐状态、深浅色、RTL、极窄宽度与视觉差异核验。全量渲染通过仅代表没有捕获到运行异常、示例非空，并非所有交互完成。
4. 中文长正文、英文演示资料与时间展示还需持续本地化；Noto Sans SC 当前依赖环境字体，消费项目需自行加载字体资源。
5. Create 全部官方配置、Dashboard / Sidebar 每一区块、Charts / Typeset / 首页与其他文档路线仍按下文未完成清单推进。
6. 生产构建主站仍约 1.09MB，预览 CSS 约 801KB（未 gzip），仍有大 chunk 警告；性能优化尚未完成。npm 公共发布和真实认证按既有边界处理。

下文保留之前检查点，数量与状态以本节最新范围为准。

## 2026-11-23 新增进展

- 12 类高频组件文档改为官方快照对应的独立示例：Accordion、Alert Dialog、Button、Checkbox、Dialog、Input、Popover、Select、Switch、Tabs、Textarea、Tooltip。
- Base UI、Radix 两套真实实现，各 94 个独立示例引用；188 个独立源文件均已逐例在浏览器渲染，不再通过切换标签复用同一实现。
- 安装、用法、组合结构、变体、状态、RTL 示例与官方 API 链接按文档顺序呈现。保留本地源文件，提供复制、展开与基础语法着色。
- 新增 `source add --base base|radix` 真实源码安装入口；依赖、工具函数、图标、Nova 样式与许可证一起复制。React Router 识别 app 目录及现有 `~/*` 别名。
- 对话框预览在打开时扩展为视口浮层，避免被文档卡片的 iframe 裁切；关闭恢复原布局与触发器焦点。资料示例增加本地保存、必填校验与回填，不连接账户服务。
- 修复 Base UI Tooltip 的 role 与 aria-describedby 关联，以及 Progress 的可访问数值。
- 官网现场测量：对话框 384px 宽，触发器 32px 高、14px 字号、10px 圆角、左右 10px 内边距。本地使用相同 Nova 规则，弹窗宽度 384px。中文说明行数使弹窗高度与官网英文不同，不用固定高度掩盖文本差异。
- 新验证：188 个独立示例渲染通过、24 个页面宽度组合通过；`test:official-source` 验证 Base UI / Radix 全部已收集源码图、React Router alias、重复安装、用户修改保护、TypeScript 与消费端 Tailwind 编译。
- 两种实现各 6 组交互通过：资料保存 / 必填 / 回填、选择器值与键盘、复选框鼠标 / Space / 禁用、开关鼠标 / Space、选项卡与面板 / 方向键、Tooltip 悬停。React Router 安装页 1920 / 615 / 390px 通过；深色主按钮实测 `rgb(28,141,160)` 背景、白色文字。
- 按官网截图将示例源码折叠区恢复为 110px、14px 字号与居中展开按钮，复制内容仍保留来源标注。
- 新截图：`official-button-doc-1920-1123.png`、`official-dialog-open-1920-1123.png`、`official-dialog-open-390-1123.png`；官网参考 `reference-dialog-doc-1920-1123.png`、`reference-dialog-open-1920-1123.png`。

以上是本轮新增范围。下文 2026-11-19 的检查项保留为前一检查点记录。

## 验收口径

目标是官方页面结构、组件组成、尺寸和交互的忠实适配，不重新创作设计。明确保留的差异是 HDesign 品牌、`#1c8da0`、中文文案、Noto Sans SC 和 Tabler 图标。因此，中文文本换行、字宽和图标轮廓不会与官网英文 / Inter / Lucide 的像素完全相同。

官方源码依据为仓库内固定快照 `b4a618b97e35f5dadf3a00d51f410c84a2567d4d`。线上官网可能包含更晚内容，不能用固定快照中的数量宣称已覆盖官网当前全部功能。

## 已完成的本轮修复

| 范围 | 核验发现 | 当前处理 |
| --- | --- | --- |
| 文档框架 | 主阅读栏位置、标题动作、移动端导航与复制按钮不一致 | 1920px 下阅读栏宽 640px；导航、动作按钮与独立滚动区域已调整 |
| 组件主示例 | 将说明、解剖结构混在展示画布里 | 画布只展示组件；代码与 API 独立排布，代码可展开 |
| 安装 | 框架入口、包管理器命令和局部转义问题 | 7 个框架入口；命令随包管理器更新，支持键盘切换 |
| 组件目录 | HDesign 扩展与官方基础组件混排 | 分区展示；Code Block / Trace 明确标记待同步并指向官方文档 |
| 搜索 | 键盘选择与焦点管理不完整 | 使用 Dialog + cmdk，支持箭头、Enter、Escape 与焦点恢复 |
| 顶部按钮 | 图标、文字垂直不齐 | 实测内容与按钮中心偏差小于 1px |
| 图表概览 | 86% 不居中 | 水平、垂直中心偏差均为 0px |
| Create 01/02 | 原来是同一批自绘卡片换顺序，缺少画布其余内容 | 改用官方两套完整组合，保留七列及横向 / 纵向浏览 |
| Create 样式 | 样式选择只改变阴影等少量属性 | 接入官方 Nova / Vega / Maia 样式规则，配置同步进隔离画布 |
| Create 大字 | 官方样式选择器覆盖了金额字号 | 正确分配 CSS layer，余额实测恢复 48px |
| Create 滑块 | 方向状态缺失导致轨道塌陷 | 接入官方 Tailwind 状态变体，轨道与方向键步进通过 |
| Create 进度 | 显示值与可访问数值不同步 | Progress 根节点透传 value |
| Create 浮层 | 第二套卡片缺失 TooltipProvider 导致崩溃 | 补齐上下文，Dialog / Tooltip / 菜单使用独立画布主题 |
| Create 手机 | iframe 被 flex 压成 150px 高 | 设置非压缩高度；615 / 390px 下实测 960px 高，不再塌陷 |
| Create 配置 | 分享、重新载入、锁定和命令生成不完整 | URL 持久化、导入校验、随机忽略锁定项、完整命令复制 |
| Create 示例动作 | 原始部分示例为静态按钮 | 增加储蓄目标、投资金额校验 / 演示确认、货币与阈值、报告、偏好重置等本地行为 |

Create 适配的 107 个源文件与 70 个官方 Tabler 图标列于 `create-source-manifest.json`。33 / 31 是两套入口引用的卡片组件数量，不是 DOM Card 节点数；含内嵌卡片的浏览器实测为 37 / 32。不能把节点计数等同于所有动作已经业务接通。

## 可复现验证

- `npm test`：4 个文件、12 个测试通过。
- `npm run validate:registry`：97 个 HDesign 项、61 个官方核心源码项校验通过。
- `npm run build`：通过；仍有主站大 chunk 警告，不能视为性能验收已完成。
- `npm run build:lib`：通过。
- `npm run test:install`：39 个 HDesign 源码组件、61 个官方源码组件、27 个页面区块、认证适配器和消费端 TypeScript / CSS 检查通过。使用现有依赖，不代表干净机器网络安装或公共发布成功。
- `scripts/qa-official-create-browser.js`：18 项交互断言、3 种样式 × 2 套画布；1280 / 615 / 390px 无父页面横向溢出，画布高度不低于 400px；本次运行无页面异常。
- `scripts/qa-create-settled-browser.js`：等图表动画结束后，6 根柱形均有实际非零高度，余额字号 48px。
- `scripts/qa-docs-browser.js`：文档交互与 6 页 × 4 种宽度的布局检查。
- `scripts/qa-rendering-browser.js`：字体资源、顶部按钮中心、环形图百分比和实际画布节点。

截图位于 `output/playwright/`，主要证据：

- `parity-official-create-light-1920.png`
- `parity-official-create-dark-1920.png`
- `parity-official-create-02-dark-1920.png`
- `parity-official-create-mobile-390.png`
- `parity-official-create-settled-1920.png`
- `parity-components-final-1920.png`
- `parity-dialog-top-final-615.png`

本轮重新抓取线上 Create 时，该次会话未能等到完整卡片加载（60 秒超时）。这一次线上检查不计为通过；还原依据包括此前成功保存的官网截图与本地固定快照。不能把本地成功渲染当作本次线上抓取成功。

## 仍未完成：按后续验收顺序

1. 组件与 AI 文档：当前 259 页及基础渲染已接入，继续逐项验收全部变体、错误状态、键盘、触屏、RTL 与浮层边界；渲染扫描不等于每个交互和视觉像素均完成验收。
2. 静态展示动作：消息编辑 / 重试、Chat 工具栏，以及 Create 的里程碑 / 社交链接 / 通知 / 转账 / 文件 / 邀请 / 收款设置已补齐本地状态流；继续处理安全设置、账单和其他菜单动作，按具体语义实现或明确禁用，不能用统一成功提示冒充真实实现。
3. 视觉细节：首页、Dashboard / Sidebar、Charts、Typeset 已有指定布局与状态回归，仍需维护全站截图基线、差异阈值和每个状态的比较；中文、Noto Sans SC、Tabler 与品牌色属于明确保留的差异。
4. 中文化：基础导航和主要控件已覆盖，部分 Markdown 样例、迁移提示词和长正文仍需逐项处理；代码标识符、命令及原始日志保留其技术含义。
5. 消费端矩阵：五种框架的 Base UI 单项目 / Monorepo 已有实际运行验证，继续扩展每种框架与 React Aria / Radix 的组合及升级兼容性；Laravel 仍以已有 React Starter Kit 的源码写入为限。
6. 性能：文档按页加载已实现，主站约 1.12MB、独立示例运行时约 637KB（未 gzip）和语法高亮依赖仍需分割，预览 CSS 与字体首次加载需要持续测量。
7. 持续集成：已有构建、工程生成与源码消费检查；浏览器状态与截图差异基线仍需纳入可重复执行的持续验收。
8. 公共服务与医疗扩展：npm 配置 / 公开发布依用户要求暂停。认证真实后端、医疗业务、权限与临床场景的接入和验收另行推进，前端示例不代表这些服务已完成。

## 维护与边界

- `npm run sync:create-preview` 根据固定快照重建生成文件。行为定制在 `scripts/create-preview-enhancements.mjs`；不要只修改生成的卡片，否则下次同步会覆盖。
- Create 表单行为适配在 `scripts/create-form-enhancements.mjs`。预览通过独立入口 `create-preview.html` 渲染，以避免官方 Tailwind 重置样式污染既有 HDesign API。
- GitHub Pages 静态预览已部署；公开 npm 发布按约定暂停，真实认证后端与医疗业务仍未接入。没有创建账户或触发真实支付 / 投资 / 设备配对。
- 目前是前端基础与医疗扩展的准备工作，不代表医疗合规、安全认证或生产适用性已获验证。
