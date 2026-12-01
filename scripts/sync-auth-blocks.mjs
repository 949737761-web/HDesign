import fs from "node:fs"
import path from "node:path"

// This is a mechanical adaptation of the pinned upstream snapshot. Keep the
// original layout classes and component composition; localize only content,
// imports, branding, icons and form metadata.
const root = process.cwd()
const upstream = path.join(root, "vendor/shadcn-ui/apps/v4/registry/new-york-v4")
const sourceHeader = "// Adapted from shadcn/ui (MIT), snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.\n// Original composition and layout retained. See ../LICENSE.md (or ../../LICENSE.md).\n"
const titles = ["基础卡片", "双栏布局", "社交账号卡片", "带图片的卡片", "简洁邮箱"]
const translations = [
  ["Login with your Apple or Google account", "使用 Apple 或 Google 账号登录"],
  ["Sign up with your Apple or Google account", "使用 Apple 或 Google 账号注册"],
  ["Enter your email below to login to your account", "输入邮箱和密码以登录你的账号"],
  ["Enter your information below to create your account", "填写以下信息以创建你的账号"],
  ["Enter your email below to create your account", "输入邮箱以创建你的账号"],
  ["Login to your Acme Inc account", "登录你的 HDesign 账号"],
  ["Welcome to Acme Inc.", "欢迎使用 HDesign"],
  ["Login to your account", "登录你的账号"],
  ["Create an account", "创建账号"],
  ["Create your account", "创建你的账号"],
  ["Welcome back", "欢迎回来"],
  ["Forgot your password?", "忘记密码？"],
  ["Don't have an account?", "还没有账号？"],
  ["Don&apos;t have an account?", "还没有账号？"],
  ["Already have an account?", "已有账号？"],
  ["Must be at least 8 characters long.", "密码至少需要 8 个字符。"],
  ["Please confirm your password.", "请再次输入你的密码。"],
  ["By clicking continue, you agree to our", "点击继续即表示你同意我们的"],
  ["Terms of Service", "服务条款"],
  ["Privacy Policy", "隐私政策"],
  ["Or continue with", "或使用以下方式继续"],
  ["Continue with Apple", "使用 Apple 继续"],
  ["Continue with Google", "使用 Google 继续"],
  ["Login with Apple", "使用 Apple 登录"],
  ["Login with Google", "使用 Google 登录"],
  ["Login with GitHub", "使用 GitHub 登录"],
  ["Login with Meta", "使用 Meta 登录"],
  ["Sign up with Apple", "使用 Apple 注册"],
  ["Sign up with Google", "使用 Google 注册"],
  ["Sign up with GitHub", "使用 GitHub 注册"],
  ["Sign up with Meta", "使用 Meta 注册"],
  ["Create Account", "创建账号"],
  ["Confirm Password", "确认密码"],
  ["Full Name", "姓名"],
  ["Acme Inc.", "HDesign"],
  ["placeholder=\"John Doe\"", "placeholder=\"请输入姓名\""],
  [">Email<", ">邮箱<"],
  [">Password<", ">密码<"],
  [">Login<", ">登录<"],
  [">Sign up<", ">注册<"],
  [">Sign in<", ">登录<"],
  [">Or<", ">或<"],
  ["alt=\"Image\"", "alt=\"装饰性占位图片\""],
  ["/placeholder.svg", "/hdesign-block-placeholder.svg"],
]

function write(relative, content) {
  const target = path.join(root, relative)
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(target, content)
}

function normalizeImports(source, relative) {
  return source.replace(/from "(@\/(?:registry\/new-york-v4\/)?(?:ui|blocks|lib)\/[^\"]+)"/g, (_, specifier) => {
    let target
    if (specifier.includes("/ui/")) target = `src/blocks/ui/${specifier.split("/ui/")[1]}`
    else if (specifier.includes("/blocks/")) target = `src/blocks/${specifier.split("/blocks/")[1]}`
    else target = `src/lib/${specifier.split("/lib/")[1]}`
    let normalized = path.relative(path.dirname(relative), target).replaceAll("\\", "/")
    if (!normalized.startsWith(".")) normalized = `./${normalized}`
    return `from "${normalized}"`
  })
}

