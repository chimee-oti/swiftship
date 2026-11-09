import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Road asphalt: text, dark sections, primary buttons
        ink: { DEFAULT: "#1F2329", soft: "#4A515C", mute: "#737A85" },
        // Signal yellow: the one loud colour (cargo labels, hazard markings)
        signal: { DEFAULT: "#F5B800", deep: "#D69F00", pale: "#FFF3C4" },
        // Page and surface
        paper: "#F3F4F1",
        line: "#D8DBD5",
        // Delivered / success
        go: "#1E7A4C",
        // Admin panel uses `brand`, mapped onto the same palette
        brand: {
          50: "#F3F4F1",
          100: "#E4E6E9",
          500: "#1F2329",
          600: "#2E343C",
          700: "#3A414B",
          900: "#1F2329",
        },
      },
      fontFamily: {
        sans: ['"Archivo Variable"', "system-ui", "sans-serif"],
      },
      maxWidth: { prose: "68ch" },
    },
  },
  plugins: [],
} satisfies Config;
