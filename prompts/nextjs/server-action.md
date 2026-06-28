# Prompt: Generate Next.js Server Action

---

## Prompt

```
Create a Next.js 15 Server Action for [operation].

Purpose: [describe what the action does]
Input: [describe the form fields or data it receives]
Side effects: [database writes, cache invalidation, redirects]

Rules:
- "use server" directive at the top.
- Validate all input with Zod before any database operation.
- Check session and authorization before performing the action.
- Return a typed result object: { success: true, data } or { success: false, error }.
- Call revalidatePath or revalidateTag after successful mutations.
- Never expose raw database errors in the return value.
```

---

## Output Shape

```ts
"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { getServerSession } from "@/lib/auth";

const schema = z.object({
  // fields
});

type ActionResult<T> =
  | { success: true; data: T }
  | { success: false; error: string };

export async function [actionName](
  formData: FormData
): Promise<ActionResult<[ReturnType]>> {
  const session = await getServerSession();
  if (!session) return { success: false, error: "Unauthorized" };

  const result = schema.safeParse(Object.fromEntries(formData));
  if (!result.success) {
    return { success: false, error: "Invalid input" };
  }

  try {
    const data = await [dbOperation](result.data);
    revalidatePath("[path]");
    return { success: true, data };
  } catch {
    return { success: false, error: "Operation failed" };
  }
}
```
