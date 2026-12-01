import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: "dist-lib",
    emptyOutDir: false,
    lib: {
      entry: "src/library-entry.ts",
      name: "HDesignMedicalUI",
      fileName: "hdesign-medical-ui",
      formats: ["es"],
    },
    rollupOptions: {
      external: ["react", "react-dom", "react/jsx-runtime"],
      output: { assetFileNames: "[name][extname]" },
    },
  },
})
