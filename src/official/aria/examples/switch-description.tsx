// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
} from "../ui/field"
import { Switch } from "../ui/switch"

export function SwitchDescription() {
  return (
    <Field orientation="horizontal" className="max-w-sm">
      <FieldContent>
        <FieldLabel htmlFor="switch-focus-mode">
          跨设备共享
        </FieldLabel>
        <FieldDescription>
          在设备间共享专注状态，离开应用时关闭。
        </FieldDescription>
      </FieldContent>
      <Switch id="switch-focus-mode" />
    </Field>
  )
}
