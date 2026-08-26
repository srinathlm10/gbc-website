/*
 * Minimal toast store. A module level subscriber list, no browser storage,
 * no context provider needed at the call site.
 */

import * as React from 'react';

import type { ToastProps } from '@/components/ui/toast';

const TOAST_LIMIT = 3;
const TOAST_REMOVE_DELAY = 6000;

/* Omit title so it can carry rich content, not just the HTML title attribute. */
export interface ToasterToast extends Omit<ToastProps, 'title'> {
  id: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

let count = 0;

function nextId(): string {
  count = (count + 1) % Number.MAX_SAFE_INTEGER;
  return count.toString();
}

let memoryState: { toasts: ToasterToast[] } = { toasts: [] };
const listeners: ((state: { toasts: ToasterToast[] }) => void)[] = [];

function setState(next: { toasts: ToasterToast[] }) {
  memoryState = next;
  for (const listener of listeners) listener(memoryState);
}

function dismiss(toastId: string) {
  setState({
    toasts: memoryState.toasts.map((t) =>
      t.id === toastId ? { ...t, open: false } : t,
    ),
  });
  window.setTimeout(() => {
    setState({ toasts: memoryState.toasts.filter((t) => t.id !== toastId) });
  }, 200);
}

type ToastInput = Omit<ToasterToast, 'id' | 'open' | 'onOpenChange'>;

export function toast(props: ToastInput) {
  const id = nextId();

  setState({
    toasts: [
      {
        ...props,
        id,
        open: true,
        onOpenChange: (open: boolean) => {
          if (!open) dismiss(id);
        },
      },
      ...memoryState.toasts,
    ].slice(0, TOAST_LIMIT),
  });

  window.setTimeout(() => dismiss(id), TOAST_REMOVE_DELAY);

  return { id, dismiss: () => dismiss(id) };
}

export function useToast() {
  const [state, setLocalState] = React.useState(memoryState);

  React.useEffect(() => {
    listeners.push(setLocalState);
    return () => {
      const index = listeners.indexOf(setLocalState);
      if (index > -1) listeners.splice(index, 1);
    };
  }, []);

  return { toasts: state.toasts, toast, dismiss };
}
