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

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle>登录你的账号</CardTitle>
          <CardDescription>
            输入邮箱和密码以登录你的账号
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <FieldGroup>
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
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">密码</FieldLabel>
                  <a
                    href="#"
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                  >
                    忘记密码？
                  </a>
                </div>
                <Input id="password" name="password" type="password" autoComplete="current-password" required />
              </Field>
              <Field>
                <Button type="submit">登录</Button>
                <Button variant="outline" type="button">
                  使用 Google 登录
                </Button>
                <FieldDescription className="text-center">
                  还没有账号？ <a href="#">注册</a>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
