import { fileURLToPath } from 'node:url'

export default {
  plugins: {
    // explicit path so it also works when Vite is started from another folder
    tailwindcss: { config: fileURLToPath(new URL('./tailwind.config.js', import.meta.url)) },
    autoprefixer: {},
  },
}
