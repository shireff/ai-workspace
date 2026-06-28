# Next.js Config Reference

Production-ready `next.config.ts` for a Next.js 15 project.

---

## next.config.ts

```ts
import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-XSS-Protection", value: "1; mode=block" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  // Strict mode catches double-render bugs in development
  reactStrictMode: true,

  // Apply security headers on all routes
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },

  images: {
    // List trusted external image domains
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.example.com",
      },
    ],
    // Prefer modern formats
    formats: ["image/avif", "image/webp"],
  },

  // Redirect trailing slashes
  trailingSlash: false,

  // Enable experimental features as needed
  experimental: {
    // typedRoutes: true,  // enables typed href in <Link>
  },
};

export default nextConfig;
```

---

## .env.local structure

```
# Server-only secrets (never NEXT_PUBLIC_ prefix)
DATABASE_URL=postgresql://...
NEXTAUTH_SECRET=...
STRIPE_SECRET_KEY=sk_live_...

# Public values (safe to expose to the browser)
NEXT_PUBLIC_APP_URL=https://app.example.com
NEXT_PUBLIC_API_URL=https://api.example.com
```
