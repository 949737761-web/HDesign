// shadcn/ui MIT; pinned snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d. Adapted imports, Chinese copy, Tabler-only icons.
"use client"

import * as React from "react"
import { nextAppointmentDay, appointmentSlots, appointmentSlotLabel } from "../../../../static-form-state"


import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "../../../ui/alert"
import { Button } from "../../../ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../../ui/card"
import { Field, FieldGroup, FieldLabel } from "../../../ui/field"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "../../../ui/toggle-group"
import { IconPlaceholder } from "../../../../icon-placeholder"

export function BookAppointment() {

  const [day] = React.useState(nextAppointmentDay)
  const [slot, setSlot] = React.useState("slot-0")
  const [selectionVersion, setSelectionVersion] = React.useState(0)
  const [booked, setBooked] = React.useState<string | null>(null)
  const [error, setError] = React.useState("")
  const [notice, setNotice] = React.useState("")
  const slotsRef = React.useRef<HTMLDivElement>(null)
  const focusSlot = () => slotsRef.current?.querySelector<HTMLButtonElement>(slot ? '[data-appointment-slot="' + slot + '"]' : '[data-appointment-slot]')?.focus()
  const restoreFocus = React.useRef(false)
  React.useEffect(() => {
    if (!booked && restoreFocus.current) {
      restoreFocus.current = false
      const focus = requestAnimationFrame(focusSlot)
      return () => cancelAnimationFrame(focus)
    }
  }, [booked, slot])
  const choose = (value: string) => { setSlot(value); setError(""); setNotice("") }
  const book = () => {
    if (booked) return
    if (!appointmentSlotLabel(slot)) { setError("请选择一个预约时段。"); focusSlot(); return }
    setError(""); setBooked(slot); setNotice("预约已记录在当前演示，未联系医生或占用真实号源。")
  }
  return (
    <Card>
      <CardHeader>
        <CardTitle>预约</CardTitle>
        <CardDescription>示例医生 · 心内科</CardDescription>
      </CardHeader>
      <CardContent ref={slotsRef} className="flex flex-col gap-4">
        <FieldGroup>
          <Field>
            <FieldLabel id="appointment-date">{day} 可预约时段（演示）</FieldLabel>
            <ToggleGroup key={selectionVersion} spacing={2} className="max-w-full flex-wrap" aria-labelledby="appointment-date" aria-describedby={error ? "appointment-error" : undefined} selectionMode="single" selectedKeys={slot ? [slot] : []} onSelectionChange={(keys) => choose(Array.from(keys)[0]?.toString() ?? "")} isDisabled={!!booked}>
              {appointmentSlots.map(
                (time, index) => (
                  <ToggleGroupItem data-appointment-slot={`slot-${index}`} key={time} id={`slot-${index}`}>
                    {time}
                  </ToggleGroupItem>
                )
              )}
            </ToggleGroup>
          </Field>
        </FieldGroup>
        <Alert>
          <AlertTitle>首次预约？</AlertTitle>
          <AlertDescription>请提前 15 分钟到达。</AlertDescription>
        </Alert>
      {error && <p id="appointment-error" role="alert" className="text-sm text-destructive">{error}</p>}
        {notice && <p role="status" className="text-sm text-muted-foreground break-words">{notice}</p>}
        {booked && <div className="grid min-w-0 gap-2 rounded-md border p-3 text-sm"><p className="font-medium">{day} · {appointmentSlotLabel(booked)}</p><div className="flex flex-wrap gap-2"><Button type="button" variant="outline" size="sm" onPress={() => { restoreFocus.current = true; setBooked(null); setNotice("可重新选择预约时段。") }}>修改预约</Button><Button type="button" variant="outline" size="sm" onPress={() => { restoreFocus.current = true; setBooked(null); setSlot(""); setSelectionVersion((version) => version + 1); setNotice("已取消当前演示预约，未影响真实号源。") }}>取消预约</Button></div></div>}
      </CardContent>
      <CardFooter>
        <Button type="button" className="w-full" isDisabled={!!booked} onPress={book}>{booked ? "已预约（演示）" : "预约"}</Button>
      </CardFooter>
    </Card>
  )
}
