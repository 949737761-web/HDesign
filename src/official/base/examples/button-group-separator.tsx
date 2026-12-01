// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
import { Button } from "../ui/button"
import {
  ButtonGroup,
  ButtonGroupSeparator,
} from "../ui/button-group"

export default function ButtonGroupSeparatorDemo() {
  return (
    <ButtonGroup>
      <Button variant="secondary" size="sm">
        复制
      </Button>
      <ButtonGroupSeparator />
      <Button variant="secondary" size="sm">
        粘贴
      </Button>
    </ButtonGroup>
  )
}
