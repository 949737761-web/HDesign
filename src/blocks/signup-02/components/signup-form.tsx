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

export function SignupForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  return (
    <form className={cn("flex flex-col gap-6", className)} {...props}>
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">创建你的账号</h1>
          <p className="text-sm text-balance text-muted-foreground">
            Fill in the form below to create your account
          </p>
        </div>
        <Field>
          <FieldLabel htmlFor="name">姓名</FieldLabel>
          <Input id="name" name="name" type="text" placeholder="请输入姓名" required />
        </Field>
        <Field>
          <FieldLabel htmlFor="email">邮箱</FieldLabel>
          <Input id="email" name="email" type="email" autoComplete="email" placeholder="m@example.com" required />
          <FieldDescription>
            我们会使用此邮箱与你联系，不会将其分享给其他人。
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="password">密码</FieldLabel>
          <Input id="password" name="password" type="password" autoComplete="new-password" minLength={8} required />
          <FieldDescription>
            密码至少需要 8 个字符。
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="confirm-password">确认密码</FieldLabel>
          <Input id="confirm-password" name="confirm-password" type="password" autoComplete="new-password" minLength={8} required />
          <FieldDescription>请再次输入你的密码。</FieldDescription>
        </Field>
        <Field>
          <Button type="submit">创建账号</Button>
        </Field>
        <FieldSeparator>或使用以下方式继续</FieldSeparator>
        <Field>
          <Button variant="outline" type="button">
            <IconBrandGithub aria-hidden="true" />
            使用 GitHub 注册
          </Button>
          <FieldDescription className="px-6 text-center">
            已有账号？ <a href="#">登录</a>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  )
}
