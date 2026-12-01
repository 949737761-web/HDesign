// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
import { Field, FieldLabel } from "../ui/field"
import { Switch } from "../ui/switch"

export function SwitchDisabled() {
  return (
    <Field orientation="horizontal" data-disabled className="w-fit">
      <Switch id="switch-disabled-unchecked" isDisabled />
      <FieldLabel htmlFor="switch-disabled-unchecked">禁用</FieldLabel>
    </Field>
  )
}