function adapt(source, relative) {
  let result = normalizeImports(source, relative)
    .replace('import { GalleryVerticalEnd } from "lucide-react"', 'import { IconLayoutGrid as GalleryVerticalEnd } from "@tabler/icons-react"')
  const icons = new Set()
  result = result.replace(/<svg\b[\s\S]*?<\/svg>/g, (svg) => {
    const prefix = svg.match(/d="([^"]+)/)?.[1] ?? ""
    const icon = prefix.startsWith("M12.152") ? "IconBrandApple"
      : prefix.startsWith("M12.48") ? "IconBrandGoogle"
      : prefix.startsWith("M12 .297") ? "IconBrandGithub"
      : prefix.startsWith("M6.915") ? "IconBrandMeta" : undefined
    if (!icon) throw new Error(`Unknown brand icon in ${relative}`)
    icons.add(icon)
    return `<${icon} aria-hidden="true" />`
  })
  if (icons.size) result = `import { ${[...icons].join(", ")} } from "@tabler/icons-react"\n${result}`
  result = result.replace(/We&apos;ll use this to contact you\. We will not share your\s+email\s+with anyone else\./g, "我们会使用此邮箱与你联系，不会将其分享给其他人。")
    .replace(/and <a href="#">Privacy Policy<\/a>\./g, "与 <a href=\"#\">Privacy Policy</a>。")
    .replace(/>\s+Sign up\s+<\/a>/g, ">注册</a>")
  for (const [from, to] of translations) result = result.replaceAll(from, to)
  // Name attributes make the copied forms usable with FormData. Preserve
  // native required/email validation; signup password fields get the stated
  // eight-character constraint instead of a documentation-only hint.
  result = result.replace(/id="(name|email|password|confirm-password)"/g, 'id="$1" name="$1"')
    .replace(/type="password"/g, `type="password" autoComplete="${relative.includes("signup") ? "new-password" : "current-password"}"${relative.includes("signup") ? " minLength={8}" : ""}`)
    .replace(/type="email"/g, 'type="email" autoComplete="email"')
  if (relative.includes("/page.tsx")) {
    const form = relative.includes("signup") ? "SignupForm" : "LoginForm"
    result = result.replace(/export default function (\w+)\(\)/, 'export default function $1(props: React.ComponentProps<typeof ' + form + '>)')
      .replace(`<${form} />`, `<${form} {...props} />`)
  }
  return sourceHeader + result
}

const uiNames = ["button", "card", "input", "field", "label", "separator"]
for (const name of uiNames) {
  const relative = `src/blocks/ui/${name}.tsx`
  write(relative, normalizeImports(sourceHeader + fs.readFileSync(path.join(upstream, `ui/${name}.tsx`), "utf8"), relative))
}
write("src/blocks/LICENSE.md", fs.readFileSync(path.join(root, "vendor/shadcn-ui/LICENSE.md"), "utf8"))
write("public/hdesign-block-placeholder.svg", fs.readFileSync(path.join(root, "vendor/shadcn-ui/apps/v4/public/placeholder.svg"), "utf8"))

const registryPath = path.join(root, "registry/registry.json")
const registry = JSON.parse(fs.readFileSync(registryPath, "utf8"))
const catalog = []
const generatedNames = new Set(["block-primitives"])
const primitives = {
  name: "block-primitives", title: "Block Primitives 区块基础", type: "registry:ui",
  categories: ["internal"], dependencies: ["radix-ui", "tailwindcss", "@tailwindcss/postcss", "tw-animate-css"],
  files: [...uiNames.map(name => ({ path: `src/blocks/ui/${name}.tsx`, type: "registry:ui" })),
    { path: "src/blocks/LICENSE.md", type: "registry:file" }],
  meta: { source: "shadcn/ui adapted", requiresTailwind: true },
}
const items = [primitives]
for (const kind of ["login", "signup"]) {
  for (let index = 1; index <= 5; index++) {
    const name = `${kind}-${String(index).padStart(2, "0")}`
    const relativeFiles = ["page.tsx", `components/${kind}-form.tsx`]
    for (const file of relativeFiles) {
      const relative = `src/blocks/${name}/${file}`
      write(relative, adapt(fs.readFileSync(path.join(upstream, `blocks/${name}/${file}`), "utf8"), relative))
    }
    const title = `${kind === "login" ? "登录" : "注册"} · ${titles[index - 1]}`
    catalog.push({ name, title, category: kind, files: relativeFiles.map(file => `src/blocks/${name}/${file}`), featured: kind === "login" && [3, 4].includes(index) })
    generatedNames.add(name)
    items.push({ name, title, type: "registry:block", categories: ["blocks", kind], registryDependencies: ["block-primitives"],
      files: [...relativeFiles.map(file => ({ path: `src/blocks/${name}/${file}`, type: file === "page.tsx" ? "registry:page" : "registry:component" })),
        { path: "public/hdesign-block-placeholder.svg", type: "registry:file" }],
      meta: { source: "shadcn/ui adapted", upstreamBlock: name, requiresTailwind: true, snapshot: registry.upstream.snapshot },
    })
  }
}
registry.items = [...registry.items.filter(item => !generatedNames.has(item.name)), ...items]
write("registry/registry.json", JSON.stringify(registry, null, 2) + "\n")
write("src/blocks/catalog.json", JSON.stringify(catalog, null, 2) + "\n")
console.log(`Adapted ${catalog.length} authentication blocks and ${uiNames.length} primitives from the pinned upstream snapshot.`)
