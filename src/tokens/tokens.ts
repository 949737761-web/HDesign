export { hdesignTokens } from "./hdesign-tokens"

export const abcTokens = {
  color: {
    bg: {
      canvas: "#f5f7fa",
      surface: "#ffffff",
      subtle: "#f7f8fa",
      hover: "#e7f4f5",
      disabled: "#f2f3f5",
      medicalRecord: "#fff8e8",
      info: "#e7f4f5",
      success: "#e8ffea",
      warning: "#fff3df",
      danger: "#ffebe9",
    },
    text: {
      primary: "#1f2329",
      secondary: "#4e5969",
      tertiary: "#86909c",
      placeholder: "#a9b2bd",
      disabled: "#c9cdd4",
      onPrimary: "#ffffff",
      onBrand: "#ffffff",
    },
    border: {
      default: "#e5e6eb",
      subtle: "#f0f1f3",
      focus: "#1c8da0",
      medicalRecord: "#f5d98d",
    },
    action: {
      primary: "#1c8da0",
      primaryHover: "#136f80",
      focus: "#136f80",
      danger: "#d54941",
      success: "#2ba471",
      warning: "#e37318",
    },
    semanticText: {
      success: "#087f5b",
      warning: "#a15c00",
      danger: "#b3281e",
    },
  },
  spacing: {
    none: 0,
    xxs: 2,
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 40,
  },
  radius: {
    none: 0,
    xs: 2,
    sm: 4,
    md: 8,
    lg: 12,
    full: 999,
  },
  typography: {
    fontFamily: "Noto Sans SC, PingFang SC, Microsoft YaHei, sans-serif",
    sizes: {
      auxiliary: 12,
      body: 14,
      subheading: 16,
      title: 20,
      metric: 24,
    },
    weights: {
      thin: 100,
      light: 300,
      regular: 400,
      medium: 500,
      bold: 700,
      black: 900,
    },
  },
} as const

export type AbcTokens = typeof abcTokens

