# Architecture Rules

## Folder Structure

```
app/                     ← Next.js App Router (routing only)
├── (auth)/
│   ├── login/page.tsx
│   └── layout.tsx
├── dashboard/
│   ├── page.tsx
│   └── layout.tsx
└── api/
    └── users/route.ts

components/              ← Shared UI components
├── ui/                  ← Primitives (Button, Input, Modal)
└── shared/              ← Composed shared components

features/                ← Feature modules (recommended for large apps)
├── users/
│   ├── components/
│   ├── hooks/
│   ├── schemas/
│   └── types.ts
└── products/

lib/                     ← Infrastructure and utilities
├── db.ts               ← Database client
├── auth.ts             ← Auth configuration
└── utils.ts            ← Pure utility functions

services/               ← Business logic layer
├── user.service.ts
└── product.service.ts

schemas/                ← Zod schemas (shared validation)
├── user.schema.ts
└── product.schema.ts

types/                  ← Shared TypeScript types
└── index.ts
```

## Layer Responsibilities

```
Presentation  (app/, components/)
      ↓  calls
Business Logic (services/, features/)
      ↓  uses
State (Zustand stores, TanStack Query)
      ↓  fetches
API (app/api/, lib/db.ts)
```

Each layer only calls the layer below. Never skip layers. Never call upward.

## Dependency Direction

```
✅ component → hook → service → db
❌ service → component
❌ db → hook
```

## Component Granularity

```
Page         — data fetching only, no business logic
Layout       — structural chrome, no domain logic
Feature      — assembles components for one business capability
Component    — single visual/interactive unit, fully reusable
Primitive    — atomic UI element (Button, Input, Badge)
```

## Coupling

- Components depend on interfaces (props), never on concrete implementations.
- Hooks encapsulate data fetching — components never call fetch() directly.
- Services are framework-agnostic pure functions where possible.

## Forbidden

```
// ❌ Fetch directly inside a component
function ProductCard({ id }: { id: string }) {
  const [product, setProduct] = useState(null);
  useEffect(() => { fetch(`/api/products/${id}`).then(...) }, [id]);
}

// ❌ Business logic in a component
function OrderForm() {
  async function handleSubmit() {
    const tax = price * 0.15; // tax calculation in UI
    const total = price + tax - discount;
    await fetch("/api/orders", { body: JSON.stringify({ total }) });
  }
}

// ❌ Circular imports
// features/users imports from features/orders
// features/orders imports from features/users
```
