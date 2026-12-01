// shadcn/ui MIT; pinned snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d. Adapted imports, Chinese copy, Tabler-only icons.
"use client"

import { Button } from "../../../ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../../ui/card"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "../../../ui/empty"
import { IconPlaceholder } from "../../../../icon-placeholder"

export function FileUpload() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>文件上传</CardTitle>
        <CardDescription>拖放文件或浏览</CardDescription>
      </CardHeader>
      <CardContent>
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <IconPlaceholder
                lucide="UploadCloudIcon"
                tabler="IconCloudUpload"
                hugeicons="CloudUploadIcon"
                phosphor="CloudArrowUpIcon"
                remixicon="RiUploadCloudLine"
              />
            </EmptyMedia>
            <EmptyTitle>上传文件</EmptyTitle>
            <EmptyDescription>PNG、JPG、PDF，最大 10MB</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button>浏览文件</Button>
          </EmptyContent>
        </Empty>
      </CardContent>
    </Card>
  )
}
