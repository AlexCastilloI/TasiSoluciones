
import type { Config } from 'tailwindcss'
const config: Config = {
  content: ["./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { brandBlue:"#003399", brandWine:"#800000" }
    }
  },
  plugins: []
}
export default config
