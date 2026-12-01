import * as React from "react"
import {
  IconActivity,
  IconAlertCircle,
  IconArrowLeft,
  IconArrowRight,
  IconCalendar,
  IconCheck,
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconChevronUp,
  IconCircleCheckFilled,
  IconCircleXFilled,
  IconClipboard,
  IconCopy,
  IconDots,
  IconEdit,
  IconFileDescription,
  IconFilter,
  IconHistory,
  IconInfoCircleFilled,
  IconAlertCircleFilled,
  IconLayoutDashboard,
  IconLink,
  IconLoader2,
  IconLock,
  IconLockOpen,
  IconMenu2,
  IconPlus,
  IconRefresh,
  IconSearch,
  IconSettings,
  IconStethoscope,
  IconMoon,
  IconSun,
  IconTrash,
  IconUpload,
  IconUser,
  IconUserPlus,
  IconX,
  IconBrandGithub,
  IconWorld,
} from "@tabler/icons-react"

export type HDesignIconName =
  | "search"
  | "close-circle-filled"
  | "history"
  | "loading"
  | "file-copy"
  | "chevron-down"
  | "chevron-right"
  | "chevron-up"
  | "chevron-left"
  | "add"
  | "check"
  | "close"
  | "calendar"
  | "user"
  | "edit"
  | "more"
  | "lock-on"
  | "lock-open"
  | "view"
  | "check-circle-filled"
  | "error-circle-filled"
  | "info-circle-filled"
  | "filter"
  | "refresh"
  | "upload"
  | "delete"
  | "arrow-left"
  | "arrow-right"
  | "user-add"
  | "activity"
  | "dashboard"
  | "settings"
  | "stethoscope"
  | "clipboard"
  | "copy"
  | "moon"
  | "sun"
  | "github"
  | "world"
  | "menu"
  | "link"

const iconMap: Record<HDesignIconName, React.ComponentType<any>> = {
  search: IconSearch,
  "close-circle-filled": IconCircleXFilled,
  history: IconHistory,
  loading: IconLoader2,
  "file-copy": IconCopy,
  "chevron-down": IconChevronDown,
  "chevron-right": IconChevronRight,
  "chevron-up": IconChevronUp,
  "chevron-left": IconChevronLeft,
  add: IconPlus,
  check: IconCheck,
  close: IconX,
  calendar: IconCalendar,
  user: IconUser,
  edit: IconEdit,
  more: IconDots,
  "lock-on": IconLock,
  "lock-open": IconLockOpen,
  view: IconFileDescription,
  "check-circle-filled": IconCircleCheckFilled,
  "error-circle-filled": IconAlertCircleFilled,
  "info-circle-filled": IconInfoCircleFilled,
  filter: IconFilter,
  refresh: IconRefresh,
  upload: IconUpload,
  delete: IconTrash,
  "arrow-left": IconArrowLeft,
  "arrow-right": IconArrowRight,
  "user-add": IconUserPlus,
  activity: IconActivity,
  dashboard: IconLayoutDashboard,
  settings: IconSettings,
  stethoscope: IconStethoscope,
  clipboard: IconClipboard,
  copy: IconCopy,
  moon: IconMoon,
  sun: IconSun,
  github: IconBrandGithub,
  world: IconWorld,
  menu: IconMenu2,
  link: IconLink,
}

export interface HDesignIconProps extends Omit<React.SVGProps<SVGSVGElement>, "strokeWidth"> {
  name: HDesignIconName
  size?: number | string
  strokeWidth?: number
}

export function HDesignIcon({ name, size = 16, strokeWidth = 1.8, ...props }: HDesignIconProps) {
  const Icon = iconMap[name]
  return <Icon size={size} stroke={strokeWidth} {...props} aria-hidden={props["aria-label"] ? undefined : true} />
}

/** @deprecated Use HDesignIconName. Retained only for source compatibility. */
export type TDesignIconName = HDesignIconName
/** @deprecated Use HDesignIconProps. Retained only for source compatibility. */
export type TDesignIconProps = HDesignIconProps
/** @deprecated Use HDesignIcon. Retained only for source compatibility. */
export const TDesignIcon = HDesignIcon
