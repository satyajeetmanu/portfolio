import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { experience, profile } from './src/data/portfolio'

function escapeHtml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
}

const title = profile.name + ' | ' + profile.role
const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: experience.title,
  worksFor: { '@type': 'Organization', name: experience.company },
  sameAs: [profile.github, profile.linkedin],
}

export default defineConfig({
  cacheDir: 'node_modules/.vite-portfolio',
  plugins: [
    react(),
    {
      name: 'portfolio-metadata',
      transformIndexHtml(html) {
        return {
          html: html.replace('__TITLE__', () => escapeHtml(title)),
          tags: [
            { tag: 'meta', attrs: { name: 'description', content: profile.intro } },
            { tag: 'meta', attrs: { property: 'og:type', content: 'profile' } },
            { tag: 'meta', attrs: { property: 'og:title', content: title } },
            { tag: 'meta', attrs: { property: 'og:description', content: profile.intro } },
            { tag: 'link', attrs: { rel: 'preload', as: 'image', href: profile.photo } },
            {
              tag: 'script',
              attrs: { type: 'application/ld+json' },
              children: JSON.stringify(person).replaceAll('<', '\\u003c'),
            },
          ].map(tag => ({ ...tag, injectTo: 'head' as const })),
        }
      },
    },
  ],
})
