import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FFFDF2",
        brand: { DEFAULT: "#6D28F0", 600: "#5B1FD6", 500: "#7B3AF5", 400: "#9F6BFA", 100: "#EFE7FE", 50: "#F7F2FF" },
        ink: { DEFAULT: "#2B0F6B", 900: "#1E0A4F", 800: "#33127A", 700: "#431A8F" },
        sun: "#FFC83D",
        peach: "#FFA94D",
      },
      fontFamily: { sans: ["Figtree", "Poppins", "ui-sans-serif", "system-ui", "sans-serif"], display: ["Poppins", "Figtree", "ui-sans-serif", "system-ui", "sans-serif"] },
      boxShadow: { card: "0 10px 30px -12px rgba(67,26,143,.25)", glow: "0 0 60px rgba(123,58,245,.45)" },
      borderRadius: { xl2: "1.25rem" },
      keyframes: {
        marquee: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
        twinkle: { "0%,100%": { opacity: ".35", transform: "scale(.85) rotate(0)" }, "50%": { opacity: "1", transform: "scale(1.1) rotate(15deg)" } },
        floaty: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-10px)" } },
      },
      animation: { marquee: "marquee 40s linear infinite", twinkle: "twinkle 3s ease-in-out infinite", floaty: "floaty 6s ease-in-out infinite" },
    },
  },
  plugins: [],
};
export default config;
