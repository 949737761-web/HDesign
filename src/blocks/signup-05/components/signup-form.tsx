// Adapted from shadcn/ui (MIT), snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
// Original composition and layout retained. See ../LICENSE.md (or ../../LICENSE.md).
import { IconBrandApple, IconBrandGoogle } from "@tabler/icons-react"
import { IconLayoutGrid as GalleryVerticalEnd } from "@tabler/icons-react"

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
}: React.ComponentProps<"div">) {
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <form>
        <FieldGroup>
          <div className="flex flex-col items-center gap-2 text-center">
            <a
              href="#"
              className="flex flex-col items-center gap-2 font-medium"
            >
              <div className="flex size-8 items-center justify-center rounded-md">
                <GalleryVerticalEnd className="size-6" />
              </div>
              <span className="sr-only">HDesign</span>
            </a>
            <h1 className="text-xl font-bold">欢迎使用 HDesign</h1>
            <FieldDescription>
              已有账号？ <a href="#">登录</a>
            </FieldDescription>
          </div>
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
            <Button type="submit">创建账号</Button>
          </Field>
          <FieldSeparator>或</FieldSeparator>
          <Field className="grid gap-4 sm:grid-cols-2">
            <Button variant="outline" type="button">
              <IconBrandApple aria-hidden="true" />
              使用 Apple 继续
            </Button>
            <Button variant="outline" type="button">
              <IconBrandGoogle aria-hidden="true" />
              使用 Google 继续
            </Button>
          </Field>
        </FieldGroup>
      </form>
      <FieldDescription className="px-6 text-center">
        点击继续即表示你同意我们的 <a href="#">服务条款</a>{" "}
        与 <a href="#">隐私政策</a>。
      </FieldDescription>
    </div>
  )
}
