# Skill: Plan Before Coding

Apply this skill before writing any implementation.

---

## When to Use

Always. No exceptions.

---

## Planning Template

```
## Task
[one sentence describing what needs to be built]

## Requirements
- [functional requirement 1]
- [functional requirement 2]
- [edge case to handle]

## Approach
[chosen solution and why — mention alternatives considered and rejected]

## Files to create
- path/to/new-file.ts — [purpose]

## Files to modify
- path/to/existing-file.ts — [what changes and why]

## Risks
- [what could go wrong]
- [what existing behavior might break]

## Steps
1. [first concrete action]
2. [second concrete action]
3. ...
```

---

## Decision Framework

When choosing between approaches:

| Question | Weight |
|---|---|
| Does a native API solve it? | Highest |
| Does an existing dependency solve it? | High |
| Which has fewer lines of code? | Medium |
| Which is easier to test? | Medium |
| Which is easier to understand in 6 months? | High |

---

## Red Flags — Stop and Re-plan

- "I'll figure it out as I go."
- "It's a small change." (it never is)
- Starting to type before understanding the full requirement.
- Modifying more than 3 files for a "simple" change.
