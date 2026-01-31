/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {},
  },
  plugins: [],
  safelist: [
    "bg-blue-600",
    "bg-gray-800",
    "border-blue-400",
    "border-gray-700",
    "border-2",
    "shadow-md",
    "shadow-blue-500/30",
  ],
};
