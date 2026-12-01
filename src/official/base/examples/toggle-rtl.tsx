// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
"use client"

import * as React from "react"
import { IconBookmark as BookmarkIcon } from "@tabler/icons-react"

import {
  useTranslation,
  type Translations,
} from "../../shared/language-selector"
import { Toggle } from "../ui/toggle"

const translations: Translations = {
  en: {
    dir: "ltr",
    values: {
      label: "收藏",
    },
  },
  ar: {
    dir: "rtl",
    values: {
      label: "إشارة مرجعية",
    },
  },
  he: {
    dir: "rtl",
    values: {
      label: "סימנייה",
    },
  },
}

export function ToggleRtl() {
  const { dir, t } = useTranslation(translations, "ar")

  return (
    <Toggle aria-label="切换收藏" size="sm" variant="outline" dir={dir}>
      <BookmarkIcon className="group-aria-pressed/toggle:fill-foreground" />
      {t.label}
    </Toggle>
  )
}
