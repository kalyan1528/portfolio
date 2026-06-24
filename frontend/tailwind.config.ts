import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#05070d",
        foreground: "#f8fafc",
        muted: "#98a2b3",
        border: "rgba(148, 163, 184, 0.18)",
        gold: "#d6b56d",
        cyan: "#44d7c9",
        ink: "#08111f"
      },
      fontFamily: {
        sans: ["Inter", "Segoe UI", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "Segoe UI", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 60px rgba(68, 215, 201, 0.18)",
        gold: "0 0 60px rgba(214, 181, 109, 0.18)"
      }
    }
  },
  plugins: []
};

export default config;
