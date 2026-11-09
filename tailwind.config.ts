import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef6ff",
          100: "#d9eaff",
          500: "#1f6feb",
          600: "#1858c4",
          700: "#13469c",
          900: "#0b2550",
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
