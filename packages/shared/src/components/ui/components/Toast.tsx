'use client';

import * as ToastPrimitive from '@radix-ui/react-toast';
import { X } from 'lucide-react';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import styled, { keyframes } from 'styled-components';

export const MAX_VISIBLE_TOASTS = 5;
export const TOAST_EXIT_ANIMATION_MS = 200;

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  variant?: 'default' | 'success' | 'destructive';
}

interface ToastRecord extends ToastItem {
  open: boolean;
}

interface ToastContextValue {
  toast: (item: Omit<ToastItem, 'id'>) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const toastSlideIn = keyframes`
  from {
    opacity: 0;
    transform: translateX(16px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const toastFadeOut = keyframes`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(16px);
  }
`;

const ToastViewportStyled = styled(ToastPrimitive.Viewport)`
  position: fixed;
  bottom: 20px;
  right: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 360px;
  max-width: calc(100vw - 32px);
  z-index: 100;
  list-style: none;
  margin: 0;
  padding: 0;
`;

const ToastRootStyled = styled(ToastPrimitive.Root)<{
  $variant?: 'default' | 'success' | 'destructive';
}>`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid
    ${({ theme, $variant }) => {
      if ($variant === 'destructive') return theme.colors.destructive;
      if ($variant === 'success') return theme.colors.success;
      return theme.colors.borderStrong;
    }};
  border-radius: ${({ theme }) => theme.radii.md};
  box-shadow: ${({ theme }) => theme.shadows.lg};
  padding: 12px 14px;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;

  &[data-state='open'] {
    animation: ${toastSlideIn} 150ms ease-out;
  }

  &[data-state='closed'] {
    animation: ${toastFadeOut} ${TOAST_EXIT_ANIMATION_MS}ms ease-in forwards;
  }
`;

const ToastBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
  min-width: 0;
`;

const ToastTitleStyled = styled(ToastPrimitive.Title)`
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.foreground};
`;

const ToastDescStyled = styled(ToastPrimitive.Description)`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.mutedForeground};
`;

const ToastCloseButton = styled(ToastPrimitive.Close)`
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: ${({ theme }) => theme.radii.sm};
  background: transparent;
  color: ${({ theme }) => theme.colors.mutedForeground};
  cursor: pointer;
  padding: 0;

  &:hover {
    background: ${({ theme }) => theme.colors.surfaceMuted};
    color: ${({ theme }) => theme.colors.foreground};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.ring};
    outline-offset: 2px;
  }
`;

type ToastListener = (item: Omit<ToastItem, 'id'>) => void;

function ToastListHost({
  registerListener,
}: {
  registerListener: (listener: ToastListener | null) => void;
}) {
  const [items, setItems] = useState<ToastRecord[]>([]);
  const idCounterRef = useRef(0);
  const timersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      for (const handle of timers.values()) {
        clearTimeout(handle);
      }
      timers.clear();
    };
  }, []);

  const pushToast = useCallback((item: Omit<ToastItem, 'id'>) => {
    idCounterRef.current += 1;
    const id = `${Date.now()}-${idCounterRef.current}-${Math.random().toString(36).slice(2, 7)}`;
    setItems((prev) => {
      const next = [...prev, { ...item, id, open: true }];
      if (next.length <= MAX_VISIBLE_TOASTS) {
        return next;
      }
      const dropped = next.slice(0, next.length - MAX_VISIBLE_TOASTS);
      for (const removed of dropped) {
        const timer = timersRef.current.get(removed.id);
        if (timer !== undefined) {
          clearTimeout(timer);
          timersRef.current.delete(removed.id);
        }
      }
      return next.slice(-MAX_VISIBLE_TOASTS);
    });
  }, []);

  useEffect(() => {
    registerListener(pushToast);
    return () => registerListener(null);
  }, [pushToast, registerListener]);

  const dismiss = useCallback((id: string) => {
    setItems((prev) => prev.map((x) => (x.id === id ? { ...x, open: false } : x)));

    if (timersRef.current.has(id)) {
      return;
    }

    const handle = setTimeout(() => {
      timersRef.current.delete(id);
      setItems((prev) => prev.filter((x) => x.id !== id));
    }, TOAST_EXIT_ANIMATION_MS);

    timersRef.current.set(id, handle);
  }, []);

  return (
    <>
      {items.map((item) => (
        <ToastRootStyled
          key={item.id}
          $variant={item.variant}
          open={item.open}
          onOpenChange={(open) => {
            if (!open) dismiss(item.id);
          }}
        >
          <ToastBody>
            <ToastTitleStyled>{item.title}</ToastTitleStyled>
            {item.description ? <ToastDescStyled>{item.description}</ToastDescStyled> : null}
          </ToastBody>
          <ToastCloseButton aria-label="Dismiss notification">
            <X size={14} aria-hidden="true" />
          </ToastCloseButton>
        </ToastRootStyled>
      ))}
      <ToastViewportStyled />
    </>
  );
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const listenerRef = useRef<ToastListener | null>(null);

  const registerListener = useCallback((listener: ToastListener | null) => {
    listenerRef.current = listener;
  }, []);

  const toast = useCallback((item: Omit<ToastItem, 'id'>) => {
    listenerRef.current?.(item);
  }, []);

  const contextValue = useMemo<ToastContextValue>(() => ({ toast }), [toast]);

  return (
    <ToastContext.Provider value={contextValue}>
      <ToastPrimitive.Provider swipeDirection="right" duration={3600}>
        {children}
        <ToastListHost registerListener={registerListener} />
      </ToastPrimitive.Provider>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used inside ToastProvider');
  }
  return ctx;
}
