// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import rehypeMermaid from 'rehype-mermaid';

/** Lazy-load and async-decode every markdown image (they are plain <img> from /public). */
function rehypeLazyImages() {
  /** @param {{ type: string, tagName?: string, properties?: Record<string, unknown>, children?: unknown[] }} node */
  const visit = (node) => {
    if (node.type === 'element' && node.tagName === 'img') {
      node.properties = { loading: 'lazy', decoding: 'async', ...node.properties };
    }
    for (const child of node.children ?? []) visit(/** @type {typeof node} */ (child));
  };
  return visit;
}

// https://astro.build/config
export default defineConfig({
  site: 'https://builtby.win',
  output: 'static',
  trailingSlash: 'always',
  // Inline CSS into the HTML: no render-blocking stylesheet request.
  build: { inlineStylesheets: 'always' },
  // Prefetch internal links on hover/focus so navigation feels instant.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  // Self-hosted, preloaded JetBrains Mono: no Google Fonts round trips.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'JetBrains Mono',
      cssVariable: '--font-jetbrains-mono',
      weights: [400, 500, 600],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['Fira Code', 'SF Mono', 'Menlo', 'Monaco', 'Courier New', 'monospace'],
    },
  ],
  markdown: {
    // Footnote label as a visible <p class="footnotes-label"> (default is an sr-only <h2>, which would also land in the TOC).
    remarkRehype: {
      footnoteLabel: 'footnotes',
      footnoteLabelTagName: 'p',
      footnoteLabelProperties: { className: ['footnotes-label'] },
    },
    rehypePlugins: [
      rehypeLazyImages,
      [rehypeMermaid, { strategy: 'pre-mermaid' }]
    ],
    syntaxHighlight: {
      type: 'shiki',
      excludeLangs: ['mermaid'],
    },
  },
  integrations: [
    react(),
    mdx(),
    sitemap({
      filter: (page) => page !== 'https://builtby.win/',
      // Leaf sitemaps of subdomain sites on Cloudflare (an index can't nest another index).
      // classic-closet/maple-closet/dash serve none (SPA fallback/500); zerostack omitted:
      // its sitemap lists builtby.win URLs (its site config is wrong).
      customSitemaps: [
        'https://back2vibing.builtby.win/sitemap-0.xml',
        'https://maplem8.builtby.win/sitemap.xml',
      ],
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
