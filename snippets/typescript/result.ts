/**
 * Result<T, E>
 * A discriminated union for operations that can succeed or fail.
 * Avoids throwing for expected failures.
 *
 * Usage:
 *   function divide(a: number, b: number): Result<number> {
 *     if (b === 0) return err("Division by zero");
 *     return ok(a / b);
 *   }
 *
 *   const result = divide(10, 2);
 *   if (result.ok) console.log(result.value);
 *   else console.error(result.error);
 */

export type Result<T, E = string> =
  | { ok: true; value: T }
  | { ok: false; error: E };

export function ok<T>(value: T): Result<T, never> {
  return { ok: true, value };
}

export function err<E = string>(error: E): Result<never, E> {
  return { ok: false, error };
}
