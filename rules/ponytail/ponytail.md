# Ponytail Rules

Before reaching for a dependency, ask these questions in order.

## Question 1 — Can a native browser API solve it?

```ts
// ❌ Installing a library for this:
import { format } from "some-date-library";

// ✅ Native Intl API
const formatted = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
}).format(date);

// ✅ Native URL API
const url = new URL("https://api.example.com/users");
url.searchParams.set("page", "2");
url.searchParams.set("limit", "20");

// ✅ Native fetch
const response = await fetch("/api/data");
const data: unknown = await response.json();

// ✅ Native intersection observer for lazy loading
const observer = new IntersectionObserver(callback, { threshold: 0.1 });
```

## Question 2 — Can an existing project dependency solve it?

Check what is already installed before adding anything new.

If the project has:
- Zod → use it for all validation
- TanStack Query → use it for all data fetching
- date-fns → use it for all date manipulation
- Zustand → use it for all global state

Never install a second library that does what an existing one already does.

## Question 3 — Can it be solved with less code?

```ts
// ❌ Installing lodash for this:
import { groupBy } from "lodash";

// ✅ Native reduce
const grouped = items.reduce<Record<string, Item[]>>((acc, item) => {
  const key = item.category;
  acc[key] = [...(acc[key] ?? []), item];
  return acc;
}, {});
```

## When a Dependency Is Justified

A dependency is justified when:
- The native API is insufficient for production use.
- The feature requires significant complexity to implement correctly.
- The library is actively maintained and widely adopted.
- The bundle cost is proportionate to the value.

Document the reason in a comment above the import.

## Bundle Cost Awareness

Before installing: check [bundlephobia.com](https://bundlephobia.com).

Thresholds:
- < 5kB gzipped: generally acceptable
- 5–20kB gzipped: verify it earns its weight
- > 20kB gzipped: strong justification required
