/**
 * useDebounce
 * Returns a debounced version of a value.
 * Useful for search inputs — delays API calls until the user stops typing.
 *
 * Usage:
 *   const debouncedQuery = useDebounce(query, 400);
 */

import { useEffect, useState } from "react";

export function useDebounce<T>(value: T, delayMs: number): T {
  const [debounced, setDebounced] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(timer);
  }, [value, delayMs]);

  return debounced;
}
