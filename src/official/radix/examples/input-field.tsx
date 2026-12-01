// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "../ui/field"
import { Input } from "../ui/input"

export function InputField() {
  return (
    <Field>
      <FieldLabel htmlFor="input-field-username">用户名</FieldLabel>
      <Input
        id="input-field-username"
        type="text"
        placeholder="输入用户名"
      />
      <FieldDescription>
        Choose a unique username for your account.
      </FieldDescription>
    </Field>
  )
}
