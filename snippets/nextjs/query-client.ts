/**
 * QueryClient configuration for TanStack Query.
 * Place in lib/query-client.ts and use in app/providers.tsx.
 *
 * staleTime : 60s  — data is fresh for 1 minute, no refetch on window focus
 * gcTime    : 5min — unused cache cleared after 5 minutes
 * retry     : 1    — retry once on failure, not the default 3
 */

import { QueryClient } from "@tanstack/react-query";

export function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
        gcTime: 5 * 60 * 1000,
        retry: 1,
        refetchOnWindowFocus: false,
      },
      mutations: {
        retry: 0,
      },
    },
  });
}
