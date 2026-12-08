import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { ink: "#172554", brand: "#3157D5", mist: "#F4F7FC" }, boxShadow: { soft: "0 12px 35px rgba(31,52,100,.08)" } } },
  plugins: []
};
export default config;
