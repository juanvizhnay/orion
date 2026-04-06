/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
      colors: {
        space: {
          900: '#0B0D17', // Deep space blue/black
          800: '#151932',
          accent: '#D0D6F9', // Light blueish white
          highlight: '#383B4B'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      }
    },
	},
	plugins: [],
}
