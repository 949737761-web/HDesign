import type { Config } from "tailwindcss"

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["Noto Sans SC", "PingFang SC", "Microsoft YaHei", "sans-serif"] },
      colors: { border: "var(--abc-color-border-default)", background: "var(--abc-color-bg-canvas)", foreground: "var(--abc-color-text-primary)", primary: { DEFAULT: "var(--abc-color-action-primary)", foreground: "var(--abc-color-text-on-primary)" } },
      borderRadius: { lg: "var(--abc-radius-lg)", md: "var(--abc-radius-md)", sm: "var(--abc-radius-sm)" },
    },
  },
  plugins: [],
} satisfies Config
