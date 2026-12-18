/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./constants/**/*.{js,jsx}",
    "./features/**/*.{js,jsx}",
    "./utils/**/*.{js,jsx}",
    "./hooks/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#4F46E5", dark: "#4338CA", soft: "#EEF2FF" },
        evidence: { DEFAULT: "#0D9488", dark: "#0F766E", soft: "#CCFBF1" },
        warning: { DEFAULT: "#D97706", dark: "#B45309", soft: "#FEF3C7" },
        danger: { DEFAULT: "#DC2626", dark: "#B91C1C", soft: "#FEE2E2" },
        success: { DEFAULT: "#059669", dark: "#047857", soft: "#D1FAE5" },
        info: { DEFAULT: "#0284C7", soft: "#E0F2FE" },
        ink: "#0F172A",
        muted: "#64748B",
        canvas: "#F8FAFC",
        surface: "#FFFFFF",
        line: "#E2E8F0",
        // Semantic aliases kept compatible with existing class names
        brand: { DEFAULT: "#4F46E5", dark: "#4338CA", soft: "#EEF2FF" },
        skysoft: "#E0E7FF",
        cream: "#F1F5F9",
        navy: { DEFAULT: "#0F172A", soft: "#1E293B" },
        slateink: "#0F172A",
      },
      borderRadius: {
        card: "16px",
        hero: "24px",
        control: "10px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(15, 23, 42, 0.04), 0 4px 12px rgba(15, 23, 42, 0.04)",
        glass: "0 12px 32px -12px rgba(15, 23, 42, 0.14), 0 2px 6px rgba(15, 23, 42, 0.04)",
        pill: "0 4px 12px -4px rgba(79, 70, 229, 0.28)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "sans-serif"],
        display: ["var(--font-inter)", "system-ui", "-apple-system", "sans-serif"],
      },
      transitionDuration: {
        120: "120ms",
        200: "200ms",
        250: "250ms",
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
        wave: {
          "0%, 100%": { transform: "scaleY(0.35)" },
          "50%": { transform: "scaleY(1)" },
        },
      },
      animation: {
        fadeIn: "fadeIn 200ms cubic-bezier(0.22, 1, 0.36, 1) forwards",
        riseIn: "riseIn 250ms cubic-bezier(0.22, 1, 0.36, 1) forwards",
        wave: "wave 1s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
