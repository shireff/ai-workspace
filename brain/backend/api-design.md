# API Design

Standards for Route Handlers in Next.js 15 App Router.

---

## File Structure

```
app/
└── api/
    ├── users/
    │   ├── route.ts          ← GET /api/users, POST /api/users
    │   └── [id]/
    │       └── route.ts      ← GET /api/users/:id, PUT, DELETE
    └── posts/
        └── route.ts
```

---

## Route Handler Pattern

```ts
// app/api/users/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getServerSession } from "@/lib/auth";
import { getUserById, updateUser } from "@/services/user.service";

const updateUserSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  email: z.string().email().optional(),
}).refine((data) => Object.keys(data).length > 0, {
  message: "At least one field required",
});

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse> {
  const { id } = await params;

  const session = await getServerSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const user = await getUserById(id);
  if (!user) return NextResponse.json({ error: "Not found" }, { status: 404 });

  return NextResponse.json({ data: user });
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse> {
  const { id } = await params;

  const session = await getServerSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (session.user.id !== id && session.user.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body: unknown = await request.json();
  const result = updateUserSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json(
      { error: "Validation failed", details: result.error.flatten() },
      { status: 400 }
    );
  }

  try {
    const user = await updateUser(id, result.data);
    return NextResponse.json({ data: user });
  } catch {
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}
```

---

## Response Shape Contract

```ts
// Success — single resource
{ "data": { "id": "...", "name": "..." } }

// Success — list
{ "data": [...], "meta": { "total": 100, "page": 1, "pageSize": 20, "pageCount": 5 } }

// Created
{ "data": { "id": "..." } }  // status 201

// Validation error
{ "error": "Validation failed", "details": { "fieldErrors": { "email": ["Invalid email"] } } }

// Not found
{ "error": "Not found" }  // status 404

// Server error — never expose internal details
{ "error": "Internal server error" }  // status 500
```

---

## HTTP Status Codes

| Code | When |
|---|---|
| 200 | GET / PUT success |
| 201 | POST success (resource created) |
| 204 | DELETE success |
| 400 | Validation error, malformed request |
| 401 | No session |
| 403 | Session exists, insufficient permissions |
| 404 | Resource not found |
| 409 | Conflict (duplicate email, etc.) |
| 500 | Unexpected error |

---

## Service Layer

Business logic belongs in services, not in route handlers.

```ts
// services/user.service.ts — framework-agnostic
export async function getUserById(id: string): Promise<User | null> {
  return db.user.findUnique({ where: { id } });
}

export async function updateUser(id: string, data: UpdateUserInput): Promise<User> {
  const existing = await db.user.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError("User not found");
  return db.user.update({ where: { id }, data });
}
```

---

## Prefer Server Actions Over Route Handlers

Use Route Handlers only when:
- An external service calls your API (webhooks, third-party integrations).
- You need to return non-JSON responses (files, streams).
- You build a public REST API consumed by mobile apps or other clients.

For all internal Next.js mutations, use Server Actions instead.
