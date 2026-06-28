/**
 * renderWithProviders
 * Wraps a component with QueryClient and any other required providers for tests.
 *
 * Usage:
 *   renderWithProviders(<UserCard userId="1" />);
 *
 * Or use the QueryClientWrapper directly with renderHook:
 *   renderHook(() => useUser("1"), { wrapper: QueryClientWrapper });
 */

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, type RenderOptions } from "@testing-library/react";
import type { ReactElement, ReactNode } from "react";

function createTestQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: { retry: false, staleTime: 0 },
      mutations: { retry: false },
    },
  });
}

export function QueryClientWrapper({ children }: { children: ReactNode }) {
  const queryClient = createTestQueryClient();
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}

export function renderWithProviders(
  ui: ReactElement,
  options?: Omit<RenderOptions, "wrapper">
) {
  return render(ui, { wrapper: QueryClientWrapper, ...options });
}
