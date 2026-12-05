// @ts-check
import { defineConfig } from 'astro/config';

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
  site: 'https://themproject.ai',
  // le pagine restano statiche; solo le API della Wish Room girano su Vercel (prerender = false)
  adapter: vercel(),
  integrations: [mdx(), sitemap()],
  redirects: {
    // Il blog esiste solo in italiano: la rotta EN rimanda al blog IT
    '/en/blog': '/blog',
    // Secret Languages si chiamava tarocchi-cabalistici: i QR stampati sulle carte portano ai vecchi indirizzi
    '/arte/tarocchi-cabalistici': '/arte/secret-languages',
    '/arte/tarocchi-cabalistici/[slug]': '/arte/secret-languages/[slug]',
    '/en/arte/tarocchi-cabalistici': '/en/arte/secret-languages',
    '/en/arte/tarocchi-cabalistici/[slug]': '/en/arte/secret-languages/[slug]',
  },
  i18n: {
    defaultLocale: 'it',
    locales: ['it', 'en'],
    routing: { prefixDefaultLocale: false }, // IT su /, EN su /en/
  },
});
