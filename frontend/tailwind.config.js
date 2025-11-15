const colors = require("tailwindcss/colors");

module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // ✅ Forces Tailwind to use RGB color space instead of OKLCH
        emerald: colors.emerald,
        gray: colors.gray,
        blue: colors.blue,
        purple: colors.purple,
        slate: colors.slate,
        indigo: colors.indigo,
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float-slow 8s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-20px) rotate(180deg)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px) scale(1)" },
          "50%": { transform: "translateY(-30px) scale(1.1)" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  corePlugins: {
    preflight: true,
  },
  future: {
    disableColorOpacityUtilitiesByDefault: false,
  },
  experimental: {
    optimizeUniversalDefaults: true,
  },
  plugins: [],
};
