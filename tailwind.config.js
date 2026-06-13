/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#0B0F14",
          light: "#FAFAF8",
        },
        panel: {
          DEFAULT: "#101720",
          light: "#FFFFFF",
        },
        border: {
          DEFAULT: "#1C2A35",
          light: "#E4E4E0",
        },
        ink: {
          DEFAULT: "#E8EDF2",
          light: "#13201E",
        },
        muted: {
          DEFAULT: "#7E97A8",
          light: "#5A6B6A",
        },
        signal: "#5EEAD4",
        warn: "#F4A261",
      },
      fontFamily: {
        display: ["var(--font-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(94,234,212,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(94,234,212,0.06) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "32px 32px",
      },
      animation: {
        blink: "blink 1s steps(2, start) infinite",
        "fade-up": "fadeUp 0.6s ease-out forwards",
        scan: "scan 8s linear infinite",
      },
      keyframes: {
        blink: { "50%": { opacity: "0" } },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scan: {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "0 32px" },
        },
      },
    },
  },
  plugins: [],
};
