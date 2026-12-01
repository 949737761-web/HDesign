// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
"use client"

import {
  useTranslation,
  type Translations,
} from "../../shared/language-selector"
import { Button } from "../ui/button"
import {
  HoverCard,
  HoverCardTrigger,
} from "../ui/hover-card"

const translations: Translations = {
  en: {
    dir: "ltr",
    values: {
      name: "Wireless Headphones",
      price: "$99.99",
      start: "开始",
      left: "左侧",
      top: "顶部",
      bottom: "底部",
      right: "右侧",
      end: "End",
    },
  },
  ar: {
    dir: "rtl",
    values: {
      name: "سماعات لاسلكية",
      price: "٩٩.٩٩ $",
      start: "بداية السطر",
      left: "يسار",
      top: "أعلى",
      bottom: "أسفل",
      right: "يمين",
      end: "نهاية السطر",
    },
  },
  he: {
    dir: "rtl",
    values: {
      name: "אוזניות אלחוטיות",
      price: "99.99 $",
      start: "תחילת השורה",
      left: "שמאל",
      top: "למעלה",
      bottom: "למטה",
      right: "ימין",
      end: "סוף השורה",
    },
  },
}

const physicalSides = ["left", "top", "bottom", "right"] as const
const logicalPlacements = ["start", "end"] as const

export function HoverCardRtl() {
  const { dir, t } = useTranslation(translations, "ar")

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap justify-center gap-2">
        {physicalSides.map((side) => (
          <HoverCardTrigger key={side} delay={10} closeDelay={100}>
            <Button variant="outline">{t[side]}</Button>
            <HoverCard
              placement={side}
              dir={dir}
              className="flex w-64 flex-col gap-1"
            >
              <div className="font-semibold">{t.name}</div>
              <div className="text-sm text-muted-foreground">{t.price}</div>
            </HoverCard>
          </HoverCardTrigger>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {logicalPlacements.map((placement) => (
          <HoverCardTrigger key={placement} delay={10} closeDelay={100}>
            <Button variant="outline">{t[placement]}</Button>
            <HoverCard
              placement={placement}
              dir={dir}
              className="flex w-64 flex-col gap-1"
            >
              <div className="font-semibold">{t.name}</div>
              <div className="text-sm text-muted-foreground">{t.price}</div>
            </HoverCard>
          </HoverCardTrigger>
        ))}
      </div>
    </div>
  )
}
