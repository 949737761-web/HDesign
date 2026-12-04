// Uses the same source-owned provider installed by `source add theme-provider`.
import { IconMoon, IconSun } from "@tabler/icons-react"
import { ThemeProvider, useTheme } from "../foundation/theme-provider"
import { Button } from "../official/base/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../official/base/ui/dropdown-menu"

export function ModeToggle() {
  const { theme, setTheme } = useTheme()
  return (
    <div className="flex items-center gap-4">
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline" size="icon" aria-label="切换主题" />}>
          <IconSun className="size-4 dark:hidden" />
          <IconMoon className="hidden size-4 dark:block" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-32">
          <DropdownMenuItem onClick={() => setTheme("light")}>浅色</DropdownMenuItem>
          <DropdownMenuItem onClick={() => setTheme("dark")}>深色</DropdownMenuItem>
          <DropdownMenuItem onClick={() => setTheme("system")}>跟随系统</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <span role="status" className="text-sm text-muted-foreground">
        当前设置：{theme === "system" ? "跟随系统" : theme === "dark" ? "深色" : "浅色"}
      </span>
    </div>
  )
}

export function ModeToggleDemo() {
  return <ThemeProvider storageKey="hdesign-guide-theme"><ModeToggle /></ThemeProvider>
}

export default ModeToggleDemo
