// shadcn/ui MIT; pinned snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d. Adapted imports, Chinese copy, Tabler-only icons.
"use client"

import * as React from "react"
import { validateFeedback, feedbackTopics, type FormIssue } from "../../../../static-form-state"


import { Button } from "../../../ui/button"
import { Card, CardContent, CardFooter } from "../../../ui/card"
import { Field, FieldGroup, FieldLabel } from "../../../ui/field"
import {
  NativeSelect,
  NativeSelectOption,
} from "../../../ui/native-select"
import { Textarea } from "../../../ui/textarea"

export function FeedbackForm() {
  const [error, setError] = React.useState<FormIssue | null>(null)
  const invalid = (issue: FormIssue) => { setError(issue); document.getElementById(issue.field)?.focus() }
  const [topic, setTopic] = React.useState("")
  const [message, setMessage] = React.useState("")
  const [submitted, setSubmitted] = React.useState<{ topic: string; message: string } | null>(null)
  const edit = () => { setError(null); setSubmitted(null) }
  const reset = () => { setTopic(""); setMessage(""); edit(); document.getElementById("topic")?.focus() }
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); if (submitted) return
    const result = validateFeedback(topic, message)
    if (result) return invalid(result)
    setError(null); setMessage(message.trim()); setSubmitted({ topic, message: message.trim() })
  }
  return (
    <Card>
      <CardContent>
        <form id="feedback-form" aria-label="反馈表单" noValidate onSubmit={submit}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="topic">主题</FieldLabel>
              <NativeSelect id="topic" value={topic} onChange={(event) => { setTopic(event.target.value); edit() }} aria-invalid={error?.field === "topic"} aria-describedby={error?.field === "topic" ? "feedback-form-error" : undefined}>
                <NativeSelectOption value="">选择主题</NativeSelectOption>
                {Object.entries(feedbackTopics).map(([value, label]) => <NativeSelectOption key={value} value={value}>{label}</NativeSelectOption>)}
              </NativeSelect>
            </Field>
            <Field>
              <FieldLabel htmlFor="feedback">反馈</FieldLabel>
              <Textarea
                id="feedback" className="max-h-48 overflow-y-auto" value={message} onChange={(event) => { setMessage(event.target.value); edit() }} aria-invalid={error?.field === "feedback"} aria-describedby={error?.field === "feedback" ? "feedback-form-error" : undefined}
                placeholder="请描述你的建议，帮助我们改进……"
              />
            </Field>
          </FieldGroup>
        {error && <p id="feedback-form-error" role="alert" className="mt-3 text-sm text-destructive break-words">{error.message}</p>}
          {submitted && <div role="status" className="mt-3 grid min-w-0 gap-1 rounded-md border p-3 text-sm break-words"><p>反馈已记录在当前演示，未发送到服务器。</p><p className="font-medium">{feedbackTopics[submitted.topic]}</p><p tabIndex={0} className="max-h-40 overflow-y-auto whitespace-pre-wrap [overflow-wrap:anywhere]">{submitted.message}</p></div>}
        </form>
      </CardContent>
      <CardFooter className="flex-wrap gap-2">
        <Button
          type="submit"
          form="feedback-form" isDisabled={!!submitted}
          className="style-sera:w-full"
        >
          提交
        </Button>
      {submitted && <Button type="button" variant="outline" className="ml-auto" onPress={reset}>再次填写</Button>}</CardFooter>
    </Card>
  )
}
