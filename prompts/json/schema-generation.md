# Prompt: Generate Zod Schema from JSON

---

## Prompt

```
Given the following JSON, generate a Zod schema and infer its TypeScript type.

[paste JSON here]

Rules:
- Use z.string().uuid() for ID fields.
- Use z.string().email() for email fields.
- Use z.string().datetime() for ISO date strings.
- Use z.enum([...]) for fields with a fixed set of string values.
- Use .optional() for fields that may be absent.
- Use .nullable() only if the field can explicitly be null.
- Infer the TypeScript type using z.infer<typeof schema>.
- Name the schema [Entity]Schema and the type [Entity].
- Export both the schema and the type.
- If nested objects appear, define them as separate named schemas.
- Derive request/response variants using .omit(), .pick(), or .partial() from the base schema.
```

---

## Example Input

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "name": "John Smith",
  "email": "john@example.com",
  "role": "admin",
  "createdAt": "2024-01-15T10:30:00Z",
  "profile": {
    "bio": "Senior engineer",
    "avatarUrl": "https://cdn.example.com/avatars/john.jpg"
  }
}
```

## Example Output

```ts
const profileSchema = z.object({
  bio: z.string().optional(),
  avatarUrl: z.string().url().optional(),
});

const userSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1),
  email: z.string().email(),
  role: z.enum(["admin", "user"]),
  createdAt: z.string().datetime(),
  profile: profileSchema.optional(),
});

const createUserSchema = userSchema.omit({ id: true, createdAt: true });
const updateUserSchema = userSchema.partial().required({ id: true });

type User = z.infer<typeof userSchema>;
type CreateUserInput = z.infer<typeof createUserSchema>;
type UpdateUserInput = z.infer<typeof updateUserSchema>;

export { userSchema, createUserSchema, updateUserSchema };
export type { User, CreateUserInput, UpdateUserInput };
```
