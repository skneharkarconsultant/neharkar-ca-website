import type { Config } from "tailwindcss";
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#0B1F3A", 800: "#12294B", 700: "#1B3A66" },
        gold: { DEFAULT: "#C9A24B", light: "#E3C77E" },
        ivory: "#F7F5F0",
      },
      fontFamily: { sans: ["var(--font-sans)", "system-ui", "sans-serif"], serif: ["var(--font-serif)", "Georgia", "serif"] },
    },
  },
  plugins: [],
} satisfies Config;
