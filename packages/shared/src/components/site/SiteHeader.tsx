'use client';

import { ChevronDown, ChevronRight, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useId, useRef, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import styled, { css } from 'styled-components';
import {
  isSafeAssetUrl,
  isSafeHref,
  type HeaderSettings,
  type LayoutDeliveryPayload,
} from '../../lib/shared/index';

const compact = '(max-width: 64rem)';

export const DEFAULT_HEADER_SETTINGS: Required<HeaderSettings> = {
  logoUrl: '',
  logoAlt: '',
  phoneLabel: 'Call Us',
  phoneDisplay: '1300 99 WORK (9675)',
  phoneHref: 'tel:1300999675',
  ctaLabel: 'Contact Us',
  ctaHref: '/contact-us/',
  ctaOpenInNewTab: false,
};

const Header = styled.header`
  position: relative;
  z-index: 10;
  container-type: inline-size;
  background: #fff;
  color: #04083e;
  font-family: Arial, sans-serif;
  border-bottom: 1px solid #e5e7eb;
`;

const compactBarStyles = css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 4rem;
  gap: 0.75rem;
  padding-inline: clamp(1rem, 3cqi, 2rem);
`;

const Bar = styled.div<{ $compact?: boolean }>`
  --bar-padding: clamp(1rem, 2.4cqi, 2.25rem);
  --bar-gap: clamp(0.75rem, 1.8cqi, 1.75rem);
  --hero-inset: calc((100cqi - min(100cqi, var(--hero-content-max-width, 68.75rem))) / 2
    + var(--hero-content-padding-x, 1.5rem));
  --logo-track: max(0px, calc(var(--hero-inset) - var(--bar-padding) - var(--bar-gap)));
  display: grid;
  grid-template-columns: minmax(max-content, var(--logo-track)) minmax(0, 1fr) auto;
  column-gap: var(--bar-gap);
  min-height: clamp(68px, 5.6cqi, 96px);
  align-items: center;
  padding-inline: var(--bar-padding);

  @media ${compact} {
    ${compactBarStyles}
  }

  ${({ $compact }) => $compact && compactBarStyles}
`;

const Brand = styled(Link)<{ $compact?: boolean }>`
  width: fit-content;
  flex-shrink: 0;
  font-weight: 700;
  color: inherit;
  text-decoration: none;

  img {
    display: block;
    width: clamp(104px, 9.5cqi, 158px);
    height: auto;
  }

  @media ${compact} {
    img {
      width: clamp(132px, 34vw, 176px);
    }
  }

  ${({ $compact }) =>
    $compact &&
    css`
      img {
        width: 148px;
      }
    `}
`;

const Actions = styled.div<{ $compact?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: clamp(10px, 1.1cqi, 18px);
  margin-left: auto;
  flex-shrink: 0;

  @media ${compact} {
    display: none;
  }

  ${({ $compact }) =>
    $compact &&
    css`
      display: none;
    `}
`;

const Phone = styled.a`
  display: grid;
  text-align: right;
  font-size: clamp(10px, 0.9cqi, 13px);
  font-weight: 600;
  line-height: 1.2;
  white-space: nowrap;
  color: inherit;
  text-decoration: none;
  strong {
    font-weight: 800;
    color: #ef3025;
  }
`;

const Contact = styled(Link)`
  display: inline-grid;
  place-items: center;
  min-height: clamp(32px, 2.7cqi, 40px);
  padding: 0 clamp(12px, 1.35cqi, 20px);
  border-radius: 100vmax;
  background: #030738;
  color: white;
  box-shadow: 0 6px 18px rgb(24 20 84 / 10%);
  font-size: clamp(10px, 0.92cqi, 13px);
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  white-space: nowrap;
  text-decoration: none;
`;

const Toggle = styled.button<{ $compact?: boolean }>`
  display: none;
  width: 44px;
  height: 44px;
  margin-left: auto;
  place-items: center;
  color: #04083e;
  background: transparent;
  border: 0;
  border-radius: 6px;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid #04083e;
    outline-offset: 2px;
  }

  @media ${compact} {
    display: grid;
  }

  ${({ $compact }) =>
    $compact &&
    css`
      display: grid;
    `}
`;

const DesktopNav = styled.nav<{ $compact?: boolean }>`
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  min-width: 0;
  gap: clamp(8px, 1.3cqi, 24px);
  font-size: clamp(10px, 1.05cqi, 14px);
  line-height: 1.2;
  white-space: nowrap;

  > a {
    flex-shrink: 0;
    white-space: nowrap;
    color: inherit;
    text-decoration: none;
  }

  > a:hover,
  > a:focus-visible {
    color: #d62c20;
  }

  a[aria-current='page'] {
    color: #d62c20;
  }

  @media ${compact} {
    display: none;
  }

  ${({ $compact }) =>
    $compact &&
    css`
      display: none;
    `}
`;

const DesktopGroup = styled.div`
  position: relative;
  flex-shrink: 0;
  --menu-inset: 1.75rem;

  > button {
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
    gap: clamp(3px, 0.35cqi, 6px);
    padding: 0;
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    white-space: nowrap;
    cursor: pointer;
  }

  > button svg {
    flex-shrink: 0;
    transition: transform 180ms ease;
  }

  &[data-open='true'] {
    z-index: 2;

    > button {
      color: #d62c20;
    }
    > button svg {
      transform: rotate(180deg);
    }
    > div {
      opacity: 1;
      visibility: visible;
      pointer-events: auto;
      transition-delay: 0ms;
    }
  }

  > div {
    position: absolute;
    isolation: isolate;
    inset: 100% auto auto calc(-1 * var(--menu-inset));
    width: max-content;
    min-width: 21.3rem;
    max-width: 27rem;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transition:
      opacity 180ms ease,
      visibility 0ms linear 180ms;

    &::before {
      content: '';
      position: absolute;
      inset: calc(-3.2rem - 1.5em) 0 0;
      z-index: -1;
      border-radius: 1.4rem;
      background: #fff;
      box-shadow: 0 1rem 3.5rem rgb(20 20 35 / 12%);
      pointer-events: none;
    }
  }

  ul {
    max-height: 65dvh;
    overflow-y: auto;
    margin: 0;
    padding: 1.6rem var(--menu-inset) 1.35rem;
    list-style: none;
    color: #6e6e6e;
    font-size: 1.05rem;
    line-height: 1.4;
    white-space: normal;
  }

  &[data-has-nested='true'] > div > ul {
    max-height: none;
    overflow: visible;
  }

  a {
    display: block;
    padding-block: 0.45rem;
    color: inherit;
    text-decoration: none;
  }

  a:hover,
  a:focus-visible {
    color: #d62c20;
  }

  @media (prefers-reduced-motion: reduce) {
    > button svg,
    > div {
      transition: none;
    }
  }
`;

const DesktopSubgroup = styled.li`
  position: relative;

  > a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  > a svg {
    flex-shrink: 0;
    color: #9ca3af;
    transition: transform 160ms ease, color 160ms ease;
  }

  &:hover > a,
  &:focus-within > a {
    color: #d62c20;
  }

  &:hover > a svg,
  &:focus-within > a svg {
    color: #d62c20;
    transform: translateX(2px);
  }

  > ul {
    position: absolute;
    left: calc(100% + 12px);
    top: -0.95rem;
    z-index: 5;
    min-width: 22rem;
    max-width: 26rem;
    max-height: none;
    overflow: visible;
    padding: 1.1rem 1.5rem;
    border-radius: 1rem;
    background: #fff;
    box-shadow: 0 1rem 3.5rem rgb(20 20 35 / 14%);
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transition:
      opacity 160ms ease,
      visibility 0ms linear 160ms;

    &::before {
      content: '';
      position: absolute;
      inset: 0 auto 0 -18px;
      width: 18px;
    }
  }

  &:hover > ul,
  &:focus-within > ul {
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
    transition-delay: 0ms;
  }

  @media (prefers-reduced-motion: reduce) {
    > a svg,
    > ul {
      transition: none;
    }
  }
`;

const compactMobileNavStyles = css`
  display: grid;
  grid-template-rows: 0fr;
  position: absolute;
  inset: 100% 0 auto;
  z-index: 20;
  background: #04083e;
  color: #ffffff;
  box-shadow: 0 16px 40px rgba(4, 8, 62, 0.35);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition:
    grid-template-rows 220ms cubic-bezier(0.4, 0, 0.2, 1),
    opacity 120ms ease 100ms,
    visibility 0ms linear 220ms;

  &[data-open='true'] {
    grid-template-rows: 1fr;
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
    transition:
      grid-template-rows 240ms cubic-bezier(0.22, 1, 0.36, 1),
      opacity 140ms ease 0ms,
      visibility 0ms linear 0ms;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    &[data-open='true'] {
      transition: none;
    }
  }
`;

const MobileNav = styled.nav<{ $compact?: boolean }>`
  display: none;

  @media ${compact} {
    ${compactMobileNavStyles}
  }

  ${({ $compact }) => $compact && compactMobileNavStyles}
`;

const MobileNavInner = styled.div`
  min-height: 0;
  overflow: hidden;
`;

const MobileNavScroll = styled.div`
  max-height: calc(100dvh - 77px);
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 20px clamp(24px, 5vw, 48px) 32px;

  > ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }
`;

const Row = styled.div`
  display: flex;
  min-height: 64px;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  font-size: 1.18rem;
  font-weight: 400;
  color: #ffffff;

  > a {
    display: flex;
    align-items: center;
    flex: 1;
    min-height: 64px;
    color: inherit;
    text-decoration: none;
  }

  > a:hover,
  > a:focus-visible {
    color: #ff9a40;
  }
`;

const GroupToggle = styled.button`
  display: flex;
  width: 100%;
  min-height: 64px;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 0;
  font: inherit;
  text-align: left;
  color: #ffffff;
  background: transparent;
  border: 0;
  cursor: pointer;

  span:last-child {
    display: grid;
    flex: 0 0 42px;
    height: 42px;
    place-items: center;
    background: #141a52;
    border-radius: 6px;
    color: #ffffff;
    transition: background-color 140ms ease;
  }

  &:hover span:last-child,
  &:focus-visible span:last-child {
    background: #1f276e;
  }

  svg {
    transition: transform 180ms ease;
  }

  &[aria-expanded='true'] svg {
    transform: rotate(180deg);
  }

  @media (prefers-reduced-motion: reduce) {
    svg,
    span:last-child {
      transition: none;
    }
  }
`;

const Submenu = styled.ul`
  list-style: none;
  margin: 0;
  padding: 4px 0 16px 12px;
  color: #ff9a40;

  a {
    display: block;
    width: fit-content;
    padding: 10px 0;
    font-size: 1.02rem;
    color: inherit;
    text-decoration: none;
  }

  a:hover,
  a:focus-visible {
    text-decoration: underline;
  }
`;

const MobileNestedRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;

  > a {
    flex: 1;
    width: auto;
  }

  > button {
    display: grid;
    flex: 0 0 36px;
    height: 36px;
    place-items: center;
    background: #141a52;
    border: 0;
    border-radius: 6px;
    color: #ffffff;
    cursor: pointer;

    svg {
      transition: transform 180ms ease;
    }

    &[aria-expanded='true'] svg {
      transform: rotate(180deg);
    }
  }
`;

const NestedSubmenu = styled.ul`
  list-style: none;
  margin: 0;
  padding: 2px 0 10px 14px;
  color: #e5e7eb;

  a {
    display: block;
    width: fit-content;
    padding: 7px 0;
    font-size: 0.94rem;
    color: inherit;
    text-decoration: none;
  }

  a:hover,
  a:focus-visible {
    color: #ff9a40;
    text-decoration: underline;
  }
`;

type MenuItem = LayoutDeliveryPayload['site']['navigation'][number];

function NavLink({ item, trailing }: { item: MenuItem; trailing?: ReactNode }) {
  const pathname = usePathname();
  const current = pathname && item.href.replace(/\/$/, '') === pathname.replace(/\/$/, '');
  return (
    <Link
      aria-current={current ? 'page' : undefined}
      href={isSafeHref(item.href) ? item.href : '/'}
      target={item.openInNewTab ? '_blank' : undefined}
      rel={item.openInNewTab ? 'noopener noreferrer' : undefined}
    >
      <span>{item.label}</span>
      {trailing}
    </Link>
  );
}

function MobileNestedGroup({ item, children }: { item: MenuItem; children: MenuItem[] }) {
  const [expanded, setExpanded] = useState(false);
  const id = useId();

  return (
    <li>
      <MobileNestedRow>
        <NavLink item={item} />
        <button
          type="button"
          aria-label={`${item.label} submenu`}
          aria-expanded={expanded}
          aria-controls={id}
          onClick={() => setExpanded(!expanded)}
        >
          <ChevronDown size={16} aria-hidden />
        </button>
      </MobileNestedRow>
      <NestedSubmenu id={id} hidden={!expanded}>
        {children.map((grandChild) => (
          <li key={grandChild.id}>
            <NavLink item={grandChild} />
          </li>
        ))}
      </NestedSubmenu>
    </li>
  );
}

function MobileGroup({
  item,
  children,
  childrenOf,
}: {
  item: MenuItem;
  children: MenuItem[];
  childrenOf: (parentId: string) => MenuItem[];
}) {
  const [expanded, setExpanded] = useState(false);
  const id = useId();

  return (
    <li>
      <Row>
        {children.length > 0 ? (
          <GroupToggle
            type="button"
            aria-label={`${item.label} submenu`}
            aria-expanded={expanded}
            aria-controls={id}
            onClick={() => setExpanded(!expanded)}
          >
            <span>{item.label}</span>
            <span>
              <ChevronDown size={20} aria-hidden />
            </span>
          </GroupToggle>
        ) : (
          <NavLink item={item} />
        )}
      </Row>
      {children.length > 0 && (
        <Submenu id={id} hidden={!expanded}>
          <li><NavLink item={{ ...item, label: 'Overview' }} /></li>
          {children.map((child) => {
            const grandChildren = childrenOf(child.id);
            return grandChildren.length > 0 ? (
              <MobileNestedGroup key={child.id} item={child} children={grandChildren} />
            ) : (
              <li key={child.id}>
                <NavLink item={child} />
              </li>
            );
          })}
        </Submenu>
      )}
    </li>
  );
}

export function SiteHeader({
  site,
  forceCompact = false,
  defaultMenuOpen = false,
}: {
  site: Pick<LayoutDeliveryPayload['site'], 'name' | 'logoUrl' | 'navigation' | 'header'>;
  forceCompact?: boolean;
  defaultMenuOpen?: boolean;
}) {
  const pathname = usePathname();
  const [openedAt, setOpenedAt] = useState<string | null>(defaultMenuOpen ? pathname : null);
  const [desktopGroupState, setDesktopGroupState] = useState<{
    id: string;
    pathname: string | null;
  } | null>(null);
  const open = openedAt !== null && openedAt === pathname;
  const desktopGroup =
    desktopGroupState && desktopGroupState.pathname === pathname ? desktopGroupState.id : null;
  const toggleRef = useRef<HTMLButtonElement>(null);
  const id = useId();

  const roots = site.navigation.filter((item) => !item.parentId);
  const contact = roots.find((item) => item.id === 'nav-contact');
  const fallbackContactHref = contact && isSafeHref(contact.href) ? contact.href : '/contact-us/';

  const headerCfg = site.header;
  const resolvedLogoUrl = headerCfg?.logoUrl || site.logoUrl || '';
  const resolvedLogoAlt = headerCfg?.logoAlt || site.name;
  const phoneLabel = headerCfg?.phoneLabel ?? DEFAULT_HEADER_SETTINGS.phoneLabel;
  const phoneDisplay = headerCfg?.phoneDisplay ?? DEFAULT_HEADER_SETTINGS.phoneDisplay;
  const phoneHrefRaw = headerCfg?.phoneHref ?? DEFAULT_HEADER_SETTINGS.phoneHref;
  const phoneHref = phoneHrefRaw && isSafeHref(phoneHrefRaw) ? phoneHrefRaw : '';

  const ctaLabel = headerCfg?.ctaLabel ?? DEFAULT_HEADER_SETTINGS.ctaLabel;
  const ctaHrefRaw = headerCfg?.ctaHref !== undefined ? headerCfg.ctaHref : fallbackContactHref;
  const ctaHref = ctaHrefRaw && isSafeHref(ctaHrefRaw) ? ctaHrefRaw : fallbackContactHref;
  const ctaOpenInNewTab = headerCfg?.ctaOpenInNewTab ?? contact?.openInNewTab ?? false;

  const childrenOf = (parentId: string) =>
    site.navigation.filter((child) => child.parentId === parentId);

  function openDesktopGroup(groupId: string) {
    setDesktopGroupState({ id: groupId, pathname });
  }

  function closeDesktopGroup(groupId: string) {
    setDesktopGroupState((current) => (current?.id === groupId ? null : current));
  }

  return (
    <Header
      data-site-header=""
      data-compact={forceCompact ? 'true' : undefined}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !open) return;
        setOpenedAt(null);
        toggleRef.current?.focus();
      }}
    >
      <Bar $compact={forceCompact}>
        <Brand href="/" $compact={forceCompact} onClick={() => setOpenedAt(null)}>
          {resolvedLogoUrl && isSafeAssetUrl(resolvedLogoUrl) ? (
            <img src={resolvedLogoUrl} alt={resolvedLogoAlt} />
          ) : (
            resolvedLogoAlt
          )}
        </Brand>
        <DesktopNav $compact={forceCompact} aria-label="Primary">
          {roots.map((item) => {
            const children = childrenOf(item.id);
            const hasNested = children.some((child) => childrenOf(child.id).length > 0);
            const expanded = desktopGroup === item.id;
            const panelId = `${id}-desktop-${item.id}`;
            return children.length === 0 ? (
              <NavLink key={item.id} item={item} />
            ) : (
              <DesktopGroup
                key={item.id}
                data-open={expanded}
                data-has-nested={hasNested ? 'true' : undefined}
                onPointerEnter={(event) => {
                  if (event.pointerType === 'mouse') openDesktopGroup(item.id);
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType === 'mouse') closeDesktopGroup(item.id);
                }}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    closeDesktopGroup(item.id);
                  }
                }}
                onKeyDown={(event) => {
                  if (event.key !== 'Escape' || !expanded) return;
                  event.stopPropagation();
                  event.currentTarget.querySelector('button')?.focus();
                  closeDesktopGroup(item.id);
                }}
              >
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  onClick={() => (expanded ? closeDesktopGroup(item.id) : openDesktopGroup(item.id))}
                >
                  {item.label}
                  <ChevronDown size={14} aria-hidden />
                </button>
                <div id={panelId} inert={!expanded}>
                  <ul>
                    <li><NavLink item={{ ...item, label: 'Overview' }} /></li>
                    {children.map((child) => {
                      const grandChildren = childrenOf(child.id);
                      return grandChildren.length > 0 ? (
                        <DesktopSubgroup key={child.id}>
                          <NavLink item={child} trailing={<ChevronRight size={15} aria-hidden />} />
                          <ul>
                            {grandChildren.map((grandChild) => (
                              <li key={grandChild.id}>
                                <NavLink item={grandChild} />
                              </li>
                            ))}
                          </ul>
                        </DesktopSubgroup>
                      ) : (
                        <li key={child.id}>
                          <NavLink item={child} />
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </DesktopGroup>
            );
          })}
        </DesktopNav>
        <Actions $compact={forceCompact}>
          {phoneDisplay && phoneHref ? (
            <Phone href={phoneHref}>
              {phoneLabel ? <span>{phoneLabel}</span> : null}
              <strong>{phoneDisplay}</strong>
            </Phone>
          ) : null}
          {ctaLabel ? (
            <Contact
              data-site-contact=""
              href={ctaHref}
              target={ctaOpenInNewTab ? '_blank' : undefined}
              rel={ctaOpenInNewTab ? 'noopener noreferrer' : undefined}
            >
              {ctaLabel}
            </Contact>
          ) : null}
        </Actions>
        {roots.length > 0 && (
          <Toggle
            ref={toggleRef}
            $compact={forceCompact}
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls={id}
            onClick={() => setOpenedAt(open ? null : pathname)}
          >
            {open ? <X size={26} strokeWidth={1.75} aria-hidden /> : <Menu size={26} strokeWidth={1.75} aria-hidden />}
          </Toggle>
        )}
      </Bar>
      <MobileNav
        id={id}
        $compact={forceCompact}
        data-open={open}
        inert={!open}
        aria-hidden={open ? undefined : true}
        aria-label="Primary"
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest('a')) {
            setOpenedAt(null);
            toggleRef.current?.focus();
          }
        }}
      >
        <MobileNavInner>
          <MobileNavScroll>
            <ul>
              {roots.map((item) => (
                <MobileGroup
                  key={item.id}
                  item={item}
                  children={childrenOf(item.id)}
                  childrenOf={childrenOf}
                />
              ))}
            </ul>
          </MobileNavScroll>
        </MobileNavInner>
      </MobileNav>
    </Header>
  );
}
