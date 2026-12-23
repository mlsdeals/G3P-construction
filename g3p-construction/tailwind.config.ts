import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#050505",
        carbon: { DEFAULT: "#101113", 2: "#16181B" },
        gold: { dark: "#9C7B45", DEFAULT: "#C8A56A", light: "#E6CC8F" },
        chrome: "#F4F5F6",
        ivory: "#EFE8DE",
        silver: "#C5C9CE",
        muted: "#A4A9AF",
        brushed: "#777D84",
        danger: "#F0A39B",
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["var(--font-space-grotesk)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-space-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        display: "-0.03em",
        mono: "0.18em",
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(180deg, #E6CC8F 0%, #C8A56A 52%, #9C7B45 100%)",
        "gold-text": "linear-gradient(100deg, #E6CC8F 0%, #C8A56A 55%, #9C7B45 100%)",
      },
      maxWidth: {
        container: "1280px",
      },
    },
  },
  plugins: [],
};
export default config;
