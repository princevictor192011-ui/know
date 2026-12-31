import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: {
    colors: {
      ink: "#101426",
      violet: { 50:"#f4f1ff",100:"#eae5ff",500:"#7965e8",600:"#6853d6",700:"#5642bc" }
    },
    boxShadow: { soft: "0 12px 40px rgba(28, 24, 66, .08)" }
  }},
  plugins: []
};
export default config;
