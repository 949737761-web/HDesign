import type { GuideTopic } from "./registry-guides"

/** Export the documented content, including copyable code and table structure. */
export function guideMarkdown(guide: GuideTopic, linkUrl: (href: string) => string = value => value) {
  const callout = guide.callout ? `> ${guide.callout.body}${guide.callout.link ? ` [${guide.callout.link.label}](${linkUrl(guide.callout.link.href)})` : ""}\n\n` : ""
  return `# ${guide.title}\n\n${guide.description}\n\n` + callout + guide.sections.map(section => {
    const blocks = section.hideHeading ? [section.body] : [`## ${section.title}`, section.body]
    if (section.link) blocks.push(`[${section.link.label}](${linkUrl(section.link.href)})`)
    if (section.links) blocks.push(section.links.map(link => `- [${link.label}](${linkUrl(link.href)})`).join("\n"))
    if (section.table) {
      const cell = (value: string) => value.replaceAll("|", "\\|").replaceAll("\n", " ")
      blocks.push([section.table.columns, section.table.columns.map(() => "---"), ...section.table.rows].map(row => `| ${row.map(cell).join(" | ")} |`).join("\n"))
    }
    if (section.example) blocks.push(`交互示例：${section.example}`)
    if (section.code) blocks.push(`\`\`\`\n${section.code}\n\`\`\``)
    return blocks.join("\n\n")
  }).join("\n\n") + "\n"
}
