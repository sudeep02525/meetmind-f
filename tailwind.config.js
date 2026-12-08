/** @type {import('tailwindcss').Config} */
export default {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}", "./utils/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#4F46E5", dark: "#3730A3", soft: "#EEF2FF" },
        ink: "#0F172A",
        muted: "#64748B",
        canvas: "#F8FAFC",
        surface: "#FFFFFF",
        line: "#E2E8F0",
        evidence: "#0D9488",
        success: "#059669",
        warning: "#D97706",
        danger: "#DC2626",
        info: "#0369A1",
      },
      borderRadius: {
        card: "16px",
        control: "10px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(15,23,42,0.04), 0 8px 24px rgba(15,23,42,0.06)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
