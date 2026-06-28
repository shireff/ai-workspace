# Starter Dependencies

Exact versions for a new Next.js 15 + React 19 project.

---

## package.json — production dependencies

```json
{
  "dependencies": {
    "next": "15.3.9",
    "react": "19.1.0",
    "react-dom": "19.1.0",
    "@tanstack/react-query": "5.80.7",
    "@tanstack/react-query-devtools": "5.80.7",
    "zustand": "5.0.5",
    "react-hook-form": "7.56.4",
    "@hookform/resolvers": "5.0.1",
    "zod": "3.25.42"
  },
  "devDependencies": {
    "typescript": "5.8.3",
    "@types/node": "22.15.21",
    "@types/react": "19.1.5",
    "@types/react-dom": "19.1.5",
    "tailwindcss": "4.1.7",
    "@tailwindcss/postcss": "4.1.7",
    "vitest": "3.2.2",
    "@vitest/ui": "3.2.2",
    "@testing-library/react": "16.3.0",
    "@testing-library/user-event": "14.6.1",
    "@testing-library/jest-dom": "6.6.3",
    "msw": "2.9.1",
    "eslint": "9.28.0",
    "eslint-config-next": "15.3.9"
  }
}
```

---

## Install Command

```bash
npm install next@15.3.3 react@19.1.0 react-dom@19.1.0 \
  @tanstack/react-query@5.80.7 @tanstack/react-query-devtools@5.80.7 \
  zustand@5.0.5 react-hook-form@7.56.4 @hookform/resolvers@5.0.1 \
  zod@3.25.42
```

---

## Notes

- Pin exact versions — no `^` or `~` to prevent surprise updates.
- Check [bundlephobia.com](https://bundlephobia.com) before adding new dependencies.
- Run `npm audit` after every install in CI.
