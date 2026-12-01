// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
"use client"

import * as React from "react"
import { getLocalTimeZone, type CalendarDate } from "@internationalized/date"
import { IconChevronDown as ChevronDownIcon } from "@tabler/icons-react"
import { I18nProvider } from "react-aria-components"

import {
  useTranslation,
  type Translations,
} from "../../shared/language-selector"
import { Button } from "../ui/button"
import { Calendar } from "../ui/calendar"
import { Popover, PopoverTrigger } from "../ui/popover"

const translations: Translations = {
  en: {
    dir: "ltr",
    values: {
      placeholder: "选择日期",
    },
  },
  ar: {
    dir: "rtl",
    values: {
      placeholder: "اختر تاريخًا",
    },
  },
  he: {
    dir: "rtl",
    values: {
      placeholder: "בחר תאריך",
    },
  },
}

export function DatePickerRtl() {
  const { dir, t, language } = useTranslation(translations, "ar")
  const [date, setDate] = React.useState<CalendarDate | null>(null)

  return (
    <PopoverTrigger>
      <Button
        variant={"outline"}
        data-empty={!date}
        className="w-[212px] justify-between text-left font-normal data-[empty=true]:text-muted-foreground"
        dir={dir}
      >
        {date ? (
          date
            .toDate(getLocalTimeZone())
            .toLocaleDateString(language, { dateStyle: "long" })
        ) : (
          <span>{t.placeholder}</span>
        )}
        <ChevronDownIcon data-icon="inline-end" />
      </Button>
      <Popover className="w-auto p-0" placement="bottom start" dir={dir}>
        <I18nProvider locale={language}>
          <Calendar value={date} onChange={setDate} />
        </I18nProvider>
      </Popover>
    </PopoverTrigger>
  )
}
