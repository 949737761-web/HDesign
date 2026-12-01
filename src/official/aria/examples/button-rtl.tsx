// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
"use client"

import { IconArrowRight as ArrowRightIcon, IconPlus as PlusIcon } from "@tabler/icons-react"

import {
  useTranslation,
  type Translations,
} from "../../shared/language-selector"
import { Button } from "../ui/button"
import { Spinner } from "../ui/spinner"

const translations: Translations = {
  en: {
    dir: "ltr",
    values: {
      button: "按钮",
      submit: "提交",
      delete: "删除",
      loading: "加载中",
    },
  },
  ar: {
    dir: "rtl",
    values: {
      button: "زر",
      submit: "إرسال",
      delete: "حذف",
      loading: "جاري التحميل",
    },
  },
  he: {
    dir: "rtl",
    values: {
      button: "כפתור",
      submit: "שלח",
      delete: "מחק",
      loading: "טוען",
    },
  },
}

export function ButtonRtl() {
  const { dir, t } = useTranslation(translations, "ar")

  return (
    <div className="flex flex-wrap items-center gap-2 md:flex-row" dir={dir}>
      <Button variant="outline">{t.button}</Button>
      <Button variant="destructive">{t.delete}</Button>
      <Button variant="outline">
        {t.submit}{" "}
        <ArrowRightIcon className="rtl:rotate-180" data-icon="inline-end" />
      </Button>
      <Button variant="outline" size="icon" aria-label="添加">
        <PlusIcon />
      </Button>
      <Button variant="secondary" isDisabled>
        <Spinner data-icon="inline-start" /> {t.loading}
      </Button>
    </div>
  )
}
