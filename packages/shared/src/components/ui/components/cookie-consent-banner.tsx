'use client';

import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { isSafeHref, type CookieConsentSettings } from '../../../lib/shared/index';
import { Switch } from './Overlays';
import {
  openCookiePreferences,
  readConsentCookie,
  subscribeConsentChange,
  subscribeCookiePreferencesOpen,
  writeConsentCookie,
} from './cookie-consent';
import * as S from './cookie-consent-banner.styles';

export interface CookieConsentBannerProps {
  config?: CookieConsentSettings | null;
}

interface ConsentChoices {
  analytics: boolean;
  marketing: boolean;
}

interface BannerState {
  /** The visitor asked to change an existing choice via `openCookiePreferences()`. */
  reopened: boolean;
  expanded: boolean;
  /** Monotonic counter incremented on every open request so focus reliably moves to the dialog. */
  focusTrigger: number;
  /** Unsaved toggle values; `null` means "use the stored or default choices". */
  draft: ConsentChoices | null;
}

const CLOSED: BannerState = { reopened: false, expanded: false, focusTrigger: 0, draft: null };

function readCookieSnapshot(): string {
  return document.cookie;
}

function readServerCookieSnapshot(): null {
  return null;
}

/**
 * Bottom-of-page consent bar. Shown when consent is enabled and the visitor has no stored
 * choice for the current `consentVersion`. Saving writes the `nobs_consent` cookie and
 * dispatches `nobs:consent-change` so analytics loaders react without a reload.
 */
