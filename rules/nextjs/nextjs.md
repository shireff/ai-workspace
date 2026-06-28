# Next.js Rules

## App Router — Required

Always use App Router. Never use Pages Router for new code.

```
app/
├── layout.tsx        ← Root layout (Server Component)
├── page.tsx          ← Root page (Server Component by default)
├── loading.tsx       ← Suspense fallback
├── error.tsx         ← Error boundary ("use client" required)
├── not-found.tsx     ← 404 handler
└── (feature)/
    ├── layout.tsx
    └── page.tsx
```

## Server vs Client Components

```tsx
// ✅ Server Component (default) — no directive needed
// Fetches data, renders HTML, zero JS sent to client
export default async function UserPage({ params }: { params: { id: string } }) {
  const user = await fetchUser(params.id);
  return <UserProfile user={user} />;
}

// ✅ Client Component — only when needed
"use client";
// Required for: useState, useEffect, onClick, browser APIs, TanStack Query
export function UserActions({ userId }: { userId: string }) {
  const [open, setOpen] = useState(false);
  return <button onClick={() => setOpen(true)}>Edit</button>;
}
```

## Data Fetching

```tsx
// ✅ Server Component — fetch directly, no useEffect
async function ProductPage({ params }: { params: { id: string } }) {
  const product = await db.product.findUnique({ where: { id: params.id } });
  if (!product) notFound();
  return <ProductDetail product={product} />;
}

// ✅ Server Action — mutations from Server or Client
"use server";
export async function updateUser(formData: FormData) {
  const data = userUpdateSchema.parse(Object.fromEntries(formData));
  await db.user.update({ where: { id: data.id }, data });
  revalidatePath("/users");
}
```

## Metadata

```tsx
// ✅ Static metadata
export const metadata: Metadata = {
  title: "Page Title",
  description: "Page description",
};

// ✅ Dynamic metadata
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await fetchProduct(params.id);
  return { title: product.name, description: product.description };
}
```

## Forbidden

```tsx
// ❌ useEffect for data fetching in Next.js
useEffect(() => { fetch("/api/user").then(...) }, []);

// ❌ Client Component at the top — push "use client" down the tree
"use client";
export default function Page() { /* entire page is now client */ }

// ❌ Skipping notFound() on missing data
if (!product) return null; // silently broken
```

## Image Optimization

```tsx
// ✅ Always use next/image
import Image from "next/image";
<Image src="/hero.jpg" alt="Hero" width={1200} height={600} priority />

// ❌ Never use <img> for static assets
<img src="/hero.jpg" alt="Hero" />
```
