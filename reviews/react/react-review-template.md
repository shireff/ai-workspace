# React Code Review Template

Use this template when reviewing a React component or hook.

---

## File Under Review

`path/to/file.tsx`

---

## Component / Hook Name

`ComponentName` or `useHookName`

---

## Checklist

### Types
- [ ] No `any` or implicit types
- [ ] Props interface defined and exported if needed
- [ ] Return type explicit on exported functions
- [ ] Zod used for any external data shape

### React Patterns
- [ ] Functional component only
- [ ] No unnecessary `useEffect`
- [ ] No stale closures in deps arrays
- [ ] No derived state stored in `useState`
- [ ] Custom hook extracted if logic repeats

### Performance
- [ ] No unnecessary re-renders
- [ ] Memoization only where profiling shows benefit
- [ ] No heavy synchronous computation in render body
- [ ] Images use `next/image`

### Accessibility
- [ ] Interactive elements are keyboard accessible
- [ ] All inputs have associated labels
- [ ] Error messages use `role="alert"` or `aria-live`
- [ ] No `div` used as button or link

### Architecture
- [ ] Component does exactly one thing
- [ ] No business logic inside the component
- [ ] No direct `fetch()` calls — data fetched via TanStack Query hook
- [ ] No prop drilling beyond 2 levels

---

## Issues Found

| # | Severity | Line | Issue | Fix |
|---|---|---|---|---|
| 1 | High | 42 | ... | ... |

---

## Summary

**Score:** X / 10

**Top 3 priorities:**
1.
2.
3.
