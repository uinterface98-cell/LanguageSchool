/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "surface-container-high": "#eae7e7",
        "surface-tint": "#4f38f8",
        "outline-variant": "#c8c4d9",
        "on-background": "#1b1c1c",
        "surface-container": "#f0eded",
        "secondary": "#a92088",
        "on-primary-fixed-variant": "#3500e2",
        "error": "#ba1a1a",
        "surface-bright": "#fcf9f8",
        "primary-container": "#5641ff",
        "outline": "#777588",
        "on-surface": "#1b1c1c",
        "on-primary-container": "#e4e0ff",
        "tertiary": "#294f77",
        "inverse-on-surface": "#f3f0ef",
        "on-tertiary-fixed": "#001d37",
        "on-tertiary": "#ffffff",
        "surface": "#fcf9f8",
        "error-container": "#ffdad6",
        "secondary-container": "#ff6cd2",
        "secondary-fixed": "#ffd8ec",
        "primary-fixed": "#e3dfff",
        "on-primary": "#ffffff",
        "surface-dim": "#dcd9d9",
        "on-tertiary-container": "#d2e4ff",
        "on-secondary": "#ffffff",
        "surface-container-highest": "#e4e2e1",
        "surface-container-low": "#f6f3f2",
        "primary-fixed-dim": "#c4c0ff",
        "surface-variant": "#e4e2e1",
        "tertiary-container": "#436790",
        "on-secondary-fixed": "#3b002e",
        "surface-container-lowest": "#ffffff",
        "on-error": "#ffffff",
        "secondary-fixed-dim": "#ffaedf",
        "on-secondary-container": "#700058",
        "on-primary-fixed": "#130068",
        "tertiary-fixed": "#d2e4ff",
        "primary": "#3c17e8",
        "inverse-surface": "#303030",
        "on-error-container": "#93000a",
        "on-surface-variant": "#464556",
        "tertiary-fixed-dim": "#a5c9f8",
        "on-tertiary-fixed-variant": "#224970",
        "background": "#fcf9f8",
        "on-secondary-fixed-variant": "#87006b",
        "inverse-primary": "#c4c0ff"
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px"
      },
      spacing: {
        gutter: "24px",
        base: "8px",
        lg: "48px",
        "margin-mobile": "16px",
        md: "24px",
        xl: "80px",
        sm: "12px",
        "margin-desktop": "64px",
        xs: "4px"
      },
      fontFamily: {
        "headline-lg-mobile": ["Satoshi"],
        "body-lg": ["Satoshi"],
        "body-md": ["Satoshi"],
        "headline-lg": ["Satoshi"],
        "label-sm": ["Satoshi"],
        "label-md": ["Satoshi"],
        "headline-md": ["Satoshi"],
        "headline-xl": ["Satoshi"]
      },
      fontSize: {
        "headline-lg-mobile": ["28px", { lineHeight: "1.25", fontWeight: "700" }],
        "body-lg": ["18px", { lineHeight: "1.6", fontWeight: "400" }],
        "body-md": ["16px", { lineHeight: "1.5", fontWeight: "400" }],
        "headline-lg": ["32px", { lineHeight: "1.25", fontWeight: "700" }],
        "label-sm": ["12px", { lineHeight: "1", fontWeight: "600" }],
        "label-md": ["14px", { lineHeight: "1", letterSpacing: "0.05em", fontWeight: "500" }],
        "headline-md": ["24px", { lineHeight: "1.3", fontWeight: "600" }],
        "headline-xl": ["48px", { lineHeight: "1.2", letterSpacing: "-0.02em", fontWeight: "700" }]
      }
    }
  },
  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/container-queries")
  ]
};
