import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./styles/**/*.{css,scss}"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#1B7F79",
          secondary: "#F4A259",
          dark: "#0F4C48",
          light: "#E8F6F5"
        }
      },
      boxShadow: {
        card: "0 20px 50px rgba(15, 76, 72, 0.12)"
      },
      borderRadius: {
        "4xl": "2.5rem"
      }
    }
  },
  plugins: []
};

export default config;
