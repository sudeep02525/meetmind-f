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
        brand: { DEFAULT: "#EF6A3D", dark: "#D9562C", soft: "#FDEBE3" },
        skysoft: "#DCEAF6",
        cream: "#F8F2E9",
        navy: { DEFAULT: "#0A1A28", soft: "#12293B" },
        slateink: "#12212E",
      },
      borderRadius: {
        card: "16px",
        hero: "24px",
        control: "10px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(15,23,42,0.04), 0 8px 24px rgba(15,23,42,0.06)",
        glass: "0 18px 50px -18px rgba(18,33,46,0.28), 0 2px 8px rgba(18,33,46,0.06)",
        pill: "0 6px 18px -6px rgba(18,33,46,0.25)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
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
        floaty: {
          "0%, 100%": { transform: "translateY(0) rotate(-1.5deg)" },
          "50%": { transform: "translateY(-10px) rotate(1deg)" },
        },
        wave: {
          "0%, 100%": { transform: "scaleY(0.35)" },
          "50%": { transform: "scaleY(1)" },
        },
      },
      animation: {
        fadeIn: "fadeIn 200ms cubic-bezier(0.22, 1, 0.36, 1) forwards",
        riseIn: "riseIn 320ms cubic-bezier(0.22, 1, 0.36, 1) forwards",
        floaty: "floaty 7s ease-in-out infinite",
        wave: "wave 1s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
