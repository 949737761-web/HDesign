// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
import { Button } from "../ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "../ui/drawer"

export function DrawerScrollableContent() {
  return (
    <Drawer direction="right">
      <DrawerTrigger asChild>
        <Button variant="outline">滚动内容</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>活动目标</DrawerTitle>
          <DrawerDescription>设置每日活动目标。</DrawerDescription>
        </DrawerHeader>
        <div className="no-scrollbar overflow-y-auto px-4">
          {Array.from({ length: 10 }).map((_, index) => (
            <p
              key={index}
              className="mb-4 leading-normal style-lyra:mb-2 style-lyra:leading-relaxed"
            >
              这是一段用于检查滚动、换行和排版层级的示例内容。内容较长时，仅中间区域滚动，标题与操作区保持可见。你可以使用键盘浏览、编辑字段，或按 Escape 关闭弹窗并返回触发按钮。这是一段用于检查滚动、换行和排版层级的示例内容。内容较长时，仅中间区域滚动，标题与操作区保持可见。你可以使用键盘浏览、编辑字段，或按 Escape 关闭弹窗并返回触发按钮。这是一段用于检查滚动、换行和排版层级的示例内容。内容较长时，仅中间区域滚动，标题与操作区保持可见。你可以使用键盘浏览、编辑字段，或按 Escape 关闭弹窗并返回触发按钮。
            </p>
          ))}
        </div>
        <DrawerFooter>
          <Button>提交</Button>
          <DrawerClose asChild>
            <Button variant="outline">取消</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
