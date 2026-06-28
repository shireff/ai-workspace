/**
 * fetcher
 * Typed fetch wrapper with Zod response validation.
 * Throws on non-2xx responses with a structured ApiError.
 *
 * Usage:
 *   const user = await fetcher("/api/users/1", userSchema);
 */

import { z } from "zod";

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export async function fetcher<T>(
  url: string,
  schema: z.ZodType<T>,
  init?: RequestInit
): Promise<T> {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...init,
  });

  if (!response.ok) {
    throw new ApiError(response.status, `Request failed: ${response.status} ${response.statusText}`);
  }

  const raw: unknown = await response.json();
  return schema.parse(raw);
}
