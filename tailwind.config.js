/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0a0f18",
        surface: "#111827",
        "surface-raised": "#172033",
        "surface-hover": "#1e2a42",
        "border-subtle": "#1f293d",
        "border-strong": "#2e3f5e",
        accent: {
          DEFAULT: "#0284c7",
          hover: "#0369a1",
          light: "#38bdf8",
          subtle: "rgba(56, 189, 248, 0.12)",
        },
        risk: {
          safe: {
            text: "#34d399",
            bg: "rgba(16, 185, 129, 0.12)",
            border: "#059669",
            solid: "#10b981",
          },
          warning: {
            text: "#fbbf24",
            bg: "rgba(245, 158, 11, 0.12)",
            border: "#d97706",
            solid: "#f59e0b",
          },
          danger: {
            text: "#fb7185",
            bg: "rgba(244, 63, 94, 0.12)",
            border: "#e11d48",
            solid: "#f43f5e",
          }
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      }
    },
  },
  plugins: [],
}

