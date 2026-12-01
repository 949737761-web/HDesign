// Adapted from shadcn/ui (MIT), snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
// Original composition and layout retained. See ../LICENSE.md (or ../../LICENSE.md).
import { IconBrandApple, IconBrandGoogle, IconBrandMeta } from "@tabler/icons-react"
import { cn } from "../../../lib/utils"
import { Button } from "../../ui/button"
import { Card, CardContent } from "../../ui/card"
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
}: React.ComponentProps<"div">) {
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden p-0">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form className="p-6 md:p-8">
            <FieldGroup>
              <div className="flex flex-col items-center gap-2 text-center">
                <h1 className="text-2xl font-bold">创建你的账号</h1>
                <p className="text-sm text-balance text-muted-foreground">
                  输入邮箱以创建你的账号
                </p>
              </div>
              <Field>
                <FieldLabel htmlFor="email">邮箱</FieldLabel>
                <Input
                  id="email" name="email"
                  type="email" autoComplete="email"
                  placeholder="m@example.com"
                  required
                />
                <FieldDescription>
                  我们会使用此邮箱与你联系，不会将其分享给其他人。
                </FieldDescription>
              </Field>
              <Field>
                <Field className="grid grid-cols-2 gap-4">
                  <Field>
                    <FieldLabel htmlFor="password">密码</FieldLabel>
                    <Input id="password" name="password" type="password" autoComplete="new-password" minLength={8} required />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="confirm-password">
                      确认密码
                    </FieldLabel>
                    <Input id="confirm-password" name="confirm-password" type="password" autoComplete="new-password" minLength={8} required />
                  </Field>
                </Field>
                <FieldDescription>
                  密码至少需要 8 个字符。
                </FieldDescription>
              </Field>
              <Field>
                <Button type="submit">创建账号</Button>
              </Field>
              <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">
                或使用以下方式继续
              </FieldSeparator>
              <Field className="grid grid-cols-3 gap-4">
                <Button variant="outline" type="button">
                  <IconBrandApple aria-hidden="true" />
                  <span className="sr-only">使用 Apple 注册</span>
                </Button>
                <Button variant="outline" type="button">
                  <IconBrandGoogle aria-hidden="true" />
                  <span className="sr-only">使用 Google 注册</span>
                </Button>
                <Button variant="outline" type="button">
                  <IconBrandMeta aria-hidden="true" />
                  <span className="sr-only">使用 Meta 注册</span>
                </Button>
              </Field>
              <FieldDescription className="text-center">
                已有账号？ <a href="#">登录</a>
              </FieldDescription>
            </FieldGroup>
          </form>
          <div className="relative hidden bg-muted md:block">
            <img
              src="/hdesign-block-placeholder.svg"
              alt="装饰性占位图片"
              className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
            />
          </div>
        </CardContent>
      </Card>
      <FieldDescription className="px-6 text-center">
        点击继续即表示你同意我们的 <a href="#">服务条款</a>{" "}
        与 <a href="#">隐私政策</a>。
      </FieldDescription>
    </div>
  )
}
