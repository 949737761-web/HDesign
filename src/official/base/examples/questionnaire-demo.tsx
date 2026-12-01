// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
"use client"

import * as React from "react"
import { toast } from "sonner"

import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "../ui/questionnaire"

const questionnaireItems = [
  {
    choices: [
      {
        description: "展示执行过程与返回结果。",
        label: "工具调用时间线",
        value: "tool-calls",
      },
      {
        description: "敏感或破坏性操作前进行确认。",
        label: "审批检查点",
        value: "approvals",
      },
      {
        description: "便于跟踪协作过程与任务结果。",
        label: "协作任务交接",
        value: "handoffs",
      },
    ],
    description: "选择一个方向，或描述其他任务。",
    input: {
      label: "其他功能",
      placeholder: "描述其他功能…",
    },
    name: "direction",
    required: true,
    title: "下一步构建什么功能？",
  },
  {
    choices: [
      { label: "进度", value: "progress" },
      { label: "决策", value: "decisions" },
      { label: "风险", value: "risks" },
      { label: "下一步", value: "next-step" },
    ],
    description: "选择所有适用项，也可以跳过此题。",
    multiple: true,
    name: "signals",
    required: false,
    title: "进度更新应包含哪些内容？",
  },
  {
    choices: [
      { label: "立即开始", value: "now" },
      { label: "下个开发周期", value: "next-cycle" },
      { label: "加入待办列表", value: "backlog" },
    ],
    description: "选择开始工作的时间。",
    name: "timing",
    required: true,
    title: "何时开始？",
  },
] as const

export function QuestionnaireDemo() {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const answers = {
      direction: formData.get("direction"),
      signals: formData.getAll("signals"),
      timing: formData.get("timing"),
    }

    toast("计划已保存", {
      description: `Direction: ${answers.direction ?? "None"} · Progress signals: ${answers.signals.join(", ") || "None"} · Timing: ${answers.timing ?? "None"}`,
    })
  }

  return (
    <Questionnaire
      className="mx-auto max-w-md"
      defaultItem="direction"
      items={questionnaireItems}
      shortcuts="letters"
      onSubmit={handleSubmit}
    >
      <QuestionnaireProgress />
      {questionnaireItems.map((question) => (
        <QuestionnaireItem
          key={question.name}
          multiple={"multiple" in question && question.multiple}
          name={question.name}
          required={question.required}
        >
          <QuestionnaireTitle>{question.title}</QuestionnaireTitle>
          <QuestionnaireDescription>
            {question.description}
          </QuestionnaireDescription>
          <QuestionnaireChoices>
            {question.choices.map((choice) => (
              <QuestionnaireChoice key={choice.value} value={choice.value}>
                <span className="font-medium">{choice.label}</span>
                {"description" in choice ? (
                  <span className="text-muted-foreground">
                    {choice.description}
                  </span>
                ) : null}
              </QuestionnaireChoice>
            ))}
            {"input" in question ? (
              <QuestionnaireInput
                aria-label={question.input.label}
                placeholder={question.input.placeholder}
              />
            ) : null}
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>
      ))}
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireSkip />
        <QuestionnaireNext>下一步</QuestionnaireNext>
        <QuestionnaireSubmit>保存计划</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}
