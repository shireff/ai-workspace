# TypeScript Review Template

---

## File Under Review

`path/to/file.ts`

---

## Checklist

### Strictness
- [ ] No `any`
- [ ] No `unknown` used without narrowing
- [ ] No non-null assertions (`!`) without certainty
- [ ] No type casting (`as X`) instead of validation
- [ ] `strict: true` in tsconfig

### Types
- [ ] Interfaces used for objects
- [ ] `type` used for unions and primitives
- [ ] Generics used where reuse justifies it
- [ ] Utility types used (`Partial`, `Pick`, `Omit`, `Record`)
- [ ] All exported functions have explicit return types

### Zod Integration
- [ ] External data validated through Zod schema before use
- [ ] TypeScript types inferred from Zod schemas (`z.infer<typeof schema>`)
- [ ] No duplicate type definitions that mirror a schema

### Patterns
- [ ] Discriminated unions used for state variants
- [ ] Type guards used for runtime narrowing
- [ ] No overloaded `if (x)` for nullable — use `x !== null && x !== undefined`

---

## Issues Found

| # | Severity | Line | Issue | Fix |
|---|---|---|---|---|
| 1 | High | 15 | `any` used for API response | Define Zod schema, infer type |

---

## Summary

**Score:** X / 10
