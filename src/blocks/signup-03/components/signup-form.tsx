// Adapted from shadcn/ui (MIT), snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
// Original composition and layout retained. See ../LICENSE.md (or ../../LICENSE.md).
import { cn } from "../../../lib/utils"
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

export function SignupForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">创建你的账号</CardTitle>
          <CardDescription>
            输入邮箱以创建你的账号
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
                <FieldDescription className="text-center">
                  已有账号？ <a href="#">登录</a>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
      <FieldDescription className="px-6 text-center">
        点击继续即表示你同意我们的 <a href="#">服务条款</a>{" "}
        与 <a href="#">隐私政策</a>。
      </FieldDescription>
    </div>
  )
}
