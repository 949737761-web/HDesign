import * as React from "react"
import catalog from "./official/ai-catalog.json"
import { OfficialComponentDoc } from "./OfficialComponentDoc"
import { CopyPageMenu } from "./components/copy-page-menu"
import { Button } from "./components/button"
import { HDesignIcon } from "./icons"
import { sitePath, siteUrl } from "./site-url"

export default function AiElements({ navigate }: { navigate: (path: string) => void }) {
  const path = sitePath(window.location.pathname).replace(/\/$/, "")
  const name = path.split("/").at(-1)!
  const entries = Object.entries(catalog)
  const extraMigrations = [
    ['attachments.tsx', '附件', '/docs/components/base/attachment'],
    ['code-block.tsx', '代码块', '/docs/components/base/code-block'],
    ['commit.tsx', '追踪面板', '/docs/components/base/trace#commit'],
    ['question.tsx', '问卷', '/docs/components/base/questionnaire'],
    ['shimmer.tsx', 'shimmer', '/docs/utils/shimmer'],
  ]
  const alternatives = [
    ['artifact.tsx', 'Card、Button、Tooltip', '/docs/components/base/card'],
    ['audio-player.tsx', 'audio、Button Group、Slider', '/docs/components/base/slider'],
    ['canvas / connection / controls / edge / node / panel / toolbar', 'React Flow、Card、Button Group', 'https://reactflow.dev'],
    ['environment-variables.tsx', 'Item、Badge、Switch', '/docs/components/base/item'],
    ['image.tsx', 'img', 'https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/img'],
    ['jsx-preview.tsx', 'JSX 解析器', 'https://github.com/TroyAlford/react-jsx-parser'],
    ['mic-selector.tsx / voice-selector.tsx', 'Combobox', '/docs/components/base/combobox'],
    ['open-in-chat.tsx', 'Dropdown Menu', '/docs/components/base/dropdown-menu'],
    ['package-info.tsx', 'Item、Badge', '/docs/components/base/item'],
    ['persona.tsx', 'Rive 动画', 'https://rive.app'],
    ['sandbox.tsx', 'Trace、Tabs、Code Block', '/docs/components/base/trace'],
    ['schema-display.tsx', 'Collapsible、Badge、Code Block', '/docs/components/base/collapsible'],
    ['snippet.tsx', 'Input Group', '/docs/components/base/input-group'],
    ['speech-input.tsx', 'Button、Spinner、Web Speech API', '/docs/components/base/spinner'],
    ['transcription.tsx', '每个分段使用 Button 跳转', '/docs/components/base/button'],
    ['web-preview.tsx', 'iframe、Input Group 地址栏', '/docs/components/base/input-group'],
  ]
  if (name !== "ai-elements") return <OfficialComponentDoc key={path} namespace="ai-elements" name={name} navigate={navigate} />
  const go = (event: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    navigate(target)
  }
  return <main className="hd-docs-page hd-docs-article hd-ai-elements-index">
    <article className="hd-doc-article">
      <div className="hd-doc-title-row"><div><h1>AI Elements</h1></div><div className="hd-doc-actions"><CopyPageMenu title="AI Elements" /><Button variant="outline" size="icon" aria-label="打开第一个 AI 组合" onClick={() => navigate('/docs/ai-elements/base/chain-of-thought')}><HDesignIcon name="chevron-right" size={16} /></Button></div></div>
      <p className="hd-lead">用 shadcn/ui 组件组合代理式交互界面。</p>
      <section className="hd-doc-section">
        <p>AI Elements 是可复制到项目的前端组合，每个模式都由已有组件构成。源码由你维护，无需另外安装一套组件包。</p>
        <p>对话由消息轮次组成，消息滚动器在流式回复时保持阅读位置。推理、工具调用和计划使用追踪面板，让执行过程保持统一的结构。</p>
        <p>准备构建聊天应用？可以查看<a href="https://github.com/shadcn-ui/chatbot-template" target="_blank" rel="noreferrer">上游聊天模板</a>，并按项目选择 Base UI、React Aria 或 Radix 对应的组件 API。</p>
        <p className="hd-ai-demo-note">站内演示使用本地预设数据，不会执行终端命令、连接模型或修改业务数据。</p>
      </section>
      <section id="patterns" className="hd-doc-section"><h2>组合模式</h2>
        <div className="hd-ai-pattern-grid">{entries.map(([key, item]) => <a key={key} href={siteUrl(`/docs/ai-elements/base/${key}/`)} onClick={event => go(event, `/docs/ai-elements/base/${key}`)}><strong>{item.title}</strong><span>{item.description}</span></a>)}</div>
      </section>
      <section id="migration" className="hd-doc-section"><h2>从 AI SDK Elements 迁移</h2>
        <p>已有 AI SDK Elements 源码可以继续使用。新的模式使用 Trace、Code Block、Input Group 等组件重新组合；每个模式的迁移章节保留对应导出和属性的迁移说明。</p>
        <p>先安装所需基础组件，再复制模式源码。不要把预设消息流当成真实模型连接；服务端鉴权、工具授权与输出校验由消费应用处理。</p>
        <div className="hd-doc-markdown-table"><table><thead><tr><th>原始文件</th><th>对应模式</th></tr></thead><tbody>{entries.map(([key, item]) => <tr key={key}><td><code>{({ chat: 'conversation', subagent: 'agent' } as Record<string, string>)[key] ?? key}.tsx</code></td><td><a href={siteUrl(`/docs/ai-elements/base/${key}/`)} onClick={event => go(event, `/docs/ai-elements/base/${key}`)}>{item.title}</a></td></tr>)}</tbody></table></div>
        <div className="hd-doc-markdown-table"><table><thead><tr><th>其他原始文件</th><th>对应组件</th></tr></thead><tbody>{extraMigrations.map(([file, label, href]) => <tr key={file}><td><code>{file}</code></td><td><a href={siteUrl(href)} onClick={event => go(event, href)}>{label}</a></td></tr>)}</tbody></table></div>
      </section>
      <section id="alternatives" className="hd-doc-section"><h2>没有直接替代的元素</h2><p>上游未重建以下较少使用的元素，现有源码仍可继续使用。可按对应基础组件进行组合，以下资源不代表 HDesign 已实现这些业务能力。</p>
        <div className="hd-doc-markdown-table"><table><thead><tr><th>AI SDK Elements</th><th>可组合的基础能力</th></tr></thead><tbody>{alternatives.map(([file, label, href]) => <tr key={file}><td><code>{file}</code></td><td><a href={siteUrl(href)} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined}>{label}</a></td></tr>)}</tbody></table></div>
      </section>
      <section id="new-projects" className="hd-doc-section"><h2>新项目</h2><p>先从基础组件开始，选择一个模式，并安装包含其工具函数与依赖的完整示例。各模式页面的命令跟随所选原语。</p><pre className="hd-code-panel"><code>node scripts/hdesign-ui.mjs source add tool-demo --base base --cwd ../my-app</code></pre><p>在应用中引入生成的样式，用 <code>style-rhea</code> 容器渲染该模式；模型和工具由自己的服务实现。</p></section>
      <nav className="hd-doc-pagination" aria-label="AI 组合分页"><button onClick={() => navigate('/docs/components')}><small>上一页</small><strong>组件</strong></button><button onClick={() => navigate('/docs/ai-elements/base/chain-of-thought')}><small>下一页</small><strong>思考链</strong></button></nav>
    </article>
    <aside className="hd-doc-aside"><div className="hd-on-this-page"><p>本页内容</p><a href="#patterns">组合模式</a><a href="#migration">从 AI SDK Elements 迁移</a><a href="#alternatives">没有直接替代的元素</a><a href="#new-projects">新项目</a></div><section className="hd-deploy-card"><h2>构建 HDesign 应用</h2><p>组合可编辑源码，接入自己的业务。</p><Button variant="outline" size="sm" onClick={() => navigate('/create')}>创建项目</Button></section></aside>
  </main>
}
