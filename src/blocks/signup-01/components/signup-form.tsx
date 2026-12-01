// Adapted from shadcn/ui (MIT), snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
// Original composition and layout retained. See ../LICENSE.md (or ../../LICENSE.md).
import { Button } from "../../ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "../../ui/field"
import { Input } from "../../ui/input"

export function SignupForm({ ...props }: React.ComponentProps<typeof Card>) {
  return (
    <Card {...props}>
      <CardHeader>
        <CardTitle>创建账号</CardTitle>
        <CardDescription>
          填写以下信息以创建你的账号
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="name">姓名</FieldLabel>
              <Input id="name" name="name" type="text" placeholder="请输入姓名" required />
            </Field>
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
              <FieldLabel htmlFor="password">密码</FieldLabel>
              <Input id="password" name="password" type="password" autoComplete="new-password" minLength={8} required />
              <FieldDescription>
                密码至少需要 8 个字符。
              </FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="confirm-password">
                确认密码
              </FieldLabel>
              <Input id="confirm-password" name="confirm-password" type="password" autoComplete="new-password" minLength={8} required />
              <FieldDescription>请再次输入你的密码。</FieldDescription>
            </Field>
            <FieldGroup>
              <Field>
                <Button type="submit">创建账号</Button>
                <Button variant="outline" type="button">
                  使用 Google 注册
                </Button>
                <FieldDescription className="px-6 text-center">
                  已有账号？ <a href="#">登录</a>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  )
}
