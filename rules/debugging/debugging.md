# Debugging Rules

## Process

Before changing any code:

1. **Reproduce** — confirm the bug is reproducible with a minimal case.
2. **Isolate** — identify the exact file, function, and line.
3. **Understand** — explain *why* it fails before writing any fix.
4. **Fix** — change only what is necessary to resolve the root cause.
5. **Verify** — confirm the fix works and nothing regressed.

## Common React Issues

```tsx
// Stale closure in useEffect
useEffect(() => {
  const id = setInterval(() => {
    console.log(count); // stale — always 0
  }, 1000);
  return () => clearInterval(id);
}, []); // ← missing [count] in deps

// Fix: add count to deps, or use useRef for the latest value
const countRef = useRef(count);
useEffect(() => { countRef.current = count; }, [count]);
```

```tsx
// Infinite re-render from object/array in deps
useEffect(() => {
  fetchData(options); // options is a new object every render
}, [options]); // triggers every render

// Fix: destructure primitive values
const { page, limit } = options;
useEffect(() => { fetchData({ page, limit }); }, [page, limit]);
```

## Common TypeScript Issues

```ts
// Object is possibly undefined
const name = user?.profile?.name; // use optional chaining
const displayName = name ?? "Anonymous"; // nullish coalescing

// Narrowing unknown
function handle(error: unknown) {
  if (error instanceof Error) {
    console.error(error.message);
  }
}
```

## Console Discipline

```ts
// ✅ Temporary debug — remove before commit
console.log("[DEBUG UserProfile]", user);

// ❌ Never commit debug logs
console.log(response);
console.log("here");
```

## What Not to Do

- Do not comment out code — delete it (git preserves history).
- Do not add workarounds without understanding the root cause.
- Do not fix symptoms — fix the cause.
- Do not make multiple changes at once when debugging — one change, one test.
