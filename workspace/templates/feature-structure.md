# Feature Folder Structure

Standard structure for a new feature in a Next.js 15 + React 19 project.

---

## Example: `features/users/`

```
features/
└── users/
    ├── components/
    │   ├── UserCard.tsx          ← display component
    │   ├── UserList.tsx          ← list with query
    │   ├── UserForm.tsx          ← RHF + Zod form ("use client")
    │   └── UserActions.tsx       ← delete/edit buttons ("use client")
    ├── hooks/
    │   ├── useUser.ts            ← GET /api/users/:id
    │   ├── useUsers.ts           ← GET /api/users
    │   └── useDeleteUser.ts      ← mutation + query invalidation
    ├── schemas/
    │   └── user.schema.ts        ← userSchema, createUserSchema, updateUserSchema
    ├── actions/
    │   ├── create-user.ts        ← Server Action ("use server")
    │   └── delete-user.ts        ← Server Action ("use server")
    └── types.ts                  ← re-export inferred types from schemas
```

---

## Routing (App Router)

```
app/
└── users/
    ├── page.tsx                  ← Server Component, lists users
    ├── [id]/
    │   ├── page.tsx              ← Server Component, user detail
    │   └── edit/
    │       └── page.tsx          ← Server Component, wraps UserForm client component
    └── layout.tsx                ← optional feature layout
```

---

## Rules

- `components/` — UI only, no business logic, no direct fetch
- `hooks/` — TanStack Query wrappers, no useState for server data
- `schemas/` — single source of truth for all types in this feature
- `actions/` — Server Actions only, always validate with Zod
- `types.ts` — re-exports `z.infer<>` types, never defines shapes manually