export function CookieConsentBanner({ config }: CookieConsentBannerProps) {
  const titleId = useId();
  const descriptionId = useId();
  const preferencesId = useId();
  const analyticsId = useId();
  const marketingId = useId();
  const essentialId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const [state, setState] = useState<BannerState>(CLOSED);
  // `null` on the server and during hydration, so the banner never renders into SSR HTML.
  const cookieSnapshot = useSyncExternalStore(subscribeConsentChange, readCookieSnapshot, readServerCookieSnapshot);

  const enabled = config?.enabled === true;

  useEffect(() => {
    if (!enabled) return;
    return subscribeCookiePreferencesOpen(() => {
      returnFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setState((prev) => ({
        reopened: true,
        expanded: true,
        focusTrigger: prev.focusTrigger + 1,
        draft: null,
      }));
    });
  }, [enabled]);

  useEffect(() => {
    if (state.focusTrigger > 0) panelRef.current?.focus();
  }, [state.focusTrigger]);

  if (!config || !enabled || cookieSnapshot === null) return null;

  const stored = readConsentCookie(config.consentVersion);
  if (stored && !state.reopened) return null;

  const baseChoices: ConsentChoices = {
    analytics: stored?.analytics ?? config.defaultAnalytics,
    marketing: stored?.marketing ?? config.defaultMarketing,
  };
  const choices: ConsentChoices = state.draft ?? baseChoices;

  function restoreReturnFocus() {
    returnFocusRef.current?.focus();
    returnFocusRef.current = null;
  }

  function close() {
    setState(CLOSED);
    restoreReturnFocus();
  }

  function save(next: ConsentChoices) {
    if (!config) return;
    writeConsentCookie({
      version: config.consentVersion,
      analytics: next.analytics,
      marketing: next.marketing,
      updatedAt: new Date().toISOString(),
    });
    close();
  }

  function updateChoice(key: keyof ConsentChoices, value: boolean) {
    setState((prev) => ({ ...prev, draft: { ...(prev.draft ?? baseChoices), [key]: value } }));
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'Escape') return;
    if (stored) {
      event.stopPropagation();
      close();
    } else if (state.expanded) {
      event.stopPropagation();
      setState((prev) => ({ ...prev, reopened: false, expanded: false }));
      restoreReturnFocus();
    }
  }

  const trimmedPolicyUrl = config.privacyPolicyUrl.trim();
  const policyHref = trimmedPolicyUrl && isSafeHref(trimmedPolicyUrl) ? trimmedPolicyUrl : '';

  return (
    <S.Root>
      <S.Panel
        ref={panelRef}
        role="dialog"
        aria-modal="false"
        aria-labelledby={config.bannerTitle ? titleId : undefined}
        aria-label={config.bannerTitle ? undefined : 'Cookie consent'}
        aria-describedby={descriptionId}
        tabIndex={-1}
        onKeyDown={handleKeyDown}
        data-cookie-consent-banner=""
      >
        <S.Summary>
          <S.Copy>
            {config.bannerTitle ? <S.Title id={titleId}>{config.bannerTitle}</S.Title> : null}
            <S.Description id={descriptionId}>
              {config.bannerDescription}
              {policyHref ? (
                <>
                  {' '}
                  <S.PolicyLink href={policyHref}>{config.privacyPolicyLabel || 'Privacy Policy'}</S.PolicyLink>
                </>
              ) : null}
            </S.Description>
          </S.Copy>
          <S.Actions>
            <S.ActionButton
              type="button"
              $variant="ghost"
              aria-expanded={state.expanded}
              aria-controls={state.expanded ? preferencesId : undefined}
              onClick={() => setState((prev) => ({ ...prev, expanded: !prev.expanded }))}
            >
              {config.customizeLabel || 'Customize'}
            </S.ActionButton>
            <S.ActionButton type="button" $variant="outline" onClick={() => save({ analytics: false, marketing: false })}>
              {config.rejectAllLabel || 'Reject non-essential'}
            </S.ActionButton>
            <S.ActionButton type="button" $variant="primary" onClick={() => save({ analytics: true, marketing: true })}>
              {config.acceptAllLabel || 'Accept all'}
            </S.ActionButton>
          </S.Actions>
        </S.Summary>

        {state.expanded ? (
          <S.Preferences id={preferencesId}>
            <S.PreferencesLegend>Cookie preferences</S.PreferencesLegend>
            <S.Category>
              <S.CategoryText>
                <S.CategoryLabel htmlFor={essentialId}>Essential</S.CategoryLabel>
                <S.CategoryHint>Required for the site to work. Always on.</S.CategoryHint>
              </S.CategoryText>
              <Switch id={essentialId} checked disabled />
            </S.Category>
            <S.Category>
              <S.CategoryText>
                <S.CategoryLabel htmlFor={analyticsId}>Analytics</S.CategoryLabel>
                <S.CategoryHint>{config.analyticsDescription}</S.CategoryHint>
              </S.CategoryText>
              <Switch
                id={analyticsId}
                checked={choices.analytics}
                onCheckedChange={(checked) => updateChoice('analytics', checked)}
              />
            </S.Category>
            <S.Category>
              <S.CategoryText>
                <S.CategoryLabel htmlFor={marketingId}>Marketing</S.CategoryLabel>
                <S.CategoryHint>{config.marketingDescription}</S.CategoryHint>
              </S.CategoryText>
              <Switch
                id={marketingId}
                checked={choices.marketing}
                onCheckedChange={(checked) => updateChoice('marketing', checked)}
              />
            </S.Category>
            <S.PreferencesFooter>
              {stored ? (
                <S.ActionButton type="button" $variant="ghost" onClick={close}>
                  Cancel
                </S.ActionButton>
              ) : null}
              <S.ActionButton type="button" $variant="primary" onClick={() => save(choices)}>
                Save preferences
              </S.ActionButton>
            </S.PreferencesFooter>
          </S.Preferences>
        ) : null}
      </S.Panel>
    </S.Root>
  );
}

export interface CookieSettingsButtonProps {
  children?: ReactNode;
  className?: string;
}

/** Text-style button that reopens the consent banner so visitors can change their choice. */
export function CookieSettingsButton({ children = 'Cookie Settings', className }: CookieSettingsButtonProps) {
  return (
    <S.SettingsButton type="button" className={className} onClick={openCookiePreferences}>
      {children}
    </S.SettingsButton>
  );
}
