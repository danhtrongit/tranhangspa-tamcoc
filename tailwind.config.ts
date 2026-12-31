import type { Config } from "tailwindcss";

// Colours are sampled from the real spa: turmeric walls, red rug, leather sofas.
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", sm: "1.5rem", lg: "2rem" },
      screens: { "2xl": "1140px" },
    },
    extend: {
      colors: {
        ink: "#241A14", // leather brown-black, all body text
        soft: "#5F5249", // secondary text (7:1 on white)
        line: "#E6DFD3", // hairlines, input borders
        shell: "#FAF7F1", // quiet section background
        sun: { DEFAULT: "#FFC72C", light: "#FFF1C4", deep: "#8A5A00" }, // walls
        rug: { DEFAULT: "#A81C26", dark: "#861019", light: "#FBECEC" }, // primary action
        leaf: { DEFAULT: "#0F7B41", dark: "#0A5E31", light: "#E6F4EC" }, // WhatsApp / open / success
      },
      fontFamily: { sans: ["var(--font-sans)", "system-ui", "sans-serif"] },
      borderRadius: { card: "14px", ctl: "10px" },
      boxShadow: { bar: "0 -4px 20px rgba(36,26,20,0.10)", pop: "0 16px 48px rgba(36,26,20,0.22)" },
    },
  },
  plugins: [],
};

export default config;
