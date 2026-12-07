// shadcn/ui MIT; pinned snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d. Adapted imports, Chinese copy, Tabler-only icons.
"use client"

import { previewNotice } from "../../../notice"


import * as React from "react"

import { Button } from "../../../ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../../ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../../ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "../../../ui/table"
import { IconPlaceholder } from "../../../icon-placeholder"

export function RecentTransactions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>最近交易</CardTitle>
        <CardDescription>你的最新账户活动。</CardDescription>
        <CardAction>
          <Button variant="outline" size="sm" onClick={() => previewNotice("全部交易", "当前预览展示 5 条样例交易，无更多服务端记录。")}>
            查看全部
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <Table>
          <TableBody>
            <TableRow>
              <TableCell className="w-10">
                <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                  <IconPlaceholder
                    className="size-4 shrink-0"
                    lucide="CoffeeIcon"
                    tabler="IconCoffee"
                    hugeicons="CoffeeIcon"
                    phosphor="CoffeeIcon"
                    remixicon="RiCupLine"
                  />
                </div>
              </TableCell>
              <TableCell>
                <div className="flex flex-col">
                  <span className="font-medium">Blue Bottle Coffee</span>
                  <span className="text-sm text-muted-foreground">
                    餐饮
                  </span>
                </div>
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">
                今天 10:24
              </TableCell>
              <TableCell className="text-right">
                <span className="text-sm font-semibold tabular-nums">
                  -$6.50
                </span>
              </TableCell>
              <TableCell className="w-8">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon-sm">
                      <IconPlaceholder
                        lucide="MoreHorizontalIcon"
                        tabler="IconDotsVertical"
                        hugeicons="MoreVerticalCircle01Icon"
                        phosphor="DotsThreeIcon"
                        remixicon="RiMore2Line"
                      />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onSelect={() => previewNotice("交易详情", "当前行是样例交易，可查看商户、类别、日期和金额；不会读取银行数据。")}>查看详情</DropdownMenuItem>
                    <DropdownMenuItem>添加备注</DropdownMenuItem>
                    <DropdownMenuItem>分类</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>申请异议</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="w-10">
                <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                  <IconPlaceholder
                    className="size-4 shrink-0"
                    lucide="ShoppingCartIcon"
                    tabler="IconShoppingCart"
                    hugeicons="ShoppingCart01Icon"
                    phosphor="ShoppingCartIcon"
                    remixicon="RiShoppingCartLine"
                  />
                </div>
              </TableCell>
              <TableCell>
                <div className="flex flex-col">
                  <span className="font-medium">Whole Foods Market</span>
                  <span className="text-sm text-muted-foreground">
                    杂货
                  </span>
                </div>
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">
                昨天
              </TableCell>
              <TableCell className="text-right">
                <span className="text-sm font-semibold tabular-nums">
                  -$142.30
                </span>
              </TableCell>
              <TableCell className="w-8">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon-sm">
                      <IconPlaceholder
                        lucide="MoreHorizontalIcon"
                        tabler="IconDotsVertical"
                        hugeicons="MoreVerticalCircle01Icon"
                        phosphor="DotsThreeIcon"
                        remixicon="RiMore2Line"
                      />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onSelect={() => previewNotice("交易详情", "当前行是样例交易，可查看商户、类别、日期和金额；不会读取银行数据。")}>查看详情</DropdownMenuItem>
                    <DropdownMenuItem>添加备注</DropdownMenuItem>
                    <DropdownMenuItem>分类</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>申请异议</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="w-10">
                <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                  <IconPlaceholder
                    className="size-4 shrink-0"
                    lucide="WalletIcon"
                    tabler="IconWallet"
                    hugeicons="Wallet01Icon"
                    phosphor="WalletIcon"
                    remixicon="RiWalletLine"
                  />
                </div>
              </TableCell>
              <TableCell>
                <div className="flex flex-col">
                  <span className="font-medium">Stripe Payout</span>
                  <span className="text-sm text-muted-foreground">收入</span>
                </div>
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">
                10 月 12 日
              </TableCell>
              <TableCell className="text-right">
                <span className="text-sm font-semibold text-emerald-500 tabular-nums">
                  +$4,200.00
                </span>
              </TableCell>
              <TableCell className="w-8">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon-sm">
                      <IconPlaceholder
                        lucide="MoreHorizontalIcon"
                        tabler="IconDotsVertical"
                        hugeicons="MoreVerticalCircle01Icon"
                        phosphor="DotsThreeIcon"
                        remixicon="RiMore2Line"
                      />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onSelect={() => previewNotice("交易详情", "当前行是样例交易，可查看商户、类别、日期和金额；不会读取银行数据。")}>查看详情</DropdownMenuItem>
                    <DropdownMenuItem>添加备注</DropdownMenuItem>
                    <DropdownMenuItem>分类</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>申请异议</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="w-10">
                <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                  <IconPlaceholder
                    className="size-4 shrink-0"
                    lucide="CarIcon"
                    tabler="IconCar"
                    hugeicons="Car01Icon"
                    phosphor="CarIcon"
                    remixicon="RiCarLine"
                  />
                </div>
              </TableCell>
              <TableCell>
                <div className="flex flex-col">
                  <span className="font-medium">Uber Technologies</span>
                  <span className="text-sm text-muted-foreground">
                    交通
                  </span>
                </div>
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">
                10 月 11 日
              </TableCell>
              <TableCell className="text-right">
                <span className="text-sm font-semibold tabular-nums">
                  -$24.10
                </span>
              </TableCell>
              <TableCell className="w-8">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon-sm">
                      <IconPlaceholder
                        lucide="MoreHorizontalIcon"
                        tabler="IconDotsVertical"
                        hugeicons="MoreVerticalCircle01Icon"
                        phosphor="DotsThreeIcon"
                        remixicon="RiMore2Line"
                      />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onSelect={() => previewNotice("交易详情", "当前行是样例交易，可查看商户、类别、日期和金额；不会读取银行数据。")}>查看详情</DropdownMenuItem>
                    <DropdownMenuItem>添加备注</DropdownMenuItem>
                    <DropdownMenuItem>分类</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>申请异议</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="w-10">
                <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                  <IconPlaceholder
                    className="size-4 shrink-0"
                    lucide="TvIcon"
                    tabler="IconDeviceTv"
                    hugeicons="Tv01Icon"
                    phosphor="TelevisionIcon"
                    remixicon="RiTvLine"
                  />
                </div>
              </TableCell>
              <TableCell>
                <div className="flex flex-col">
                  <span className="font-medium">Netflix Subscription</span>
                  <span className="text-sm text-muted-foreground">
                    娱乐
                  </span>
                </div>
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">
                10 月 10 日
              </TableCell>
              <TableCell className="text-right">
                <span className="text-sm font-semibold tabular-nums">
                  -$19.99
                </span>
              </TableCell>
              <TableCell className="w-8">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon-sm">
                      <IconPlaceholder
                        lucide="MoreHorizontalIcon"
                        tabler="IconDotsVertical"
                        hugeicons="MoreVerticalCircle01Icon"
                        phosphor="DotsThreeIcon"
                        remixicon="RiMore2Line"
                      />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onSelect={() => previewNotice("交易详情", "当前行是样例交易，可查看商户、类别、日期和金额；不会读取银行数据。")}>查看详情</DropdownMenuItem>
                    <DropdownMenuItem>添加备注</DropdownMenuItem>
                    <DropdownMenuItem>分类</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>申请异议</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
