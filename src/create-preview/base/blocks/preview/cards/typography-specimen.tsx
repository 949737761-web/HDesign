// shadcn/ui MIT; pinned snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d. Adapted imports, Chinese copy, Tabler-only icons.
"use client"

import * as React from "react"

import { Button } from "../../../ui/button"
import { Card, CardContent, CardFooter } from "../../../ui/card"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../../ui/dialog"
import { Field, FieldGroup, FieldLabel } from "../../../ui/field"
import { Input } from "../../../ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../ui/select"
import { Textarea } from "../../../ui/textarea"
import { FONTS } from "../../../../config"
import { useDesignSystemSearchParams } from "../../../../config"

export function TypographySpecimen() {
  const [params] = useDesignSystemSearchParams()

  const currentFont = React.useMemo(
    () => FONTS.find((font) => font.value === params.font),
    [params.font]
  )

  const currentFontHeading = React.useMemo(
    () => FONTS.find((font) => font.value === params.fontHeading),
    [params.fontHeading]
  )
  const headingLabel =
    currentFontHeading?.name && currentFontHeading.name !== currentFont?.name
      ? currentFontHeading.name
      : "继承"
  const bodyLabel = currentFont?.name ?? "默认"

  return (
    <Card>
      <CardContent className="flex flex-col gap-2">
        <div className="text-xs font-medium text-muted-foreground uppercase">
          {headingLabel} - {bodyLabel}
        </div>
        <p className="cn-font-heading text-2xl font-medium style-sera:text-lg style-sera:font-semibold style-sera:tracking-wider style-sera:uppercase">
          以节奏和层级组织设计。
        </p>
        <p className="text-sm leading-relaxed text-muted-foreground">
          清晰的正文样式让长篇内容易于阅读，并平衡标题的视觉重量。
        </p>
        <p className="text-sm leading-relaxed text-muted-foreground">
          合理的间距与节奏便于快速浏览，避免内容过于密集。
        </p>
      </CardContent>
      <CardFooter>
        <Dialog>
          <DialogTrigger
            render={<Button variant="outline" className="w-full" />}
          >
            分享反馈
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>分享反馈</DialogTitle>
              <DialogDescription>
                告诉我们如何改善你的使用体验。
              </DialogDescription>
            </DialogHeader>
            <FieldGroup>
              <div className="grid grid-cols-2 gap-3">
                <Field>
                  <FieldLabel htmlFor="feedback-name">姓名</FieldLabel>
                  <Input id="feedback-name" placeholder="你的姓名" />
                </Field>
                <Field>
                  <FieldLabel htmlFor="feedback-email">邮箱</FieldLabel>
                  <Input
                    id="feedback-email"
                    type="email"
                    placeholder="you@example.com"
                  />
                </Field>
              </div>
              <Field>
                <FieldLabel htmlFor="feedback-category">类别</FieldLabel>
                <Select
                  items={[
                    { label: "General", value: "general" },
                    { label: "问题报告", value: "bug" },
                    { label: "功能建议", value: "feature" },
                    { label: "改进建议", value: "improvement" },
                  ]}
                  defaultValue="general"
                >
                  <SelectTrigger id="feedback-category" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="general">General</SelectItem>
                      <SelectItem value="bug">问题报告</SelectItem>
                      <SelectItem value="feature">功能建议</SelectItem>
                      <SelectItem value="improvement">改进建议</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>
              <Field>
                <FieldLabel htmlFor="feedback-message">内容</FieldLabel>
                <Textarea
                  id="feedback-message"
                  placeholder="Tell us what's on your mind..."
                  className="min-h-24 resize-none"
                />
              </Field>
            </FieldGroup>
            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>
                取消
              </DialogClose>
              <Button>提交</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardFooter>
    </Card>
  )
}
