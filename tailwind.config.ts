import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        b3: {
          red: "var(--b3-red)",
          "red-deep": "var(--b3-red-deep)",
          ink: "var(--b3-ink)",
          muted: "var(--b3-muted)",
          line: "var(--b3-line)",
          ground: "var(--b3-ground)",
          paper: "var(--b3-paper)",
          ok: "var(--b3-ok)",
        },
      },
      fontFamily: {
        sans: ["var(--font-ibm-plex-arabic)", "sans-serif"],
        display: ["var(--font-almarai)", "sans-serif"],
      },
      borderRadius: {
        card: "14px",
        control: "10px",
        chip: "8px",
        sheet: "20px",
      },
      fontSize: {
        caption: ["12px", { lineHeight: "1.5" }],
        meta: ["14px", { lineHeight: "1.6" }],
        body: ["16px", { lineHeight: "1.7" }],
        "card-title": ["20px", { lineHeight: "1.35" }],
        section: ["26px", { lineHeight: "1.25" }],
        hero: ["34px", { lineHeight: "1.25" }],
      },
    },
  },
  plugins: [],
};

export default config;
