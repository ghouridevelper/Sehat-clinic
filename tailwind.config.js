/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F5F7F4",
        ink: "#10241F",
        primary: {
          DEFAULT: "#1F6F5C",
          dark: "#123D33",
          light: "#DCEBE6",
        },
        accent: {
          DEFAULT: "#FF6B45",
          dark: "#E1552F",
        },
        line: "#D9E2DC",
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Manrope'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      keyframes: {
        breathe: {
          "0%, 100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.4)", opacity: "0.6" },
        },
        dashmove: {
          to: { strokeDashoffset: "-24" },
        },
      },
      animation: {
        breathe: "breathe 2s ease-in-out infinite",
        dashmove: "dashmove 1.2s linear infinite",
      },
    },
  },
  plugins: [],
};
