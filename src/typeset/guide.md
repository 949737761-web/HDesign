# 字样 Typeset

一份可随项目维护的样式表，为 HTML 和渲染后的 Markdown 提供统一排版，适用于文章、文档和流式聊天。

Markdown 渲染后会得到标题、段落、列表和表格等 HTML 元素。这些元素默认没有统一排版，需要逐项调整字号、行高与间距。

博客、文档和聊天应用往往各有一套样式。新增一个场景，就要重新处理标题大小、列表缩进和段落之间的距离。

**字样 Typeset** 将这些规则放在一份 CSS 里。将内容包在 `typeset` 容器中，即可为其中的 HTML 元素应用排版。样式表随项目一起维护，可以直接修改。

每套字样由一个预设类定义。同一应用可以给文档和聊天各设一套排版参数，分别调整阅读节奏。

```css
.typeset-docs {
  --typeset-font-body: var(--hd-font-family, sans-serif);
  --typeset-font-heading: var(--hd-font-heading, inherit);
  --typeset-font-mono: ui-monospace, monospace;
  --typeset-size: 16px;
  --typeset-leading: 1.75;
  --typeset-flow: 1.25em;
}
```

[打开字样工作台](/typeset)

## 排版原则 {#principles}

比例、字距、行宽和元素间距都会影响阅读。把每一个细节都做成单独的设置，会让一套排版难以维护。

正文的阅读节奏由**字号、行高和段距**三个值决定。标题层级、列表缩进和分隔线周围的间距由这些值推导。

## 功能特性 {#features}

- **随容器缩放。** 可继承聊天气泡或文章的字号。窄屏下正文会略微放大。
- **跟随主题。** 字体和颜色由应用变量提供，深色模式使用同一套排版规则。
- **按场景调整。** 在预设里改变字号、行高和段距，整篇内容会一起更新。
- **适合流式内容。** 追加新内容块时，已渲染内容的块间距保持稳定。

## 创建字样 {#building-your-typeset}

在[字样工作台](/typeset)选择字体、字号和阅读宽度，并在文档、聊天、文章、更新日志和笔记样例中比较效果。

将 [typeset.css](/typeset.css) 下载到全局 CSS 所在目录。使用 Tailwind 时，在 Tailwind 之后引入这份文件。

```css
@import "tailwindcss";
@import "./typeset.css";
```

把工作台生成的预设加入全局样式，然后给 Markdown 渲染结果加上两个类。

```tsx
<div className="typeset typeset-docs">
  <YourMarkdownRenderer>{content}</YourMarkdownRenderer>
</div>
```

`typeset` 应用排版规则，`typeset-docs` 提供当前场景的参数。

## 自定义预设 {#custom-typesets}

单独使用 `typeset` 也有默认排版。

```css
.typeset {
  --typeset-font-body: inherit;
  --typeset-font-heading: var(--font-heading);
  --typeset-font-mono: var(--font-mono);
  --typeset-size: 1em;
  --typeset-leading: 1.75;
  --typeset-flow: 1.25em;
}
```

- `--typeset-size` 设置基准字号。`1em` 继承所在容器的字号。
- `--typeset-leading` 控制一段文字内部的行高。
- `--typeset-flow` 控制块间距，标题和段落以此计算各自的间隔。

行宽由外层布局控制。工作台的「行宽」会为导出预设写入 `max-width`。

```css
.typeset-chat {
  --typeset-leading: 1.6;
  --typeset-flow: 1em;
}

.typeset-docs {
  --typeset-size: 16px;
  --typeset-flow: 1.5em;
}
```

```tsx
<div className="typeset typeset-chat">{message}</div>
<article className="typeset typeset-docs">{page}</article>
```

单个容器也可以直接覆盖变量。

```tsx
<article className="typeset [--typeset-flow:1.75em]">…</article>
```

## 自定义主题 {#custom-themes}

为长文阅读加载 Lora，给信息密集的界面使用现有无衬线字体。

```css
.typeset-reading {
  --typeset-font-body: var(--font-lora, Georgia, serif);
  --typeset-font-heading: var(--font-lora, Georgia, serif);
  --typeset-size: 18px;
  --typeset-leading: 1.9;
  --typeset-flow: 2em;
}

.typeset-compact {
  --typeset-font-body: var(--hd-font-family, sans-serif);
  --typeset-size: 14px;
  --typeset-leading: 1.6;
  --typeset-flow: 1em;
}
```

## 可访问性与深色模式 {#accessibility-and-dark-mode}

可为偏好大字号或更宽松行距的读者提供另一套预设。

```css
.typeset-large {
  --typeset-size: 18px;
  --typeset-leading: 2;
  --typeset-flow: 2em;
}
```

深色模式可沿用应用的主题变量。HDesign 独立接入时，可以在全局样式中把组件库 Token 映射到字样使用的变量。

```css
:root {
  --color-foreground: var(--hd-color-text-primary);
  --color-muted-foreground: var(--hd-color-text-secondary);
  --color-border: var(--hd-color-border);
}

[data-theme="dark"] .typeset {
  --typeset-leading: 1.9;
}
```

## 响应式表格 {#responsive-table}

表格保留原生语义并自动换行。内容较宽时，用 `typeset-scroll` 包裹表格或其他宽内容块来启用横向滚动。

```tsx
<div className="typeset-scroll" tabIndex={0} aria-label="表格">
  <table>…</table>
</div>
```

## 覆盖样式 {#overrides}

字样样式位于 `components` 层，元素选择器使用 `:where()` 降低优先级。可用 Tailwind 工具类或常规 CSS 覆盖单个元素。

```tsx
<div className="typeset typeset-docs">
  <p className="text-lg">正文采用更大的字号。</p>
</div>
```

## 排除局部内容 {#opting-out}

给嵌入内容加上 `not-typeset` 或 `data-not-typeset`，其子树会跳过字样的元素规则。字号、字体等继承属性仍可由嵌入组件自行指定。

```tsx
<div className="typeset">
  <p>应用字样的正文。</p>
  <Card className="not-typeset">独立组件。</Card>
</div>
```

## 流式内容 {#streaming}

新内容块加入后，已有内容块的样式保持稳定。

- 布局规则避开会因后续内容而改变匹配结果的 `:last-child`、`:has()` 和 `:empty`。
- 块间距从新内容块自身的 `margin-block-start` 产生。
- 表格行分隔线由新增行的单元格提供。

仍在生成的一段文字会正常增长换行。

## 方案对照 {#prior-art}

Tailwind Typography 的 `prose` 类也可为 Markdown 或 CMS 输出提供默认排版。两者的配置方式如下。

| 项目 | Tailwind Typography | 字样 Typeset |
| --- | --- | --- |
| 字号 | `prose-sm` 等尺寸预设 | 相对容器的字号 |
| 深色模式 | `prose-invert` | 跟随主题变量 |
| 主题 | Prose 色彩变量 | 字体与阅读节奏变量 |
| 局部覆盖 | `prose-a:` 等修饰符 | 工具类或 CSS |
| 流式内容 | 常规文档排版 | 为稳定追加内容设计 |
| 分发 | 安装 Tailwind 插件 | 项目内的 CSS 文件 |

字样沿用了低优先级选择器与局部排除的做法。上游样式来自 MIT 许可的 shadcn/ui。
