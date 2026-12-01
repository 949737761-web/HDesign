// shadcn/ui MIT; pinned snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d. Adapted imports, Chinese copy, Tabler-only icons.
"use client"

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "../../../ui/alert"
import { Button } from "../../../ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../../ui/card"
import { Field, FieldGroup, FieldLabel } from "../../../ui/field"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "../../../ui/toggle-group"
import { IconPlaceholder } from "../../../icon-placeholder"

export function BookAppointment() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>预约</CardTitle>
        <CardDescription>示例医生 · 心内科</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <FieldGroup>
          <Field>
            <FieldLabel>Available on March 18, 2026</FieldLabel>
            <ToggleGroup type="multiple" spacing={2} defaultValue={["slot-0"]}>
              {["9:00 AM", "10:30 AM", "11:00 AM", "1:30 PM"].map(
                (time, index) => (
                  <ToggleGroupItem key={time} value={`slot-${index}`}>
                    {time}
                  </ToggleGroupItem>
                )
              )}
            </ToggleGroup>
          </Field>
        </FieldGroup>
        <Alert>
          <AlertTitle>首次预约？</AlertTitle>
          <AlertDescription>请提前 15 分钟到达。</AlertDescription>
        </Alert>
      </CardContent>
      <CardFooter>
        <Button className="w-full">预约</Button>
      </CardFooter>
    </Card>
  )
}
