# Review Rules

Before marking any task complete, run through every item in this checklist.

## Readability

- [ ] Variable and function names describe their purpose clearly.
- [ ] No single function longer than 30 lines.
- [ ] No nesting deeper than 3 levels.
- [ ] No comments explaining *what* the code does — only *why* when non-obvious.
- [ ] No dead code, no commented-out code.

## Types

- [ ] No `any`. No implicit types.
- [ ] All exported functions have explicit return types.
- [ ] All component props have typed interfaces.
- [ ] Zod schemas used for all external data (API responses, form inputs).

## Performance

- [ ] No data fetching inside `useEffect`.
- [ ] No duplicate API calls.
- [ ] Images use `next/image`.
- [ ] Memoization applied only where profiling shows a benefit.
- [ ] No synchronous heavy computation on the render path.

## Security

- [ ] All user inputs validated through Zod before use.
- [ ] No secrets in client-side code or prefixed with `NEXT_PUBLIC_`.
- [ ] No `dangerouslySetInnerHTML` without DOMPurify sanitization.
- [ ] Server Actions verify session and authorization.

## Accessibility

- [ ] All interactive elements are keyboard accessible.
- [ ] All images have descriptive `alt` text or `alt=""` for decorative.
- [ ] All form inputs have associated `<label>`.
- [ ] Errors announced with `role="alert"` or `aria-live`.
- [ ] No `outline: none` on focus without a replacement.

## Architecture

- [ ] Component does one thing only.
- [ ] No business logic in components — extracted to hooks or services.
- [ ] No direct `fetch()` calls in components — use TanStack Query hooks.
- [ ] No prop drilling beyond 2 levels.
- [ ] No circular imports.

## Maintainability

- [ ] No duplicated logic — extracted to a shared utility or hook.
- [ ] File is in the correct folder per the architecture rules.
- [ ] No hardcoded values that belong in constants or config.
