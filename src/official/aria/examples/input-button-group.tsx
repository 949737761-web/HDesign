// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
import { Button } from "../ui/button"
import { ButtonGroup } from "../ui/button-group"
import { Field, FieldLabel } from "../ui/field"
import { Input } from "../ui/input"

export function InputButtonGroup() {
  return (
    <Field>
      <FieldLabel htmlFor="input-button-group">搜索</FieldLabel>
      <ButtonGroup>
        <Input id="input-button-group" placeholder="输入关键词搜索…" />
        <Button variant="outline">搜索</Button>
      </ButtonGroup>
    </Field>
  )
}
