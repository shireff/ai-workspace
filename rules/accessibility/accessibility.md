# Accessibility Rules

Accessibility is not optional. Every component ships accessible or it does not ship.

## Semantic HTML First

```tsx
// ✅ Semantic elements
<nav aria-label="Main navigation">
<main>
<article>
<section aria-labelledby="section-title">
<button type="button">Action</button>
<a href="/page">Link</a>

// ❌ Div soup
<div onClick={handleClick}>Click me</div>
<div class="nav">...</div>
```

## Interactive Elements

```tsx
// ✅ Keyboard accessible — button handles Enter and Space natively
<button type="button" onClick={onDelete} aria-label="Delete item">
  <TrashIcon aria-hidden="true" />
</button>

// ❌ Div as button — no keyboard, no screen reader role
<div onClick={onDelete}>Delete</div>
```

## ARIA — Use Only When Necessary

```tsx
// ✅ ARIA only when semantic HTML is insufficient
<div role="dialog" aria-modal="true" aria-labelledby="dialog-title">
  <h2 id="dialog-title">Confirm Delete</h2>
</div>

// ✅ aria-live for dynamic content
<div aria-live="polite" aria-atomic="true">
  {statusMessage}
</div>

// ❌ Redundant ARIA — semantic already provides the role
<button role="button">Submit</button>
<nav role="navigation">...</nav>
```

## Forms

```tsx
// ✅ Every input has a visible label
<label htmlFor="email">Email address</label>
<input
  id="email"
  type="email"
  aria-describedby="email-error"
  aria-invalid={!!errors.email}
/>
{errors.email && (
  <span id="email-error" role="alert">
    {errors.email.message}
  </span>
)}

// ❌ Placeholder-only label
<input type="email" placeholder="Email address" />
```

## Focus Management

```tsx
// ✅ Visible focus ring — never remove outline without replacement
button:focus-visible {
  outline: 2px solid #0070f3;
  outline-offset: 2px;
}

// ❌ Removing focus ring entirely
button:focus { outline: none; }
```

## Images

```tsx
// ✅ Meaningful image
<Image src="/avatar.jpg" alt="User avatar for John Smith" width={40} height={40} />

// ✅ Decorative image
<Image src="/divider.svg" alt="" aria-hidden="true" width={100} height={2} />
```

## Color

- Never use color alone to convey information.
- Error states need an icon or text, not just a red border.
- Minimum contrast ratio: 4.5:1 for normal text, 3:1 for large text.

## Heading Hierarchy

```tsx
// ✅ One h1 per page, logical nesting
<h1>Page Title</h1>
  <h2>Section</h2>
    <h3>Subsection</h3>

// ❌ Skipping levels or multiple h1
<h1>Title</h1>
<h3>Skipped h2</h3>
<h1>Second h1</h1>
```
