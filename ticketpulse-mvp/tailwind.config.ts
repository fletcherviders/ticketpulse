
import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./app/**/*.{ts,tsx}','./components/**/*.{ts,tsx}','./pages/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['ui-sans-serif','system-ui','Inter','-apple-system','Segoe UI','Roboto','Helvetica','Arial','sans-serif'] },
      colors: {
        brand: {
          500: '#0ea5e9',
          600: '#14b8a6'
        }
      },
      boxShadow: { soft: '0 10px 30px rgba(2,6,23,0.08)' }
    }
  },
  plugins: []
}
export default config
