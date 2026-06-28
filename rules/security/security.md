# Security Rules

## Input Validation

Validate every input on the server. Client-side validation is UX only.

```ts
// ✅ Zod schema on Server Action
"use server";
const schema = z.object({
  name: z.string().min(1).max(100),
  email: z.string().email(),
});

export async function createUser(formData: FormData) {
  const result = schema.safeParse(Object.fromEntries(formData));
  if (!result.success) {
    return { error: result.error.flatten() };
  }
  await db.user.create({ data: result.data });
}
```

## XSS Prevention

```tsx
// ✅ React escapes by default — never bypass
<p>{userContent}</p>

// ❌ Never use dangerouslySetInnerHTML with unvalidated input
<div dangerouslySetInnerHTML={{ __html: userContent }} />

// ✅ If HTML rendering is required, sanitize first
import DOMPurify from "dompurify";
<div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(userContent) }} />
```

## Environment Variables

```ts
// ✅ Server-only secrets — never prefix with NEXT_PUBLIC_
STRIPE_SECRET_KEY=sk_live_...
DATABASE_URL=postgresql://...

// ✅ Public values — safe to expose
NEXT_PUBLIC_API_URL=https://api.example.com

// ❌ Never hardcode secrets
const apiKey = "sk_live_abc123";

// ❌ Never log secrets
console.log(process.env.STRIPE_SECRET_KEY);
```

## Authentication

```ts
// ✅ Verify session on every protected Server Action / Route Handler
export async function deletePost(id: string) {
  const session = await getServerSession();
  if (!session) throw new Error("Unauthorized");
  if (session.user.role !== "admin") throw new Error("Forbidden");
  await db.post.delete({ where: { id } });
}
```

## CSRF

- Server Actions are CSRF-protected by Next.js by default.
- Route Handlers performing mutations must verify `Origin` header or use tokens.

## Headers

```ts
// next.config.ts — security headers
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];
```

## Forbidden

```ts
// ❌ Returning raw database errors to the client
catch (err) { return { error: err.message }; }

// ❌ Trusting client-provided user IDs for ownership checks
await db.post.delete({ where: { id: params.id } }); // who owns this?

// ❌ Storing tokens in localStorage
localStorage.setItem("token", jwt);
```
