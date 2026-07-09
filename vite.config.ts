import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { buildHeroImageUrl } from './src/app/lib/heroImage'

const SANITY_PROJECT_ID = 'ivha5gu1'
const SANITY_DATASET = 'production'
const SANITY_API_VERSION = '2026-05-15'

function figmaAssetResolver() {
  return {
    name: 'figma-asset-resolver',
    resolveId(id) {
      if (id.startsWith('figma:asset/')) {
        const filename = id.replace('figma:asset/', '')
        return path.resolve(__dirname, 'src/assets', filename)
      }
    },
  }
}

/**
 * Fetches the current hero image URL from Sanity at build/dev-server start and
 * injects a <link rel="preload"> into index.html. This makes the browser start
 * downloading the hero image before any JS runs — eliminating hero flicker.
 */
function sanityHeroPreload() {
  let heroUrl: string | null = null

  async function loadHeroUrl() {
    try {
      const query = encodeURIComponent(
        '*[_type == "siteSettings"][0].heroImage.asset._ref'
      )
      const endpoint =
        `https://${SANITY_PROJECT_ID}.apicdn.sanity.io/v${SANITY_API_VERSION}` +
        `/data/query/${SANITY_DATASET}?query=${query}`
      const res = await fetch(endpoint)
      const json = await res.json()
      const ref: string | undefined = json?.result
      if (ref) heroUrl = buildHeroImageUrl(ref, 2400, 1400)
    } catch {
      // No network / not published yet — skip preload, crossfade still works
      heroUrl = null
    }
  }

  return {
    name: 'sanity-hero-preload',
    async buildStart() {
      await loadHeroUrl()
    },
    transformIndexHtml: {
      order: 'pre' as const,
      async handler(html: string) {
        if (!heroUrl) await loadHeroUrl()
        if (!heroUrl) return html
        return {
          html,
          tags: [
            {
              tag: 'link',
              attrs: {
                rel: 'preload',
                as: 'image',
                href: heroUrl,
                fetchpriority: 'high',
              },
              injectTo: 'head' as const,
            },
          ],
        }
      },
    },
  }
}

export default defineConfig({
  plugins: [
    figmaAssetResolver(),
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
    sanityHeroPreload(),
  ],
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
    },
  },

  // File types to support raw imports. Never add .css, .tsx, or .ts files to this.
  assetsInclude: ['**/*.svg', '**/*.csv'],
})
