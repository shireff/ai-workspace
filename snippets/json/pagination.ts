/**
 * Pagination schema and types.
 * Use for any API endpoint returning a paginated list.
 *
 * Usage:
 *   const paginatedUsersSchema = paginatedSchema(userSchema);
 *   type PaginatedUsers = z.infer<typeof paginatedUsersSchema>;
 */

import { z } from "zod";

export const paginationMetaSchema = z.object({
  total: z.number().int().nonnegative(),
  page: z.number().int().positive(),
  pageSize: z.number().int().positive(),
  pageCount: z.number().int().nonnegative(),
});

export type PaginationMeta = z.infer<typeof paginationMetaSchema>;

export function paginatedSchema<T extends z.ZodTypeAny>(itemSchema: T) {
  return z.object({
    data: z.array(itemSchema),
    meta: paginationMetaSchema,
  });
}

export type Paginated<T> = {
  data: T[];
  meta: PaginationMeta;
};
