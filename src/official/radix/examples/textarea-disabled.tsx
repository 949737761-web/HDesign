// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
import { Field, FieldLabel } from "../ui/field"
import { Textarea } from "../ui/textarea"

export function TextareaDisabled() {
  return (
    <Field data-disabled>
      <FieldLabel htmlFor="textarea-disabled">消息组合</FieldLabel>
      <Textarea
        id="textarea-disabled"
        placeholder="在此输入内容。"
        disabled
      />
    </Field>
  )
}
