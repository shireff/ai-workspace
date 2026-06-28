# React Rules

## Components

- Functional components only. No class components.
- One component per file.
- Props interface defined above the component.
- No prop drilling beyond 2 levels — use context or Zustand.
- No inline anonymous functions in JSX when avoidable.

```tsx
// ✅ Correct
interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

export function Button({ label, onClick, disabled = false }: ButtonProps) {
  return (
    <button onClick={onClick} disabled={disabled} type="button">
      {label}
    </button>
  );
}

// ❌ Wrong
export function Button({ label, onClick, disabled }: any) {
  return <button onClick={() => onClick()}>{label}</button>;
}
```

## Hooks

- Extract repeated logic into custom hooks.
- Custom hook files named `use{Name}.ts`.
- No hooks inside conditions or loops.
- No unnecessary `useEffect` — prefer derived state.
- No unnecessary `useMemo`/`useCallback` — profile first.

```tsx
// ✅ Custom hook for repeated fetch logic
export function useUser(id: string) {
  return useQuery({
    queryKey: ["user", id],
    queryFn: () => fetchUser(id),
    staleTime: 5 * 60 * 1000,
  });
}
```

## State

- Local state: `useState` for UI-only state.
- Server state: TanStack Query — never duplicate in local state.
- Global client state: Zustand — only for truly global state.
- Derived values: compute from existing state, never store separately.

## Forbidden Patterns

```tsx
// ❌ Syncing server state into local state
const [user, setUser] = useState(null);
useEffect(() => { fetchUser(id).then(setUser); }, [id]);

// ✅ Use TanStack Query
const { data: user } = useUser(id);
```
