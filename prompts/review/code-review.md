# Prompt: Code Review

---

## Prompt

```
Review the following [TypeScript / React / Next.js] code.

[paste code here]

Check for:
1. TypeScript issues — any, implicit types, unsafe assertions.
2. React issues — unnecessary useEffect, prop drilling, missing keys, stale closures.
3. Performance — unnecessary renders, missing memoization where needed, heavy sync operations.
4. Security — unvalidated input, exposed secrets, XSS risks, missing auth checks.
5. Accessibility — missing labels, keyboard support, ARIA misuse.
6. Architecture — wrong layer responsibilities, missing abstractions, duplicated logic.
7. Maintainability — naming, function length, nesting depth, dead code.

For each issue found:
- Quote the problematic code.
- Explain the problem.
- Show the corrected version.

End with a summary score (1–10) and top 3 improvement priorities.
```
