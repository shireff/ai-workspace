# Skill: Refactor

Apply this skill when improving existing code without changing behavior.

---

## Process

1. **Read** the code fully before touching anything.
2. **Identify** the specific problem: too long, too nested, duplicated, wrongly typed.
3. **Plan** the refactor: what changes, what stays.
4. **Apply** one change at a time.
5. **Verify** behavior is identical after each step.

---

## Targets

### Extract custom hook

When component has data fetching or repeated stateful logic:

```tsx
// Before — logic in component
function UserProfile({ id }: { id: string }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch(`/api/users/${id}`).then(r => r.json()).then(data => {
      setUser(data);
      setLoading(false);
    });
  }, [id]);
  if (loading) return <Spinner />;
  return <div>{user?.name}</div>;
}

// After — hook extracted
function UserProfile({ id }: { id: string }) {
  const { data: user, isLoading } = useUser(id);
  if (isLoading) return <Spinner />;
  return <div>{user?.name}</div>;
}
```

### Replace any with Zod schema

```ts
// Before
const data: any = await response.json();

// After
const data = responseSchema.parse(await response.json());
```

### Flatten nested conditionals

```ts
// Before
function process(input: string | null) {
  if (input) {
    if (input.length > 0) {
      if (!input.includes("bad")) {
        return transform(input);
      }
    }
  }
  return null;
}

// After — early returns
function process(input: string | null): string | null {
  if (!input) return null;
  if (input.length === 0) return null;
  if (input.includes("bad")) return null;
  return transform(input);
}
```

### Extract reusable utility

```ts
// Before — duplicated in 3 files
const initials = name.split(" ").map(w => w[0]).join("").toUpperCase();

// After — lib/utils.ts
export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((word) => word[0] ?? "")
    .join("")
    .toUpperCase();
}
```

---

## Never

- Change observable behavior during a refactor.
- Refactor and add features in the same commit.
- Leave the code in a broken state mid-refactor.
