'use client';

import { useEffect, useRef } from 'react';
import styled from 'styled-components';

const TURNSTILE_SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

type TurnstileTheme = 'auto' | 'light' | 'dark';

interface TurnstileRenderOptions {
  sitekey: string;
  theme?: TurnstileTheme;
  callback?: (token: string) => void;
  'error-callback'?: (errorCode: string) => void;
  'expired-callback'?: () => void;
  'timeout-callback'?: () => void;
}

interface TurnstileApi {
  render: (container: HTMLElement, options: TurnstileRenderOptions) => string;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

let turnstileScriptPromise: Promise<TurnstileApi> | null = null;

/** Loads Cloudflare's Turnstile script once per page (no npm dependency). */
function loadTurnstileScript(): Promise<TurnstileApi> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (turnstileScriptPromise) return turnstileScriptPromise;

  turnstileScriptPromise = new Promise<TurnstileApi>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${TURNSTILE_SCRIPT_SRC}"]`
    );
    if (existing) {
      // Remove stale script left behind by an earlier failed load before retrying.
      existing.remove();
    }
    const script = document.createElement('script');
    const fail = (message: string) => {
      turnstileScriptPromise = null;
      script.remove();
      reject(new Error(message));
    };
    script.addEventListener(
      'load',
      () => {
        if (window.turnstile) resolve(window.turnstile);
        else fail('Turnstile script loaded without exposing window.turnstile');
      },
      { once: true }
    );
    script.addEventListener('error', () => fail('Turnstile script failed to load'), { once: true });
    script.src = TURNSTILE_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);
  });
  return turnstileScriptPromise;
}

const WidgetContainer = styled.div`
  /* Reserve the widget's rendered height to avoid layout shift. */
  min-height: 65px;
`;

export interface TurnstileWidgetProps {
  siteKey: string;
  /** Receives a fresh token on success, or null when it expires, errors, or resets. */
  onToken: (token: string | null) => void;
  /** Receives a user-facing message when the challenge cannot load or errors. */
  onError?: (message: string) => void;
  /** Change this value to reset the widget (tokens are single-use). */
  resetKey?: number;
  theme?: TurnstileTheme;
}

/** Cloudflare Turnstile challenge rendered explicitly into a container element. */
export function TurnstileWidget({
  siteKey,
  onToken,
  onError,
  resetKey = 0,
  theme = 'auto',
}: TurnstileWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const onTokenRef = useRef(onToken);
  const onErrorRef = useRef(onError);
  const lastResetKeyRef = useRef(resetKey);

  useEffect(() => {
    onTokenRef.current = onToken;
    onErrorRef.current = onError;
  });

  useEffect(() => {
    let cancelled = false;
    loadTurnstileScript()
      .then((api) => {
        const container = containerRef.current;
        if (cancelled || !container) return;
        const widgetId = api.render(container, {
          sitekey: siteKey,
          theme,
          callback: (token) => onTokenRef.current(token),
          'expired-callback': () => {
            onTokenRef.current(null);
            api.reset(widgetId);
          },
          'timeout-callback': () => onTokenRef.current(null),
          'error-callback': () => {
            onTokenRef.current(null);
            onErrorRef.current?.('Bot verification failed to load. Please refresh and try again.');
          },
        });
        widgetIdRef.current = widgetId;
      })
      .catch(() => {
        if (!cancelled) {
          onErrorRef.current?.('Bot verification could not be loaded. Check your connection and try again.');
        }
      });

    return () => {
      cancelled = true;
      const widgetId = widgetIdRef.current;
      widgetIdRef.current = null;
      if (widgetId && window.turnstile) window.turnstile.remove(widgetId);
    };
  }, [siteKey, theme]);

  useEffect(() => {
    if (lastResetKeyRef.current === resetKey) return;
    lastResetKeyRef.current = resetKey;
    const widgetId = widgetIdRef.current;
    if (widgetId && window.turnstile) window.turnstile.reset(widgetId);
    onTokenRef.current(null);
  }, [resetKey]);

  return <WidgetContainer ref={containerRef} />;
}
