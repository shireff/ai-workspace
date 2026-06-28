# Performance Review Template

---

## File / Feature Under Review

`path/to/file.tsx`

---

## Checklist

### Rendering
- [ ] No data fetching inside `useEffect`
- [ ] Server Components used for non-interactive content
- [ ] `Suspense` used to stream async sections
- [ ] No synchronous heavy computation in render

### Memoization
- [ ] `memo` applied only to components with expensive renders
- [ ] `useMemo` applied only to expensive computations (not trivial ones)
- [ ] `useCallback` applied only to callbacks passed to memoized children

### Images
- [ ] `next/image` used for all images
- [ ] `priority` set on LCP image
- [ ] `sizes` attribute set for responsive images
- [ ] No raw `<img>` tags

### Bundle
- [ ] Named imports used (not `import * as`)
- [ ] Heavy components loaded with `dynamic()`
- [ ] No unused imports

### TanStack Query
- [ ] `staleTime` set on all queries
- [ ] `gcTime` set appropriately
- [ ] `retry` limited (default 3 is often too high)
- [ ] No server state duplicated in `useState`

---

## Measurements (if available)

| Metric | Before | After | Target |
|---|---|---|---|
| Render count | | | |
| Bundle size (gzipped) | | | |
| LCP | | | < 2.5s |
| INP | | | < 200ms |

---

## Issues Found

| # | Severity | Area | Issue | Fix |
|---|---|---|---|---|
| 1 | High | Rendering | `useEffect` for data fetch | Replace with `useQuery` |

---

## Summary

**Score:** X / 10
