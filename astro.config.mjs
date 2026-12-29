import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Alpine Squad's marketing site — umbrella for every app we ship.
// One repo, one Vercel deploy, file-based routes per app.
//
// SEO is the headline feature here. Astro outputs static HTML, zero JS by
// default, with sitemap + robots + structured data per page. Lighthouse
// targets: 100/100/100/100.
// Privacy, terms and support pages live in src/legal/<app>/ and are served by
// src/pages/[app]/[doc].astro. Apps already on people's phones open the old
// sedricbenson.github.io/disclosures addresses, so those must keep working too.
const redirects = {
  '/bibleblitz': '/bible-blitz',
  '/spelly/support': '/support',
  '/musicquest/support': '/support',
  '/scratchy/support': '/support',
  '/bible-blitz/support': '/support',
  '/pianotune/support': '/support',
  // Moves to src/legal/ once its Canadian data wording is settled.
  '/current-charts/terms': 'https://sedricbenson.github.io/disclosures/currentcharts/terms.html',
};

export default defineConfig({
  site: 'https://alpinesquad.com',
  output: 'static',
  redirects,
  integrations: [
    sitemap({
      changefreq: 'monthly',
      lastmod: new Date(),
      serialize(item) {
        const path = new URL(item.url).pathname;
        const liveApps = [
          '/spelly/',
          '/bible-blitz/',
          '/hamcram/',
          '/musicquest/',
          '/scratchy/',
          '/glide/',
          '/untangle-dots/',
          '/current-charts/',
        ];
        const comingSoon = ['/pianotune/', '/word-trap/', '/switch/'];
        if (path === '/') item.priority = 1.0;
        else if (liveApps.includes(path)) item.priority = 0.9;
        else if (comingSoon.includes(path)) item.priority = 0.8;
        else item.priority = 0.7;
        return item;
      },
    }),
  ],
  build: {
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
});
