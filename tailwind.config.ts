import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "1.5rem",
        lg: "2rem",
        xl: "2.5rem",
      },
      screens: {
        "2xl": "1200px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "#635748",
          foreground: "#635748",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        cream: "#FBF7F0",
        ivory: "#FFFFFF",
        sand: "#F4EBD9",
        ink: "#2B2620",
        charcoal: "#3D372F",
        line: "#EDE3D1",
        gold: {
          50: "#FBF6EA",
          100: "#F5EBD1",
          200: "#EBD8A9",
          300: "#DEBE77",
          400: "#CFA84E",
          500: "#BE9138",
          600: "#A5792C",
          700: "#856025",
          800: "#6E4F23",
          900: "#5E4421",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.28em",
      },
      boxShadow: {
        soft: "0 12px 40px -18px rgba(94, 68, 33, 0.28)",
        card: "0 20px 60px -30px rgba(94, 68, 33, 0.35)",
        goldglow: "0 18px 45px -20px rgba(190, 145, 56, 0.55)",
      },
      backgroundImage: {
        "gold-line":
          "linear-gradient(90deg, transparent, #CFA84E 20%, #BE9138 50%, #CFA84E 80%, transparent)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "ken-burns": {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.12)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "cta-pulse": {
          "0%,100%": {
            boxShadow:
              "0 14px 34px -12px rgba(133,96,37,0.6), 0 0 0 0 rgba(190,145,56,0.45)",
          },
          "50%": {
            boxShadow:
              "0 16px 38px -12px rgba(133,96,37,0.7), 0 0 0 12px rgba(190,145,56,0)",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-up": "fade-up 0.8s cubic-bezier(0.22,1,0.36,1) both",
        "fade-in": "fade-in 1s ease both",
        "ken-burns": "ken-burns 14s ease-out both",
        float: "float 5s ease-in-out infinite",
        "cta-pulse": "cta-pulse 2.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
