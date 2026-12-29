import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { profile } from './src/data/portfolio'

function escapeHtml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'portfolio-metadata',
      transformIndexHtml(html) {
        return html
          .replace('__TITLE__', escapeHtml(profile.name + ' | ' + profile.role))
          .replace('__DESCRIPTION__', escapeHtml(profile.intro))
      },
    },
  ],
})
