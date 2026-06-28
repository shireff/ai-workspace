# TypeScript Rules

## Forbidden

```ts
// ❌ Never use any
const data: any = fetch();

// ❌ Never use unknown without narrowing
function process(value: unknown) {
  value.toString(); // error — must narrow first
}

// ❌ Never use non-null assertion without certainty
const el = document.getElementById("app")!;

// ❌ Never use implicit any (tsconfig: noImplicitAny)
function add(a, b) { return a + b; }
```

## Required

```ts
// ✅ Interface for objects
interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "user";
}

// ✅ Type for unions and primitives
type Status = "idle" | "loading" | "error" | "success";
type UserId = string;

// ✅ Generics for reusable logic
function getFirst<T>(items: T[]): T | undefined {
  return items[0];
}

// ✅ Utility types
type PartialUser = Partial<User>;
type ReadonlyUser = Readonly<User>;
type UserPreview = Pick<User, "id" | "name">;
type UserUpdate = Omit<User, "id">;

// ✅ Explicit return types on exports
export function formatDate(date: Date): string {
  return date.toISOString().split("T")[0];
}

// ✅ Zod inference for validated types
const userSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1),
  email: z.string().email(),
});
type User = z.infer<typeof userSchema>;
```

## Narrowing

```ts
// ✅ Type guard
function isUser(value: unknown): value is User {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    "name" in value
  );
}

// ✅ Discriminated union
type Result<T> =
  | { status: "success"; data: T }
  | { status: "error"; message: string };

function handle<T>(result: Result<T>) {
  if (result.status === "success") {
    return result.data;
  }
  throw new Error(result.message);
}
```

## tsconfig Requirements

```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "noUncheckedIndexedAccess": true
  }
}
```
