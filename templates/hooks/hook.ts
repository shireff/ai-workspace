/**
 * Template: TanStack Query data-fetching hook
 * Replace [Entity], [entity], and the fetcher function with actual values.
 * Delete this comment block before use.
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { fetcher, ApiError } from "@/snippets/api/fetcher";

// ── Schema & Types ───────────────────────────────────────────────────────────

const entitySchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  createdAt: z.string().datetime(),
});

type Entity = z.infer<typeof entitySchema>;

// ── Query Keys ───────────────────────────────────────────────────────────────

const entityKeys = {
  all: ["entities"] as const,
  detail: (id: string) => ["entities", id] as const,
};

// ── Hooks ────────────────────────────────────────────────────────────────────

export function useEntity(id: string) {
  return useQuery({
    queryKey: entityKeys.detail(id),
    queryFn: () => fetcher(`/api/entities/${id}`, entitySchema),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    retry: 1,
    enabled: Boolean(id),
  });
}

export function useDeleteEntity() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string): Promise<void> => {
      const response = await fetch(`/api/entities/${id}`, { method: "DELETE" });
      if (!response.ok) {
        throw new ApiError(response.status, "Delete failed");
      }
    },
    onSuccess: (_data, id) => {
      queryClient.removeQueries({ queryKey: entityKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: entityKeys.all });
    },
  });
}

export type { Entity };
