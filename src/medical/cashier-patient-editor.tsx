import * as React from "react"
import { Button } from "../components/button"
import { Card, CardContent, CardHeader, CardTitle } from "../components/card"
import { Field } from "../components/field"
import { Input } from "../components/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/select"
import { HDesignIcon } from "../icons"

export interface CashierPatient { name: string; patientNo: string; gender: "male" | "female" | "unknown"; age?: string; phone?: string; department?: string }
export interface CashierPatientEditorProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> { value: CashierPatient; onChange: (value: CashierPatient) => void; onSave?: () => void; saving?: boolean }
export function CashierPatientEditor({ value, onChange, onSave, saving = false, className, ...props }: CashierPatientEditorProps) {
  const update = <K extends keyof CashierPatient>(key: K, next: CashierPatient[K]) => onChange({ ...value, [key]: next })
  return <Card className={className} {...props}><CardHeader><CardTitle>患者信息编辑</CardTitle><span className="abc-card-subtitle">仅保存当前就诊上下文</span></CardHeader><CardContent><div className="abc-patient-editor-grid"><Field label="患者姓名" required><Input value={value.name} onChange={(event) => update("name", event.target.value)} /></Field><Field label="患者编号"><Input value={value.patientNo} readOnly /></Field><Field label="性别"><Select value={value.gender} onValueChange={(next) => update("gender", next as CashierPatient["gender"])}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="male">男</SelectItem><SelectItem value="female">女</SelectItem><SelectItem value="unknown">未知</SelectItem></SelectContent></Select></Field><Field label="年龄"><Input value={value.age ?? ""} inputMode="numeric" onChange={(event) => update("age", event.target.value)} placeholder="岁" /></Field><Field label="联系电话"><Input value={value.phone ?? ""} inputMode="tel" onChange={(event) => update("phone", event.target.value)} placeholder="脱敏展示" /></Field><Field label="就诊科室"><Input value={value.department ?? ""} onChange={(event) => update("department", event.target.value)} /></Field></div>{onSave ? <div className="abc-detail-actions"><Button onClick={onSave} loading={saving}><HDesignIcon name="check" />保存患者信息</Button></div> : null}</CardContent></Card>
}

