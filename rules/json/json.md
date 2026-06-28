# JSON Rules

## Validation Before Use

Never use external JSON without validating it through a schema first.

```ts
// ✅ Always validate API responses
const responseSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  email: z.string().email(),
  createdAt: z.string().datetime(),
});

const response = await fetch("/api/user/1");
const raw: unknown = await response.json();
const user = responseSchema.parse(raw); // throws if invalid
```

## Schema Definition

```ts
// ✅ Reusable base schemas
const userSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1).max(100),
  email: z.string().email(),
  role: z.enum(["admin", "user"]),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

// ✅ Derived schemas from base
const createUserSchema = userSchema.omit({ id: true, createdAt: true, updatedAt: true });
const updateUserSchema = userSchema.partial().required({ id: true });
const userPreviewSchema = userSchema.pick({ id: true, name: true, email: true });

// ✅ Infer types — single source of truth
type User = z.infer<typeof userSchema>;
type CreateUserInput = z.infer<typeof createUserSchema>;
```

## Naming

```json
{
  "userId": "uuid",
  "firstName": "string",
  "createdAt": "ISO 8601 datetime",
  "isActive": "boolean"
}
```

- Keys: `camelCase` unless the API contract specifies otherwise.
- Dates: ISO 8601 strings (`2024-01-15T10:30:00Z`).
- IDs: strings (UUID or CUID), never numbers.
- Booleans: `isX`, `hasX`, `canX` prefixes.

## Forbidden

```ts
// ❌ Using API response without validation
const user = await response.json(); // untyped, unvalidated
user.role; // could be anything

// ❌ Type casting instead of validation
const user = await response.json() as User;

// ❌ Duplicated schemas for the same entity
const createSchema = z.object({ name: z.string() });
const updateSchema = z.object({ name: z.string() }); // same thing
```
