module.exports = {
  content: ["./src/**/*.{html,js,ts,jsx,tsx}"],
  corePlugins: { preflight: true },
  theme: {
    extend: {
      colors: {
        "primitives-color-gray-500": "var(--primitives-color-gray-500)",
        "primitives-color-surface-100": "var(--primitives-color-surface-100)",
        "primitives-color-surface-200": "var(--primitives-color-surface-200)",
        "semantic-color-backdrop-heavy": "var(--semantic-color-backdrop-heavy)",
        "semantic-color-bg-floor": "var(--semantic-color-bg-floor)",
        "semantic-color-brand-primary": "var(--semantic-color-brand-primary)",
        "semantic-color-surface-default":
          "var(--semantic-color-surface-default)",
        "semantic-color-surface-selected":
          "var(--semantic-color-surface-selected)",
        "semantic-color-text-primary": "var(--semantic-color-text-primary)",
        "semantic-color-text-secondary": "var(--semantic-color-text-secondary)",
      },
      fontFamily: {
        "text-body-lg": "var(--text-body-lg-font-family)",
        "text-body-md": "var(--text-body-md-font-family)",
        "text-title-lg": "var(--text-title-lg-font-family)",
      },
    },
  },
  plugins: [],
};
