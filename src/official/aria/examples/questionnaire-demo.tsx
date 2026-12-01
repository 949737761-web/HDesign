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

const items = [
  {
    choices: [
      { value: "tool-calls" },
      { value: "approvals" },
      { value: "handoffs" },
    ],
    name: "direction",
    required: true,
  },
  {
    choices: [
      { value: "progress" },
      { value: "decisions" },
      { value: "risks" },
      { value: "next-step" },
    ],
    name: "signals",
  },
  {
    choices: [{ value: "now" }, { value: "next-cycle" }, { value: "backlog" }],
    name: "timing",
    required: true,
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
      items={items}
      shortcuts="letters"
      onSubmit={handleSubmit}
    >
      <QuestionnaireProgress />

      <QuestionnaireItem name="direction" required>
        <QuestionnaireTitle>
          下一步构建什么功能？
        </QuestionnaireTitle>
        <QuestionnaireDescription>
          选择一个方向，或描述其他任务。
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="tool-calls">
            <span className="font-medium">工具调用时间线</span>
            <span className="text-muted-foreground">
              展示执行过程与返回结果。
            </span>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="approvals">
            <span className="font-medium">审批检查点</span>
            <span className="text-muted-foreground">
              敏感或破坏性操作前进行确认。
            </span>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="handoffs">
            <span className="font-medium">协作任务交接</span>
            <span className="text-muted-foreground">
              便于跟踪协作过程与任务结果。
            </span>
          </QuestionnaireChoice>
          <QuestionnaireInput
            aria-label="其他功能"
            placeholder="描述其他功能…"
          />
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>

      <QuestionnaireItem name="signals" multiple>
        <QuestionnaireTitle>
          进度更新应包含哪些内容？
        </QuestionnaireTitle>
        <QuestionnaireDescription>
          选择所有适用项，也可以跳过此题。
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="progress">进度</QuestionnaireChoice>
          <QuestionnaireChoice value="decisions">决策</QuestionnaireChoice>
          <QuestionnaireChoice value="risks">风险</QuestionnaireChoice>
          <QuestionnaireChoice value="next-step">下一步</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>

      <QuestionnaireItem name="timing" required>
        <QuestionnaireTitle>何时开始？</QuestionnaireTitle>
        <QuestionnaireDescription>
          选择开始工作的时间。
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="now">立即开始</QuestionnaireChoice>
          <QuestionnaireChoice value="next-cycle">
            下个开发周期
          </QuestionnaireChoice>
          <QuestionnaireChoice value="backlog">
            加入待办列表
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>

      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireSkip />
        <QuestionnaireNext>下一步</QuestionnaireNext>
        <QuestionnaireSubmit>保存计划</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}
