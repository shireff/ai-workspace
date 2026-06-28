# Server Actions

Server Actions are async functions that run on the server, called directly from components or forms.

---

## Directive and File Location

```ts
// Option 1: inline in a Server Component file
"use server";
export async function createPost(formData: FormData) { ... }

// Option 2: dedicated actions file (recommended — keeps components clean)
// app/posts/actions.ts
"use server";
```

---

## Required Pattern

Every Server Action must:

1. Verify the session before touching any data.
2. Validate input with Zod before any database operation.
3. Return a typed result — never throw to the client.
4. Revalidate relevant paths or tags after successful mutations.

```ts
"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { getServerSession } from "@/lib/auth";
import { db } from "@/lib/db";

const createPostSchema = z.object({
  title: z.string().min(1).max(200),
  content: z.string().min(1),
});

type ActionResult<T> =
  | { success: true; data: T }
  | { success: false; error: string };

export async function createPost(
  formData: FormData
): Promise<ActionResult<{ id: string }>> {
  const session = await getServerSession();
  if (!session) return { success: false, error: "Unauthorized" };

  const result = createPostSchema.safeParse(Object.fromEntries(formData));
  if (!result.success) return { success: false, error: "Invalid input" };

  try {
    const post = await db.post.create({
      data: { ...result.data, authorId: session.user.id },
    });
    revalidatePath("/posts");
    return { success: true, data: { id: post.id } };
  } catch {
    return { success: false, error: "Failed to create post" };
  }
}
```

---

## Using Server Actions in Forms

```tsx
// Server Component — no "use client" needed for basic forms
export default function NewPostForm() {
  return (
    <form action={createPost}>
      <input name="title" type="text" required />
      <textarea name="content" required />
      <button type="submit">Publish</button>
    </form>
  );
}
```

```tsx
// Client Component — useActionState for pending/error state
"use client";
import { useActionState } from "react";
import { createPost } from "./actions";

export function NewPostForm() {
  const [state, formAction, isPending] = useActionState(createPost, null);

  return (
    <form action={formAction}>
      <input name="title" type="text" required />
      <textarea name="content" required />
      {state && !state.success && (
        <p role="alert">{state.error}</p>
      )}
      <button type="submit" disabled={isPending}>
        {isPending ? "Publishing…" : "Publish"}
      </button>
    </form>
  );
}
```

---

## Revalidation

```ts
// Revalidate a specific path
revalidatePath("/posts");
revalidatePath(`/posts/${id}`);

// Revalidate by cache tag (more precise)
revalidateTag("posts");
revalidateTag(`post-${id}`);

// Redirect after mutation
import { redirect } from "next/navigation";
redirect(`/posts/${post.id}`);
```

---

## Forbidden

```ts
// ❌ No auth check
export async function deletePost(id: string) {
  await db.post.delete({ where: { id } }); // anyone can delete anything
}

// ❌ No input validation
export async function updatePost(formData: FormData) {
  const title = formData.get("title") as string; // unvalidated
  await db.post.update({ data: { title } }); // unsafe
}

// ❌ Throwing errors to the client
export async function createPost(formData: FormData) {
  const post = await db.post.create({ data: {...} });
  // if this throws, Next.js returns a 500 with error details exposed
}
```
