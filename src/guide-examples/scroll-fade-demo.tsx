// Adapted from the shadcn/ui MIT snapshot in vendor/shadcn-ui.
export function ScrollFadeDemo() {
  return (
    <div className="mx-auto w-full max-w-xs overflow-hidden rounded-2xl border">
      <div className="h-72 scroll-fade scrollbar-none overflow-y-auto" tabIndex={0} role="region" aria-label="滚动渐隐示例">
        <div className="flex flex-col gap-1.5 p-1.5">
          {Array.from({ length: 12 }, (_, index) => (
            <div
              key={index}
              className="rounded-lg bg-muted px-3 py-2.5 text-sm"
            >
              条目 {index + 1}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
