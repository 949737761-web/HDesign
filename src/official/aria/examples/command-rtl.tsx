// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
"use client"

import * as React from "react"
import { IconCalculator as Calculator, IconCalendar as Calendar, IconCreditCard as CreditCard, IconSettings as Settings, IconMoodSmile as Smile, IconUser as User } from "@tabler/icons-react"

import {
  useTranslation,
  type Translations,
} from "../../shared/language-selector"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "../ui/command"

const translations: Translations = {
  en: {
    dir: "ltr",
    values: {
      placeholder: "输入命令或搜索…",
      empty: "未找到结果。",
      suggestions: "建议",
      calendar: "日历",
      searchEmoji: "搜索表情",
      calculator: "计算器",
      settings: "设置",
      profile: "个人资料",
      billing: "账单",
    },
  },
  ar: {
    dir: "rtl",
    values: {
      placeholder: "اكتب أمرًا أو ابحث...",
      empty: "لم يتم العثور على نتائج.",
      suggestions: "اقتراحات",
      calendar: "التقويم",
      searchEmoji: "البحث عن الرموز التعبيرية",
      calculator: "الآلة الحاسبة",
      settings: "الإعدادات",
      profile: "الملف الشخصي",
      billing: "الفوترة",
    },
  },
  he: {
    dir: "rtl",
    values: {
      placeholder: "הקלד פקודה או חפש...",
      empty: "לא נמצאו תוצאות.",
      suggestions: "הצעות",
      calendar: "לוח שנה",
      searchEmoji: "חפש אמוג'י",
      calculator: "מחשבון",
      settings: "הגדרות",
      profile: "פרופיל",
      billing: "חיוב",
    },
  },
}

export function CommandRtl() {
  const { dir, t } = useTranslation(translations, "ar")

  return (
    <Command className="max-w-sm rounded-lg border" dir={dir}>
      <CommandInput placeholder={t.placeholder} dir={dir} />
      <CommandList
        renderEmptyState={() => <CommandEmpty>{t.empty}</CommandEmpty>}
      >
        <CommandGroup heading={t.suggestions}>
          <CommandItem textValue={t.calendar}>
            <Calendar />
            <span>{t.calendar}</span>
          </CommandItem>
          <CommandItem textValue={t.searchEmoji}>
            <Smile />
            <span>{t.searchEmoji}</span>
          </CommandItem>
          <CommandItem textValue={t.calculator} isDisabled>
            <Calculator />
            <span>{t.calculator}</span>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading={t.settings}>
          <CommandItem textValue={t.profile}>
            <User />
            <span>{t.profile}</span>
            <CommandShortcut>⌘P</CommandShortcut>
          </CommandItem>
          <CommandItem textValue={t.billing}>
            <CreditCard />
            <span>{t.billing}</span>
            <CommandShortcut>⌘B</CommandShortcut>
          </CommandItem>
          <CommandItem textValue={t.settings}>
            <Settings />
            <span>{t.settings}</span>
            <CommandShortcut>⌘S</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}
