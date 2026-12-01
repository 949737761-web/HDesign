// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
import { Button } from "../ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog"

export function DialogStickyFooter() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">固定操作区</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>固定操作区</DialogTitle>
          <DialogDescription>
            滚动内容时，底部操作区始终保持可见。
          </DialogDescription>
        </DialogHeader>
        <div className="-mx-4 no-scrollbar max-h-[50vh] overflow-y-auto px-4">
          {Array.from({ length: 10 }).map((_, index) => (
            <p key={index} className="mb-4 leading-normal">
              这是一段用于检查滚动、换行和排版层级的示例内容。内容较长时，仅中间区域滚动，标题与操作区保持可见。你可以使用键盘浏览、编辑字段，或按 Escape 关闭弹窗并返回触发按钮。这是一段用于检查滚动、换行和排版层级的示例内容。内容较长时，仅中间区域滚动，标题与操作区保持可见。你可以使用键盘浏览、编辑字段，或按 Escape 关闭弹窗并返回触发按钮。这是一段用于检查滚动、换行和排版层级的示例内容。内容较长时，仅中间区域滚动，标题与操作区保持可见。你可以使用键盘浏览、编辑字段，或按 Escape 关闭弹窗并返回触发按钮。
            </p>
          ))}
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">关闭</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
