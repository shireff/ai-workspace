# Architecture Review Template

---

## Project / Feature Under Review

`feature name or path`

---

## Checklist

### Folder Structure
- [ ] `app/` contains only routing — no business logic
- [ ] `components/` contains reusable UI only
- [ ] `features/` or `lib/` contains domain logic
- [ ] `services/` contains business operations (DB, external APIs)
- [ ] `schemas/` contains Zod schemas
- [ ] No files in the wrong layer

### Layer Discipline
- [ ] Components do not call `fetch()` directly
- [ ] Components do not contain business logic
- [ ] Services are framework-agnostic where possible
- [ ] No circular imports between features

### Coupling
- [ ] Components depend on prop interfaces, not concrete implementations
- [ ] Features are independently deployable (no cross-feature imports where avoidable)
- [ ] Shared logic extracted to `lib/` or `utils/`, not duplicated

### Scalability
- [ ] Would adding a new feature require changes to existing unrelated code?
- [ ] Would adding a new developer require explaining implicit conventions?

### Abstraction
- [ ] No unnecessary abstraction (YAGNI)
- [ ] No leaky abstractions (implementation details exposed)

---

## Issues Found

| # | Severity | Area | Issue | Recommendation |
|---|---|---|---|---|
| 1 | Medium | `app/` | Business logic in page component | Extract to service |

---

## Diagram (optional)

```
current:
Component → fetch() → DB (wrong)

correct:
Component → Hook → Service → DB
```

---

## Summary

**Score:** X / 10

**Recommended refactors:**
1.
2.
