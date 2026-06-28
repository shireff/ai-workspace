# Prompt: Performance Review

---

## Prompt

```
Review the following code for performance issues.

[paste code here]

Check for:
1. Unnecessary re-renders — missing or incorrect memoization.
2. Data fetching — useEffect fetches, duplicate requests, missing caching.
3. Bundle size — heavy imports, full library imports instead of named exports.
4. Render blocking — synchronous heavy computation on the render path.
5. Images — missing next/image, missing sizes, missing priority on LCP.
6. Lists — missing or incorrect keys, rendering entire lists when only part changed.
7. TanStack Query config — missing staleTime, missing gcTime, excessive retries.

For each issue:
- Quote the problematic line.
- Explain the performance cost.
- Show the optimized version.
```
