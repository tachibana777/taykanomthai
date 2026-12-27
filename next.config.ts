import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Next.js would otherwise write its own AGENTS.md into the project
  agentRules: false,
  images: {
    // AVIF is about a quarter smaller than WebP. A browser that cannot show it gets WebP.
    formats: ['image/avif', 'image/webp'],
    // Only the widths this page needs: every width is made once, when the first visitor asks for it, and then kept.
    imageSizes: [96, 160, 256, 384, 512],
    deviceSizes: [640, 828, 1200],
    // A picture is kept for a day, so a new photo with the old name soon reaches everybody. While developing: one minute.
    minimumCacheTTL: process.env.NODE_ENV === 'development' ? 60 : 60 * 60 * 24,
  },
  experimental: {
    agentUpgrade: false,
    // Puts the CSS (9 KB) inside the page, so a phone with a slow connection shows the page one round trip earlier
    inlineCss: true,
  },
};

export default createNextIntlPlugin('./i18n/request.ts')(nextConfig);
