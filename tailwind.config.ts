import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F8F5F0",
        paper2: "#F1ECE3",
        card: "#FDFBF7",
        ink: "#1B1A17",
        graphite: "#0E1116",
        muted: "#5E5A50",
        line: "#E4DFD5",
        orange: { DEFAULT: "#FF5A1F", deep: "#E8501A" },
      },
      fontFamily: {
        display: ['"Playfair Display Variable"', "Georgia", "serif"],
        body: ['"Outfit Variable"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono Variable"', "ui-monospace", "monospace"],
        script: ['"Cormorant Garamond Variable"', "Georgia", "serif"],
      },
      maxWidth: { shell: "1280px" },
      keyframes: {
        marquee: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
        pulseDot: { "0%,100%": { opacity: "1", transform: "scale(1)" }, "50%": { opacity: ".35", transform: "scale(.7)" } },
      },
      animation: {
        marquee: "marquee 48s linear infinite",
        pulseDot: "pulseDot 1.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
