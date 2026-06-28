# Environment Variables

Standards for managing environment variables and secrets in Next.js 15.

---

## Naming Convention

```bash
# Server-only secrets — NEVER prefix with NEXT_PUBLIC_
DATABASE_URL=postgresql://user:password@localhost:5432/mydb
NEXTAUTH_SECRET=your-32-char-random-secret
STRIPE_SECRET_KEY=sk_live_...
RESEND_API_KEY=re_...

# Public values — safe to expose to the browser
NEXT_PUBLIC_APP_URL=https://app.example.com
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
```

---

## Type-safe Environment Access

Define a validated env module — never access `process.env` directly in application code.

```ts
// lib/env.ts
import { z } from "zod";

const serverEnvSchema = z.object({
  DATABASE_URL: z.string().url(),
  NEXTAUTH_SECRET: z.string().min(32),
  STRIPE_SECRET_KEY: z.string().startsWith("sk_"),
  NODE_ENV: z.enum(["development", "test", "production"]),
});

const clientEnvSchema = z.object({
  NEXT_PUBLIC_APP_URL: z.string().url(),
});

const serverEnv = serverEnvSchema.parse({
  DATABASE_URL: process.env.DATABASE_URL,
  NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET,
  STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY,
  NODE_ENV: process.env.NODE_ENV,
});

const clientEnv = clientEnvSchema.parse({
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
});

export { serverEnv, clientEnv };
```

```ts
// Usage — always import from lib/env, never process.env directly
import { serverEnv } from "@/lib/env";
const db = new Database(serverEnv.DATABASE_URL);
```

---

## .env Files

```
.env                  ← defaults committed to git (no secrets)
.env.local            ← local overrides — gitignored
.env.development      ← dev-specific, committed if safe
.env.production       ← production defaults, committed if safe
.env.test             ← test environment
```

`.env.local` is always loaded last and overrides all others. **Never commit it.**

```gitignore
# .gitignore
.env.local
.env.*.local
```

---

## .env Example File

Commit `.env.example` with all required keys but no real values.

```bash
# .env.example — commit this, never .env.local
DATABASE_URL=postgresql://localhost:5432/mydb
NEXTAUTH_SECRET=change-me-generate-with-openssl-rand-base64-32
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## Security Rules

```ts
// ❌ Never hardcode secrets
const stripe = new Stripe("sk_live_abc123");

// ❌ Never log environment variables
console.log(process.env.DATABASE_URL);

// ❌ Never access server env in Client Components
"use client";
const secret = process.env.NEXTAUTH_SECRET; // undefined in browser — but dangerous pattern

// ❌ Never expose secrets via NEXT_PUBLIC_
NEXT_PUBLIC_DATABASE_URL=postgresql://... // sent to every browser
```

---

## CI/CD Secrets

Store production secrets in:
- GitHub Actions → Repository Settings → Secrets and Variables
- Vercel → Project Settings → Environment Variables
- Never in `.env` files committed to git

```yaml
# .github/workflows/build.yml
- name: Build
  env:
    DATABASE_URL: ${{ secrets.DATABASE_URL }}
    NEXTAUTH_SECRET: ${{ secrets.NEXTAUTH_SECRET }}
  run: npm run build
```
