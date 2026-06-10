import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        coal: "#0B0908",
        graphite: "#14110F",
        graphite2: "#1F1A16",
        cream: "#F7EFE3",
        cream2: "#EFE3D0",
        ember: { DEFAULT: "#FF5A1F", deep: "#E8410E" },
        amber: "#FFB020",
        smoke: "#A89C8E",
        line: "#2B231D",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      fontWeight: {
        400: "400",
        500: "500",
        600: "600",
        700: "700",
        800: "800",
      },
      boxShadow: {
        ember: "0 20px 60px rgba(255,90,31,0.35)",
        soft: "0 30px 80px rgba(0,0,0,0.45)",
      },
    },
  },
  plugins: [],
};

export default config;
