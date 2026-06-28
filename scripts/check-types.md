# Script: Type Check

Runs TypeScript type checking without emitting files.
Use in CI and pre-commit hooks.

---

## Commands

```bash
# Full type check
npx tsc --noEmit

# Watch mode (development)
npx tsc --noEmit --watch

# Check a specific file's impact
npx tsc --noEmit --listFiles 2>&1 | grep "src/features/users"
```

---

## package.json script

```json
{
  "scripts": {
    "typecheck": "tsc --noEmit"
  }
}
```

---

## Pre-commit hook (via lint-staged)

```json
{
  "lint-staged": {
    "**/*.{ts,tsx}": ["eslint --fix", "bash -c 'tsc --noEmit'"]
  }
}
```

---

## Common Errors and Fixes

| Error | Cause | Fix |
|---|---|---|
| `Object is possibly 'undefined'` | `noUncheckedIndexedAccess` | Add null check or use `??` |
| `Type 'string' is not assignable to type 'never'` | Exhaustive union | Add missing case or `satisfies` |
| `Parameter implicitly has 'any' type` | `noImplicitAny` | Add explicit type annotation |
| `Property does not exist on type` | Wrong type assumption | Use type guard or correct the type |
