/** HDesign semantic tokens derived from the HIS Figma variable library. */
export const hdesignTokens = {
  color: {
    background: { page: "#f5f7fa", surface: "#ffffff", component: "#ffffff", container: "#f7f8fa", hover: "#e7f4f5", disabled: "#f2f3f5" },
    text: { primary: "#1f2329", secondary: "#4e5969", tertiary: "#86909c", placeholder: "#a9b2bd", disabled: "#c9cdd4", inverse: "#ffffff", link: "#136f80" },
    border: { default: "#e5e6eb", subtle: "#f0f1f3", hover: "#8acbd3", focus: "#1c8da0" },
    brand: { default: "#1c8da0", hover: "#136f80", focus: "#136f80", light: "#e7f4f5", foreground: "#ffffff", onLight: "#052d33" },
    status: { success: "#2ba471", successLight: "#e8ffea", warning: "#e37318", warningLight: "#fff3df", error: "#d54941", errorLight: "#ffebe9", infoLight: "#e8f3ff" },
  },
  radius: { none: "0px", xsmall: "2px", small: "4px", default: "8px", large: "12px", round: "999px" },
  spacing: { xs: "4px", sm: "8px", md: "16px", lg: "24px", xl: "32px", xxl: "40px" },
  typography: {
    family: "Noto Sans SC, PingFang SC, Microsoft YaHei, sans-serif",
    weights: { thin: 100, extraLight: 200, light: 300, regular: 400, medium: 500, semiBold: 600, bold: 700, extraBold: 800, black: 900 },
    sizes: { xxs: "10px", xs: "12px", sm: "14px", md: "16px", lg: "20px", xl: "24px", xxl: "32px", xxxl: "40px", display: "48px" },
    lineHeights: { compact: "20px", body: "22px", label: "24px", heading: "28px", display: "56px" },
  },
  shadow: { card: "0 1px 2px rgb(31 35 41 / 6%)", popover: "0 8px 24px rgb(31 35 41 / 14%)" },
} as const

export type HDesignTokens = typeof hdesignTokens
