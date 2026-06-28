# Prompt: Generate React Component

Use this prompt to generate a production-ready React component.

---

## Prompt

```
Create a React component called [ComponentName].

Requirements:
- [describe what the component does]
- [list any props it receives]
- [describe any user interactions]

Stack: React 19, TypeScript, Tailwind CSS.

Rules:
- Functional component with typed props interface.
- No any. No placeholder code.
- Accessible: semantic HTML, keyboard navigation, proper ARIA if needed.
- Exported as named export.
- Props must be optional where it makes sense with sensible defaults.
```

---

## Example Output Shape

```tsx
interface [ComponentName]Props {
  // typed props here
}

export function [ComponentName]({ ... }: [ComponentName]Props) {
  return (
    // semantic, accessible JSX
  );
}
```
