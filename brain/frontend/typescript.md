# TypeScript Standards

Never use:

- any
- unknown without narrowing
- implicit any

Prefer:

- interfaces for objects
- type for unions
- generics
- utility types

Enable:

- strict typing

Every exported function must have explicit types.

Avoid unsafe assertions.

Prefer inference only when obvious.