# Testing Rules

Stack: Vitest + Testing Library + MSW

## What to Test

- Component rendering and user interactions.
- Custom hook logic.
- Utility functions (pure functions — easiest to test).
- API service functions with mocked HTTP.
- Form validation schemas.

## Component Tests

```tsx
// ✅ Test what users see and do — not implementation details
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Button } from "./Button";

describe("Button", () => {
  it("renders with label", () => {
    render(<Button label="Submit" onClick={() => {}} />);
    expect(screen.getByRole("button", { name: "Submit" })).toBeInTheDocument();
  });

  it("calls onClick when clicked", async () => {
    const handleClick = vi.fn();
    render(<Button label="Submit" onClick={handleClick} />);
    await userEvent.click(screen.getByRole("button"));
    expect(handleClick).toHaveBeenCalledOnce();
  });

  it("is disabled when disabled prop is true", () => {
    render(<Button label="Submit" onClick={() => {}} disabled />);
    expect(screen.getByRole("button")).toBeDisabled();
  });
});
```

## Hook Tests

```ts
// ✅ Use renderHook for custom hooks
import { renderHook, waitFor } from "@testing-library/react";
import { QueryClientWrapper } from "@/tests/utils";
import { useUser } from "./useUser";

it("fetches user by id", async () => {
  const { result } = renderHook(() => useUser("user-1"), {
    wrapper: QueryClientWrapper,
  });
  await waitFor(() => expect(result.current.isSuccess).toBe(true));
  expect(result.current.data?.name).toBe("John");
});
```

## Schema Tests

```ts
// ✅ Test Zod schemas with valid and invalid input
import { describe, it, expect } from "vitest";
import { createUserSchema } from "./user.schema";

describe("createUserSchema", () => {
  it("accepts valid input", () => {
    const result = createUserSchema.safeParse({
      name: "John",
      email: "john@example.com",
    });
    expect(result.success).toBe(true);
  });

  it("rejects invalid email", () => {
    const result = createUserSchema.safeParse({ name: "John", email: "not-email" });
    expect(result.success).toBe(false);
    expect(result.error?.flatten().fieldErrors.email).toBeDefined();
  });
});
```

## Forbidden

```ts
// ❌ Testing implementation details
expect(component.state.isOpen).toBe(true);
expect(wrapper.find("Button").props().onClick).toBeDefined();

// ❌ Snapshot tests for everything — fragile, uninformative
expect(wrapper).toMatchSnapshot();

// ❌ No assertions
it("renders without crashing", () => {
  render(<Component />);
  // no expect — proves nothing
});
```
