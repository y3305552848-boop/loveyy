/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Warm, restrained "paper letter" palette
        cream: "#FBF6F0", // warm white background
        paper: "#FFFCF8", // card / letter paper
        blush: "#F4E2DC", // soft pink
        rose: "#C9817B", // dusty rose accent
        "rose-deep": "#A9655F", // deeper rose for hover
        "rose-soft": "#E9C9C2", // light rose
        sky: "#C6D6DF", // faint blue
        "sky-soft": "#E2EAEF",
        ink: "#332C29", // dark gray-black text
        "ink-soft": "#6F635D", // muted text
        "ink-faint": "#9C8F88", // very muted
        line: "#EADDD4", // hairline borders
      },
      fontFamily: {
        // Body (Chinese-first)
        sans: [
          '"PingFang SC"',
          '"Microsoft YaHei"',
          "system-ui",
          "sans-serif",
        ],
        // Headings (serif, hand-written letter feel)
        serif: [
          '"Noto Serif SC"',
          '"Songti SC"',
          '"SimSun"',
          "serif",
        ],
        // Dates / numbers (film / editorial)
        num: ['Georgia', '"Times New Roman"', "serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(120, 80, 70, 0.16)",
        card: "0 18px 50px -22px rgba(120, 80, 70, 0.22)",
        note: "0 8px 24px -10px rgba(120, 80, 70, 0.20)",
        glow: "0 0 0 1px rgba(201,129,123,0.12), 0 20px 60px -24px rgba(201,129,123,0.35)",
      },
      borderRadius: {
        xl2: "1.5rem",
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        ripple: {
          "0%": { transform: "scale(1)", opacity: "0.5" },
          "100%": { transform: "scale(2.4)", opacity: "0" },
        },
        spinslow: {
          to: { transform: "rotate(360deg)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
      },
      animation: {
        floaty: "floaty 6s ease-in-out infinite",
        ripple: "ripple 2.4s ease-out infinite",
        spinslow: "spinslow 9s linear infinite",
        shimmer: "shimmer 6s linear infinite",
      },
    },
  },
  plugins: [],
};
