import * as React from "react"
import { createOptionValues, type CreateOptions } from "../create-command"
import { createPresets } from "../create-state"

export const PreviewConfig = React.createContext<CreateOptions>(createPresets.b0)
export const STYLES = Object.entries(createOptionValues.style).map(([title, name]) => ({ name, title }))
export const FONTS = Object.entries(createOptionValues.font).map(([name, value]) => ({ name, value }))
export function useDesignSystemSearchParams() {
  const options = React.useContext(PreviewConfig)
  return [{ style: options.style.toLowerCase(), font: createOptionValues.font[options.font], fontHeading: createOptionValues.heading[options.heading] }] as const
}
