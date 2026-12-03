import { createHighlighterCore } from "shiki/core"
import { createJavaScriptRegexEngine } from "shiki/engine/javascript"
import tsx from "shiki/langs/tsx.mjs"
import light from "shiki/themes/github-light.mjs"
import dark from "shiki/themes/github-dark.mjs"

const highlighter = createHighlighterCore({
  langs: [tsx],
  themes: [light, dark],
  engine: createJavaScriptRegexEngine(),
})

export async function highlightChart(source: string, theme: string) {
  return (await highlighter).codeToHtml(source, {
    lang: "tsx",
    theme: theme === "dark" ? "github-dark" : "github-light",
  })
}
