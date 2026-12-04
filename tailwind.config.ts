import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          50: "#f4f7f3",
          100: "#e6ede4",
          200: "#cfdccb",
          300: "#b0c5aa",
          400: "#8aa884",
          500: "#6a8a65",
          600: "#53704f",
          700: "#425a40",
          800: "#364835",
          900: "#2b3a2b",
          950: "#161f17",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-fraunces)", "ui-serif", "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 18px 40px -18px rgba(54, 72, 53, 0.35)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0) scale(1)" },
          "50%": { transform: "translateY(-14px) scale(1.03)" },
        },
      },
      animation: {
        float: "float 9s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
