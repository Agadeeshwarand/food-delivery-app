import { createContext, ReactNode, useContext, useMemo, useState } from 'react';

export type ToastType = 'success' | 'info' | 'error';

export type Toast = {
  id: string;
  type: ToastType;
  message: string;
};

type ToastContextValue = {
  toasts: Toast[];
  push: (message: string, type?: ToastType) => void;
  remove: (id: string) => void;
};

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

function id() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const remove = (toastId: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== toastId));
  };

  const push = (message: string, type: ToastType = 'info') => {
    const toast: Toast = { id: id(), type, message };
    setToasts((prev) => [...prev, toast].slice(-3));
    window.setTimeout(() => remove(toast.id), 2600);
  };

  const value = useMemo(() => ({ toasts, push, remove }), [toasts]);

  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within a ToastProvider');
  return ctx;
}

