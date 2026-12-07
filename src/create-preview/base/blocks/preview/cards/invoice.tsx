// shadcn/ui MIT; pinned snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d. Adapted imports, Chinese copy, Tabler-only icons.
"use client"

import { demoInvoice, invoiceSubtotal as subtotal, invoiceTotal as totalDue, invoiceCurrency as formatCurrency, downloadInvoicePdf } from "../../../../account-invoice-state"
import * as React from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "../../../../demo-dialog-base"


import { Badge } from "../../../ui/badge"
import { Button } from "../../../ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../../ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../ui/table"

const INVOICE_ITEMS = demoInvoice.items

export function Invoice() {
  const [open, setOpen] = React.useState(false)
  const [paid, setPaid] = React.useState(false)
  const [exporting, setExporting] = React.useState(false)
  const [notice, setNotice] = React.useState("")
  const [error, setError] = React.useState("")
  const payRef = React.useRef<HTMLButtonElement>(null)
  const close = () => { setOpen(false); window.setTimeout(() => payRef.current?.focus(), 0) }
  const exportPdf = async () => {
    if (exporting) return
    setExporting(true); setError(""); setNotice("")
    try { await downloadInvoicePdf(paid); setNotice("已生成 PDF 并发起浏览器下载；此文件为前端演示明细，不是正式财税票据。") }
    catch { setError("PDF 生成失败，请重试。") }
    finally { setExporting(false) }
  }
  return (
    <Card>
      <CardHeader>
        <CardTitle>发票 #INV-2847</CardTitle>
        <CardDescription>到期日期：2026 年 3 月 30 日（示例）</CardDescription>
        <CardAction>
          <Badge variant="secondary">{paid ? "已支付（演示）" : "待处理"}</Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>列表项</TableHead>
              <TableHead className="text-right">数量</TableHead>
              <TableHead className="text-right">价格</TableHead>
              <TableHead className="text-right">金额</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {INVOICE_ITEMS.map((row) => (
              <TableRow key={row.item}>
                <TableCell>{row.item}</TableCell>
                <TableCell className="text-right tabular-nums">
                  {row.qty}
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {formatCurrency(row.unitPrice)}
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {formatCurrency(row.qty * row.unitPrice)}
                </TableCell>
              </TableRow>
            ))}
            <TableRow>
              <TableCell colSpan={3} className="text-right">
                小计
              </TableCell>
              <TableCell className="text-right tabular-nums">
                {formatCurrency(subtotal)}
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell colSpan={3} className="text-right">
                税额
              </TableCell>
              <TableCell className="text-right tabular-nums">$0.00</TableCell>
            </TableRow>
            <TableRow>
              <TableCell colSpan={3} className="text-right">
                {paid ? "已付总额（演示）" : "待付总额"}
              </TableCell>
              <TableCell className="text-right tabular-nums">
                {formatCurrency(totalDue)}
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
        {error && <p role="alert" className="mt-3 text-sm text-destructive">{error}</p>}
        {notice && <p role="status" className="mt-3 text-sm text-muted-foreground break-words">{notice}</p>}
        {paid && <p className="mt-2 text-sm">本地演示回执：DEMO-INV-2847 · {formatCurrency(totalDue)} · 未扣款</p>}
      </CardContent>
      <CardFooter>
        <Button type="button" variant="outline" size="sm" disabled={exporting} onClick={() => { void exportPdf() }}>
          {exporting ? "正在生成…" : "下载 PDF"}
        </Button>
        <Button ref={payRef} type="button" size="sm" className="ml-auto" onClick={() => { setError(""); setOpen(true) }}>
          {paid ? "查看回执" : "立即支付"}
        </Button>
      </CardFooter>
      <Dialog open={open} onOpenChange={(next) => { if (!next) close() }}>
        <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto">
          <DialogHeader><DialogTitle>{paid ? "本地演示回执" : "确认支付演示"}</DialogTitle><DialogDescription>这是本地状态演示，不会扣款或创建真实交易。刷新页面后清除。</DialogDescription></DialogHeader>
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm"><dt>发票编号</dt><dd className="text-right">{demoInvoice.id}</dd><dt>总额</dt><dd className="text-right tabular-nums">{formatCurrency(totalDue)}</dd>{paid && <><dt>回执</dt><dd className="text-right break-all">DEMO-INV-2847</dd></>}</dl>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={close}>{paid ? "关闭回执" : "取消"}</Button>
            {!paid && <Button type="button" onClick={() => { setPaid(true); setNotice("本地支付演示已完成；未扣款，未连接支付服务。"); close() }}>确认本地支付</Button>}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  )
}
