/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{vue,ts,tsx,js}"
  ],
  // 关闭 preflight 避免和 ElementUI 样式冲突
  corePlugins: {
    preflight: false,
  },
  theme: {
    extend: {
      colors: {
        law: {
          primary: '#2c3e50',
          secondary: '#3498db',
        }
      },
    },
  },
  plugins: [],
}