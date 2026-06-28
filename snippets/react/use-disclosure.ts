/**
 * useDisclosure
 * Controls the open/closed state of modals, dialogs, dropdowns.
 *
 * Usage:
 *   const { isOpen, open, close, toggle } = useDisclosure();
 */

import { useCallback, useState } from "react";

interface DisclosureState {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
}

export function useDisclosure(initialOpen = false): DisclosureState {
  const [isOpen, setIsOpen] = useState(initialOpen);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen((v) => !v), []);

  return { isOpen, open, close, toggle };
}
