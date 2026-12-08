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
        marketing: {
          ink: { DEFAULT: "#0B0D12", soft: "#12151C", line: "#1E232D" },
          paper: { DEFAULT: "#FFFFFF", soft: "#F6F7F9" },
          brand: { DEFAULT: "#5B5BF5", soft: "#EEEEFF", deep: "#3B3BD6" },
          accent: "#22D3A6",
          muted: "#8A93A6",
        },
      },
      borderRadius: {
        card: "16px",
        hero: "24px",
        control: "10px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(15,23,42,0.04), 0 8px 24px rgba(15,23,42,0.06)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      transitionDuration: {
        120: "120ms",
        200: "200ms",
        320: "320ms",
        600: "600ms",
        700: "700ms",
      },
      transitionTimingFunction: {
        enter: "cubic-bezier(0.22, 1, 0.36, 1)",
        exit: "cubic-bezier(0.4, 0, 1, 1)",
        standard: "cubic-bezier(0.4, 0, 0.2, 1)",
      },
      keyframes: {
        fadeIn: {
          from: { opacity: "0", transform: "translateY(4px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        riseIn: {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        fadeIn: "fadeIn 200ms cubic-bezier(0.22, 1, 0.36, 1) forwards",
        riseIn: "riseIn 320ms cubic-bezier(0.22, 1, 0.36, 1) forwards",
      },
    },
  },
  plugins: [],
};
