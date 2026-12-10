'use client';

import { ChevronDown } from 'lucide-react';
import type { ComponentProps, ComponentType } from 'react';
import styled from 'styled-components';
import { isSafeHref, type LayoutDeliveryPayload } from '../../../lib/shared/index';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './Overlays';

const Header = styled.header`
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};
`;

const Inner = styled.div`
  width: 100%;
  max-width: 68.75rem;
  min-height: 4rem;
  margin-inline: auto;
  padding: 0.75rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.75rem 1rem;

  > a {
    font-weight: 700;
    letter-spacing: -0.02em;
  }
`;

const Menu = styled.ul`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.375rem 1.25rem;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.mutedForeground};

  > li {
    display: flex;
    align-items: center;
  }

  a:hover {
    color: ${({ theme }) => theme.colors.foreground};
  }
`;

const SubmenuToggle = styled.button`
  display: inline-grid;
  place-items: center;
  margin-inline-start: 0.125rem;
  width: 1.5rem;
  height: 1.5rem;
  padding: 0;
  border: 0;
  border-radius: 0.25rem;
  background: transparent;
  color: inherit;
  cursor: pointer;

  &:hover, &[data-state='open'] {
    background: ${({ theme }) => theme.colors.surfaceMuted};
  }
`;

type HeaderLink = ComponentType<ComponentProps<'a'> & { href: string }>;
type MenuItem = LayoutDeliveryPayload['site']['navigation'][number];

function linkProps(item: MenuItem) {
  return {
    href: isSafeHref(item.href) ? item.href : '/',
    target: item.openInNewTab ? '_blank' : undefined,
    rel: item.openInNewTab ? 'noopener noreferrer' : undefined,
  };
}

export function NavigationHeader({ name, navigation, linkComponent: Link }: {
  name: string;
  navigation: readonly MenuItem[];
  linkComponent: HeaderLink;
}) {
  const rootIds = new Set(navigation.filter((item) => !item.parentId).map((item) => item.id));
  const roots = navigation.filter((item) => !item.parentId || !rootIds.has(item.parentId));

  return (
    <Header>
      <Inner>
        <Link href="/">{name}</Link>
        <nav aria-label="Primary">
          <Menu>
            {roots.map((item) => {
              const children = rootIds.has(item.id)
                ? navigation.filter((child) => child.parentId === item.id)
                : [];
              return (
                <li key={item.id}>
                  <Link {...linkProps(item)}>{item.label}</Link>
                  {children.length > 0 && (
                    <DropdownMenu modal={false}>
                      <DropdownMenuTrigger asChild>
                        <SubmenuToggle type="button" aria-label={`${item.label} submenu`}>
                          <ChevronDown size={14} aria-hidden />
                        </SubmenuToggle>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="start" sideOffset={4} collisionPadding={8}
                        style={{ maxHeight: 'var(--radix-dropdown-menu-content-available-height)', overflowY: 'auto' }}>
                        {children.map((child) => (
                          <DropdownMenuItem key={child.id} asChild>
                            <Link {...linkProps(child)}>{child.label}</Link>
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  )}
                </li>
              );
            })}
          </Menu>
        </nav>
      </Inner>
    </Header>
  );
}
