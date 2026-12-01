import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "../components/card"
import { Field } from "../components/field"
import { Input } from "../components/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/select"
import { HDesignIcon } from "../icons"

export interface PatientSummaryProps {
  name: string
  patientNo: string
  gender: "male" | "female" | "unknown"
  age?: number
  department?: string
  readonly?: boolean
  onGenderChange?: (gender: PatientSummaryProps["gender"]) => void
}

const genderLabels = { male: "男", female: "女", unknown: "未知" } as const

export function PatientSummary({ name, patientNo, gender, age, department, readonly = false, onGenderChange }: PatientSummaryProps) {
  return (
    <Card className="abc-patient-summary">
      <CardHeader className="abc-patient-summary-header">
        <div className="abc-avatar" aria-hidden="true"><HDesignIcon name="user" size={18} /></div>
        <div><CardTitle>{name}</CardTitle><p className="abc-patient-no">患者编号 {patientNo}</p></div>
        <span className="abc-patient-status">就诊中</span>
      </CardHeader>
      <CardContent className="abc-patient-summary-content">
        <Field label="性别">
          <Select value={gender} onValueChange={(value) => onGenderChange?.(value as PatientSummaryProps["gender"])} disabled={readonly}>
            <SelectTrigger aria-label="性别"><SelectValue>{genderLabels[gender]}</SelectValue></SelectTrigger>
            <SelectContent><SelectItem value="male">男</SelectItem><SelectItem value="female">女</SelectItem><SelectItem value="unknown">未知</SelectItem></SelectContent>
          </Select>
        </Field>
        <Field label="年龄"><Input value={age === undefined ? "" : `${age} 岁`} readOnly placeholder="未填写" /></Field>
        <Field label="科室"><Input value={department ?? ""} readOnly placeholder="未分配" /></Field>
      </CardContent>
    </Card>
  )
}

