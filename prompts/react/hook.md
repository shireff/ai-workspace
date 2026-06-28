# Prompt: Generate Custom React Hook

---

## Prompt

```
Create a custom React hook called use[Name].

Purpose:
- [describe what the hook does]
- [describe what it returns]
- [describe any parameters it accepts]

Stack: React 19, TypeScript, TanStack Query (if data fetching is involved).

Rules:
- Named export: export function use[Name]
- Fully typed inputs and return value.
- If it fetches data, use TanStack Query with queryKey, staleTime, gcTime.
- No direct fetch() calls inside the hook — use a typed fetcher function.
- No useEffect for data fetching.
- Returns an object with named properties, not a positional tuple (unless it mimics useState).
```

---

## Example: Data Fetching Hook

```ts
export function use[Entity](id: string) {
  return useQuery({
    queryKey: ["[entity]", id],
    queryFn: () => fetch[Entity](id),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    retry: 1,
  });
}
```

## Example: State Hook

```ts
export function use[Feature]() {
  const [state, setState] = useState<[Type]>(initialValue);

  const [action] = useCallback(() => {
    // logic
  }, [/* deps */]);

  return { state, [action] };
}
```
