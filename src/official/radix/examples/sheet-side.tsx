// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
import { Button } from "../ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet"

const SHEET_SIDES = ["top", "right", "bottom", "left"] as const

export default function SheetSide() {
  return (
    <div className="flex flex-wrap gap-2">
      {SHEET_SIDES.map((side) => (
        <Sheet key={side}>
          <SheetTrigger asChild>
            <Button variant="outline" className="capitalize">
              {side}
            </Button>
          </SheetTrigger>
          <SheetContent
            side={side}
            className="data-[side=bottom]:max-h-[50vh] data-[side=top]:max-h-[50vh]"
          >
            <SheetHeader>
              <SheetTitle>编辑资料</SheetTitle>
              <SheetDescription>
                在这里编辑个人资料，完成后点击保存。
              </SheetDescription>
            </SheetHeader>
            <div className="no-scrollbar overflow-y-auto px-4">
              {Array.from({ length: 10 }).map((_, index) => (
                <p key={index} className="mb-2 leading-relaxed">
                  这是一段用于检查滚动、换行和排版层级的示例内容。内容较长时，仅中间区域滚动，标题与操作区保持可见。你可以使用键盘浏览、编辑字段，或按 Escape 关闭弹窗并返回触发按钮。这是一段用于检查滚动、换行和排版层级的示例内容。内容较长时，仅中间区域滚动，标题与操作区保持可见。你可以使用键盘浏览、编辑字段，或按 Escape 关闭弹窗并返回触发按钮。这是一段用于检查滚动、换行和排版层级的示例内容。内容较长时，仅中间区域滚动，标题与操作区保持可见。你可以使用键盘浏览、编辑字段，或按 Escape 关闭弹窗并返回触发按钮。
                </p>
              ))}
            </div>
            <SheetFooter>
              <Button type="submit">保存更改</Button>
              <SheetClose asChild>
                <Button variant="outline">取消</Button>
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      ))}
    </div>
  )
}
