import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0f172a',
          dark: '#020617',
        },
        secondary: {
          DEFAULT: '#1e293b',
          light: '#334155',
        },
        accent: {
          DEFAULT: '#2563eb',
          dark: '#1d4ed8',
          light: '#3b82f6',
        },
        background: {
          DEFAULT: '#f8fafc',
          dark: '#f1f5f9',
        },
        // New navbar/sidebar colors
        nav: {
          DEFAULT: '#0f766e', // Dark teal
          dark: '#115e59',    // Darker teal
          light: '#14b8a6',   // Teal-400
        },
        sidebar: {
          DEFAULT: '#134e4a', // Deep teal
          dark: '#0f3730',    // Darker
          light: '#0d9488',   // Lighter teal
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;
