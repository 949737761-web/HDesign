// shadcn/ui MIT; pinned snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d. Adapted imports, Chinese copy, Tabler-only icons.
"use client"

import { previewNotice } from "../../../../notice"


import QRCode from "../../../../demo-qr"

import { Button } from "../../../ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../../ui/card"

export function QrConnect() {
  return (
    <Card>
      <CardContent className="flex justify-center pt-6">
        <div className="rounded-xl border bg-white p-4">
          <QRCode
            value="https://ledger.app/connect/jd-4829"
            size={160}
            level="M"
          />
        </div>
      </CardContent>
      <CardHeader className="text-center">
        <CardTitle>扫描以连接移动设备</CardTitle>
        <CardDescription>
          二维码图案预览，不连接真实设备服务。
        </CardDescription>
      </CardHeader>
      <CardFooter>
        <Button variant="secondary" className="w-full" onClick={() => previewNotice("二维码样式预览", "当前为装饰图案，不配对真实设备，也不发送账户信息。")}>
          知道了
        </Button>
      </CardFooter>
    </Card>
  )
}
