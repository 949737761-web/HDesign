// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
import { Button } from "../ui/button"
import {
  Popover,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "../ui/popover"

export function PopoverBasic() {
  return (
    <PopoverTrigger>
      <Button variant="outline">打开气泡卡片</Button>
      <Popover placement="bottom start">
        <PopoverHeader>
          <PopoverTitle>尺寸设置</PopoverTitle>
          <PopoverDescription>
            设置图层尺寸。
          </PopoverDescription>
        </PopoverHeader>
      </Popover>
    </PopoverTrigger>
  )
}
