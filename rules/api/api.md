# API Rules

## Route Handlers

```ts
// app/api/users/route.ts
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const createUserSchema = z.object({
  name: z.string().min(1).max(100),
  email: z.string().email(),
});

export async function POST(request: NextRequest): Promise<NextResponse> {
  const body: unknown = await request.json();
  const result = createUserSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json(
      { error: "Validation failed", details: result.error.flatten() },
      { status: 400 }
    );
  }

  const user = await db.user.create({ data: result.data });
  return NextResponse.json(user, { status: 201 });
}
```

## Response Shape

Always return consistent shapes:

```ts
// ✅ Success
{ "data": { ... } }

// ✅ Error
{ "error": "Human readable message", "code": "ERROR_CODE" }

// ✅ Validation error
{ "error": "Validation failed", "details": { "fieldErrors": { "email": ["Invalid email"] } } }

// ✅ List
{ "data": [...], "total": 100, "page": 1, "pageSize": 20 }
```

## HTTP Status Codes

```
200 OK              — GET success, PUT success
201 Created         — POST success
204 No Content      — DELETE success
400 Bad Request     — Validation error, malformed input
401 Unauthorized    — No session
403 Forbidden       — Session exists but insufficient permissions
404 Not Found       — Resource does not exist
409 Conflict        — Duplicate resource
422 Unprocessable   — Business logic failure
500 Internal        — Unexpected error (never expose details)
```

## Service Layer

```ts
// ✅ Extract business logic into a service — never in the route handler
// lib/services/user.service.ts
export async function createUser(data: CreateUserInput): Promise<User> {
  const existing = await db.user.findUnique({ where: { email: data.email } });
  if (existing) throw new ConflictError("Email already registered");
  return db.user.create({ data });
}

// app/api/users/route.ts — thin handler
export async function POST(request: NextRequest): Promise<NextResponse> {
  const body: unknown = await request.json();
  const data = createUserSchema.parse(body);
  const user = await createUser(data);
  return NextResponse.json(user, { status: 201 });
}
```

## Forbidden

```ts
// ❌ Business logic in route handler
export async function POST(req: NextRequest) {
  const body = await req.json();
  // 50 lines of logic here
}

// ❌ Returning raw database errors
catch (err) { return NextResponse.json({ error: err.message }, { status: 500 }); }

// ❌ No input validation
const body = await request.json();
await db.user.create({ data: body }); // unvalidated user input to database
```
