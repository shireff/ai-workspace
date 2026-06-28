# Prompt: Security Review

---

## Prompt

```
Review the following code for security vulnerabilities.

[paste code here]

Check for:
1. Input validation — is every user input validated with Zod before use?
2. XSS — any dangerouslySetInnerHTML without DOMPurify sanitization?
3. Secrets — any hardcoded keys, tokens, or credentials?
4. Environment variables — any secrets exposed via NEXT_PUBLIC_ prefix?
5. Authorization — do Server Actions and Route Handlers verify session and permissions?
6. SQL/NoSQL injection — any unparameterized queries built from user input?
7. Error exposure — do catch blocks return raw error messages to the client?
8. CSRF — do mutating Route Handlers verify origin?

For each issue found:
- Severity: Critical / High / Medium / Low
- Quote the vulnerable code.
- Explain the attack vector.
- Show the fixed version.
```
