# TanStack Query

Always use:

- queryKeys
- staleTime
- gcTime
- retries
- optimistic updates when needed

Never duplicate server state inside local state.

Invalidate queries correctly after mutations.

Prefer reusable hooks.