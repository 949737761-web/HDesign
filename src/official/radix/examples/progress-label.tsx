// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
import { Field, FieldLabel } from "../ui/field"
import { Progress } from "../ui/progress"

export function ProgressWithLabel() {
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel htmlFor="progress-upload">
        <span>Upload progress</span>
        <span className="ml-auto">66%</span>
      </FieldLabel>
      <Progress value={66} id="progress-upload" />
    </Field>
  )
}
