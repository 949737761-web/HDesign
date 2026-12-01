// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "../ui/alert"
import { Button } from "../ui/button"

export default function AlertActionExample() {
  return (
    <Alert className="max-w-md">
      <AlertTitle>Dark mode is now available</AlertTitle>
      <AlertDescription>
        Enable it under your profile settings to get started.
      </AlertDescription>
      <AlertAction>
        <Button size="xs" variant="default">
          启用
        </Button>
      </AlertAction>
    </Alert>
  )
}
