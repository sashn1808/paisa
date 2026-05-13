/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      colors: {
        coral:   { DEFAULT: '#F4845F', light: '#FEF3EE', border: '#FAC4AE', icon: '#FDDDD0', dark: '#D4603A' },
        forest:  { DEFAULT: '#2E9E72', light: '#EBF8F2', border: '#9ADFC2', icon: '#C5F0DC', dark: '#1F7A56' },
        blue:    { DEFAULT: '#5B8FE8', light: '#EEF3FD', border: '#AABFF5', icon: '#D0DCFA', dark: '#3468C8' },
        violet:  { DEFAULT: '#9B6FDB', light: '#F4EFFC', border: '#C9ADEF', icon: '#E4D8F8', dark: '#7440C0' },
        rose:    { DEFAULT: '#E85B7A', light: '#FDEEF2', border: '#F5AABC', icon: '#FAD0DC', dark: '#C43060' },
        teal:    { DEFAULT: '#10A8B8', light: '#EAF8FA', border: '#88D8E0', icon: '#C0ECF0', dark: '#097A86' },
        amber:   { DEFAULT: '#E8A030', light: '#FDF5E8', border: '#F0CC88', icon: '#FAE8C0', dark: '#C07818' },
        stone:   { DEFAULT: '#A0A0A0', light: '#F4F4F4', border: '#D0D0D0', icon: '#E8E8E8', dark: '#606060' },
        ink:     '#1A1612',
        parchment: '#F7F4EF',
        gold:    '#B4A064',
      },
    },
  },
  plugins: [],
}
