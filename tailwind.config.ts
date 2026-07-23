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
        // Deep, trustworthy navy — the AET-inspired base.
        navy: {
          DEFAULT: "#0C2434",
          900: "#071823",
          800: "#0C2434",
          700: "#123146",
          600: "#1B4159",
        },
        // Teal / aqua accents.
        teal: {
          700: "#0E7C86",
          600: "#12909B",
          500: "#17A2AE",
          400: "#3BBAC4",
          200: "#B9E4E8",
        },
        // Muted heritage gold — pairs with the serif headlines.
        gold: {
          700: "#9C7A34",
          600: "#B58F45",
          500: "#C6A15B",
          400: "#D6B87E",
          200: "#EBDCBE",
        },
        // Warm paper / cream backgrounds.
        paper: {
          DEFAULT: "#FAF7F1",
          100: "#F4EFE6",
        },
        mist: "#EEF3F5",
        ink: "#132530",
        slate: {
          soft: "#4A5A64",
        },
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "Cambria", "serif"],
        sans: [
          "var(--font-inter)",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
      },
      maxWidth: {
        content: "1200px",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      boxShadow: {
        card: "0 1px 2px rgba(12,36,52,0.04), 0 12px 32px -12px rgba(12,36,52,0.18)",
        lift: "0 24px 60px -20px rgba(12,36,52,0.35)",
      },
      letterSpacing: {
        eyebrow: "0.18em",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [],
};

export default config;
