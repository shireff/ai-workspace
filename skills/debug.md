# Skill: Debug

Apply this skill when investigating a bug or unexpected behavior.

---

## Process

```
1. Reproduce       — confirm bug is consistent, not intermittent
2. Isolate         — find the smallest code path that shows the bug
3. Hypothesize     — form a specific theory about the root cause
4. Test hypothesis — add a targeted console.log or breakpoint to confirm
5. Fix root cause  — change only what caused the bug
6. Verify          — confirm fix works and nothing regressed
7. Clean up        — remove all debug logs before committing
```

---

## React-specific Investigations

### Component renders unexpectedly often

```tsx
// Add render counter to isolate
let renders = 0;
function Component(props) {
  console.log(`[Component] render #${++renders}`, props);
  // ...
}
// Check: which prop changed? Use React DevTools Profiler.
```

### useEffect runs in a loop

```ts
useEffect(() => {
  // suspect
}, [dependency]);
// Check: is dependency a new object/array reference each render?
// Fix: destructure to primitives, or use useRef to hold stable reference
```

### Stale data after mutation

```ts
// Check: is the query being invalidated after the mutation?
onSuccess: () => {
  queryClient.invalidateQueries({ queryKey: ["users"] });
  // Verify: does the queryKey match exactly what useUsers uses?
}
```

### Form not resetting after submit

```ts
// React Hook Form: reset with new values after successful submit
const { reset } = useForm();
onSuccess: (data) => reset(data); // or reset() for empty reset
```

---

## Tools

- React DevTools → Components tab → Props/State, Profiler → render reasons
- TanStack Query Devtools → inspect query state, staleTime, data
- Network tab → verify request payload and response shape
- TypeScript errors → run `tsc --noEmit` to surface type issues
