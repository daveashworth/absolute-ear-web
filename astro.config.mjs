import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  site: 'https://larkstep.app',
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
  output: 'static',
})
