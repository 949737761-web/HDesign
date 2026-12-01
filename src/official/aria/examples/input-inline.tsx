// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
import { Button } from "../ui/button"
import { Field } from "../ui/field"
import { Input } from "../ui/input"

export function InputInline() {
  return (
    <Field orientation="horizontal">
      <Input type="search" placeholder="搜索…" />
      <Button>搜索</Button>
    </Field>
  )
}
