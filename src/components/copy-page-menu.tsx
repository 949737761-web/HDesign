import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "./dropdown-menu"
import { HDesignIcon } from "../icons"
import { Button } from "./button"

export interface CopyPageMenuProps {
  /** Text shown in the trigger. */
  label?: string
  /** Page title used as the Markdown heading. */
  title?: string
  /** Plain text copied by the first menu item. Defaults to the visible document text. */
  text?: string
  /** Markdown copied by the second menu item. */
  markdown?: string
  /** URL copied by the optional link item. Defaults to the current page. */
  url?: string
  /** Whether to expose the copy-link action. */
  includeLink?: boolean
}

function currentPageText() {
  return document.querySelector("main")?.innerText?.trim() || document.body.innerText.trim()
}

function currentPageMarkdown(title?: string, text?: string) {
  const heading = title?.trim() || document.querySelector("main h1")?.textContent?.trim() || "HDesign 页面"
  const body = text?.trim() || currentPageText()
  return `# ${heading}\n\n${body}`
}

export function CopyPageMenu({ label = "复制页面", title, text, markdown, url, includeLink = true }: CopyPageMenuProps) {
  const copy = (value: string, message: string) => {
    const notify = (detail: string) => window.dispatchEvent(new CustomEvent("hdesign:toast", { detail }))
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(value).then(() => notify(message), () => notify("复制失败，请手动复制"))
      return
    }
    const area = document.createElement("textarea")
    area.value = value
    area.setAttribute("readonly", "")
    area.style.position = "fixed"
    area.style.opacity = "0"
    document.body.appendChild(area)
    area.select()
    try {
      notify(document.execCommand("copy") ? message : "复制失败，请手动复制")
    } catch {
      notify("复制失败，请手动复制")
    } finally {
      area.remove()
    }
  }

  return <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <Button className="hd-copy-page-trigger" variant="secondary" size="sm" aria-label={`${label}，打开复制选项`}>
        <HDesignIcon name="copy" size={15} />
        <span>{label}</span>
        <HDesignIcon name="chevron-down" size={14} />
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end" className="hd-copy-page-menu">
      <DropdownMenuLabel>复制内容</DropdownMenuLabel>
      <DropdownMenuItem onSelect={() => copy(text?.trim() || currentPageText(), "页面内容已复制")}>
        <HDesignIcon name="file-copy" size={15} />
        <span>复制页面文本</span>
      </DropdownMenuItem>
      <DropdownMenuItem onSelect={() => copy(markdown?.trim() || currentPageMarkdown(title, text), "Markdown 已复制")}>
        <HDesignIcon name="copy" size={15} />
        <span>复制 Markdown</span>
      </DropdownMenuItem>
      {includeLink ? <>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => copy(url || window.location.href, "页面链接已复制")}>
          <HDesignIcon name="link" size={15} />
          <span>复制页面链接</span>
        </DropdownMenuItem>
      </> : null}
    </DropdownMenuContent>
  </DropdownMenu>
}
