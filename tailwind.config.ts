import type { Config } from "tailwindcss";

const channel = (name: string) => `rgb(var(--${name}-c) / <alpha-value>)`;

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  // The sites have their own .container (base.css); the built-in one would win.
  corePlugins: { container: false },
  theme: {
    // Timings are tokens. There is no numeric scale to hardcode from.
    transitionDuration: {
      DEFAULT: "var(--dur-quick)",
      instant: "var(--dur-instant)",
      quick: "var(--dur-quick)",
      base: "var(--dur-base)",
      slow: "var(--dur-slow)",
      cinema: "var(--dur-cinema)",
    },
    transitionTimingFunction: {
      DEFAULT: "var(--ease-out)",
      out: "var(--ease-out)",
      "in-out": "var(--ease-in-out)",
      spring: "var(--spring-hover)",
    },
    extend: {
      colors: {
        ink: channel("ink"),
        muted: channel("muted"),
        faint: channel("faint"),
        bg: channel("bg"),
        surface: channel("surface"),
        "surface-2": channel("surface-2"),
        seal: channel("seal"),
        line: "rgb(var(--line-c) / calc(var(--line-a) * <alpha-value>))",
        "line-strong": "rgb(var(--line-c) / calc(var(--line-strong-a) * <alpha-value>))",
      },
      fontFamily: {
        sans: ["var(--font-body)", "Helvetica Neue", "Arial", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
} satisfies Config;
