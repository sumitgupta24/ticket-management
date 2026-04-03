/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'cream': '#faf7f2',
        'muted-green': '#a8b8a0',
        'light-gray': '#f3f1ed',
      },
    },
  },
  plugins: [],
};
