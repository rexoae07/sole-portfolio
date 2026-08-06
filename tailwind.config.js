/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#050505",
          900: "#0b0b0b",
          800: "#121212",
          700: "#1c1c1c",
        },
        fog: {
          100: "#f7f7f5",
          300: "#b4b4b0",
          500: "#84847f",
          700: "#525250",
        },
      },
      fontFamily: {
        display: ["'General Sans'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.05em",
      },
      boxShadow: {
        glow: "0 0 80px rgba(255,255,255,0.07)",
        edge: "0 0 0 1px rgba(255,255,255,0.08)",
      },
      keyframes: {
        grain: {
          "0%, 100%": { transform: "translate(0,0)" },
          "10%": { transform: "translate(-1%,-2%)" },
          "20%": { transform: "translate(2%,1%)" },
          "30%": { transform: "translate(-2%,3%)" },
          "40%": { transform: "translate(3%,-1%)" },
          "50%": { transform: "translate(-1%,2%)" },
          "60%": { transform: "translate(2%,-3%)" },
          "70%": { transform: "translate(-3%,1%)" },
          "80%": { transform: "translate(1%,-2%)" },
          "90%": { transform: "translate(-2%,-1%)" },
        },
        particle: {
          "0%": { transform: "translateY(0)", opacity: "0" },
          "10%": { opacity: "0.5" },
          "90%": { opacity: "0.5" },
          "100%": { transform: "translateY(-110vh)", opacity: "0" },
        },
      },
      animation: {
        grain: "grain 8s steps(10) infinite",
        particle: "particle linear infinite",
      },
    },
  },
  plugins: [],
};
