# Security Review Template

---

## File / Feature Under Review

`path/to/file.ts`

---

## Checklist

### Input Validation
- [ ] All user inputs validated with Zod before any processing
- [ ] Validation happens on the server (Server Action or Route Handler)
- [ ] `safeParse` used so failures return structured errors, not exceptions

### XSS
- [ ] No `dangerouslySetInnerHTML` with unvalidated input
- [ ] DOMPurify used if HTML rendering is required

### Secrets
- [ ] No hardcoded API keys, tokens, or passwords
- [ ] Secrets use server-only env vars (no `NEXT_PUBLIC_` prefix for secrets)
- [ ] No secrets logged with `console.log`

### Authorization
- [ ] Server Actions verify session before performing mutations
- [ ] Route Handlers verify session and role/permission before sensitive operations
- [ ] Resources are verified for ownership (user can only modify their own data)

### Error Handling
- [ ] Raw database error messages never returned to client
- [ ] Generic error message returned on unexpected failure
- [ ] Error details logged server-side only

### Data Exposure
- [ ] API responses include only fields the client needs (no password hashes, internal IDs)
- [ ] No sensitive fields in URL parameters or query strings

---

## Issues Found

| # | Severity | Area | Vulnerability | Fix |
|---|---|---|---|---|
| 1 | Critical | Server Action | Missing auth check | Add `getServerSession()` guard |

---

## Summary

**Score:** X / 10

**Critical items (must fix before deploy):**
1.
