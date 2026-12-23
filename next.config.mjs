import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  // This app is mounted under plrl.host/docs as a Next.js "zone" next to the
  // marketing site (a separate deployment). assetPrefix keeps every static
  // asset under /docs/_next/... too, so the main site's single rewrite rule
  // for /docs/:path* also covers them. See:
  // node_modules/next/dist/docs/01-app/02-guides/multi-zones.md
  assetPrefix: '/docs',
  async redirects() {
    // Visiting this app's own domain directly (previews, the Vercel-assigned
    // URL) should still land on the docs, not a blank "/".
    return [
      {
        source: '/',
        destination: '/docs',
        permanent: false,
      },
      // Pages of the earlier docs, kept alive for old links and search results.
      ...[
        ['/docs/usage', '/docs/apps/terminal'],
        ['/docs/usage/sessions', '/docs/rooms/history'],
        ['/docs/usage/sharing', '/docs/self-hosting'],
        ['/docs/usage/permissions', '/docs/rooms/approvals'],
        ['/docs/teams', '/docs/workspaces'],
        ['/docs/teams/access', '/docs/rooms/letting-people-in'],
        ['/docs/teams/presence', '/docs/workspaces'],
        ['/docs/teams/briefings', '/docs/rooms/working-together'],
        ['/docs/configuration', '/docs/agents'],
        ['/docs/configuration/models', '/docs/agents'],
        ['/docs/plugins', '/docs/agents/plugins'],
        ['/docs/plugins/hooks', '/docs/agents/plugins/hooks'],
        ['/docs/mcp', '/docs/agents/mcp'],
        ['/docs/mcp/context-bridge', '/docs/rooms/history'],
        ['/docs/skills', '/docs/agents/skills'],
        ['/docs/sub-agents', '/docs/agents/sub-agents'],
        ['/docs/reference', '/docs/reference/commands'],
        ['/docs/self-hosting/relay', '/docs/self-hosting'],
      ].map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
};

export default withMDX(config);
