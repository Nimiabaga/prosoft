import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#A41D1D",
        accent: "#4A1D53"
      },
      fontFamily: {
        sans: ["var(--font-roboto)", "ui-sans-serif", "system-ui"]
      },
      boxShadow: {
        insetThin: "inset 0 0 0 1px rgba(255,255,255,0.45)"
      }
    }
  },
  plugins: []
};
export default config;
