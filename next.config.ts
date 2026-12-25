import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Next.js would otherwise write its own AGENTS.md into the project
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default createNextIntlPlugin('./i18n/request.ts')(nextConfig);
