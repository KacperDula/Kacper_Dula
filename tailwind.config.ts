import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B1A1C",
        panel: "#102427",
        "panel-2": "#16302F",
        line: "#1E3639",
        "line-strong": "#3C4F4C",
        bone: "#E9F1F0",
        mist: "#B9CBC8",
        muted: "#9DB2AF",
        dim: "#5F7A77",
        coral: "#FF6F59",
        "coral-ink": "#3A0F08",
        "coral-tint": "#2A2321"
      },
      fontFamily: {
        sans: ['"Space Grotesk Variable"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"]
      },
      maxWidth: {
        site: "1264px"
      }
    }
  },
  plugins: []
};

export default config;
