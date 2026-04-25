import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      borderRadius: {
        lg: "1rem",
        xl: "1.25rem",
        '2xl': "1.5rem"
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: "hsl(var(--card))",
        muted: "hsl(var(--muted))",
        border: "hsl(var(--border))",
        accent: "hsl(var(--accent))"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" }
        },
        glow: {
          "0%,100%": { boxShadow: "0 0 0px rgba(56, 189, 248, 0.3)" },
          "50%": { boxShadow: "0 0 25px rgba(56, 189, 248, 0.45)" }
        }
      },
      animation: {
        float: "float 4s ease-in-out infinite",
        glow: "glow 3.4s ease-in-out infinite"
      },
      fontFamily: {
        sans: ["IBM Plex Sans", "ui-sans-serif", "system-ui"],
        display: ["Space Grotesk", "ui-sans-serif", "system-ui"]
      }
    }
  },
  plugins: [require("tailwindcss-animate")]
};

export default config;
