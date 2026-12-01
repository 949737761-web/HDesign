// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
import Link from "../../shared/link"

import { Button } from "../ui/button"

export default function ButtonAsChild() {
  return (
    <Button asChild>
      <Link href="/login">登录</Link>
    </Button>
  )
}
