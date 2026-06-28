/**
 * assert
 * Runtime assertion for invariants.
 * Throws a typed error if the condition is false.
 * After calling assert(x), TypeScript narrows x to NonNullable.
 *
 * Usage:
 *   const user = getUser(id);
 *   assert(user, `User ${id} not found`);
 *   user.name; // TypeScript knows user is defined here
 */

export function assert(
  condition: unknown,
  message: string
): asserts condition {
  if (!condition) {
    throw new Error(message);
  }
}
