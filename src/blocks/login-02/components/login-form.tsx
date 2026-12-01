// Adapted from shadcn/ui (MIT), snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
// Original composition and layout retained. See ../LICENSE.md (or ../../LICENSE.md).
import { IconBrandGithub } from "@tabler/icons-react"
import { cn } from "../../../lib/utils"
import { Button } from "../../ui/button"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "../../ui/field"
import { Input } from "../../ui/input"

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  return (
    <form className={cn("flex flex-col gap-6", className)} {...props}>
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">登录你的账号</h1>
          <p className="text-sm text-balance text-muted-foreground">
            输入邮箱和密码以登录你的账号
          </p>
        </div>
        <Field>
          <FieldLabel htmlFor="email">邮箱</FieldLabel>
          <Input id="email" name="email" type="email" autoComplete="email" placeholder="m@example.com" required />
        </Field>
        <Field>
          <div className="flex items-center">
            <FieldLabel htmlFor="password">密码</FieldLabel>
            <a
              href="#"
              className="ml-auto text-sm underline-offset-4 hover:underline"
            >
              忘记密码？
            </a>
          </div>
          <Input id="password" name="password" type="password" autoComplete="current-password" required />
        </Field>
        <Field>
          <Button type="submit">登录</Button>
        </Field>
        <FieldSeparator>或使用以下方式继续</FieldSeparator>
        <Field>
          <Button variant="outline" type="button">
            <IconBrandGithub aria-hidden="true" />
            使用 GitHub 登录
          </Button>
          <FieldDescription className="text-center">
            还没有账号？{" "}
            <a href="#" className="underline underline-offset-4">注册</a>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  )
}
