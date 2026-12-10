'use client';

import {
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  Search,
  Tag,
  X,
} from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import styled, { css, keyframes } from 'styled-components';
import {
  isSafeExtensionEndpoint,
  isSafeHref,
  type DirectoryFeedItem,
  type DirectoryFeedResponse,
} from '../../../lib/shared/index';
import { Badge } from './Surfaces';

export interface DirectoryFeedProps {
  heading?: string;
  subheading?: string;
  endpoint?: string;
  apiBaseUrl?: string;
  searchPlaceholder?: string;
  categoryLabel?: string;
  locationLabel?: string;
  emptyMessage?: string;
  pageSize?: number;
  columns?: 1 | 2 | 3;
  showSearch?: boolean;
  showCategoryFilter?: boolean;
  showLocationFilter?: boolean;
  ctaLabel?: string;
  /** Optional static items for offline preview/demo mode (skips remote fetch when provided). */
  initialItems?: readonly DirectoryFeedItem[];
  className?: string;
}

type FeedState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; response: DirectoryFeedResponse };

function clampPageSize(value: number | undefined): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return 12;
  return Math.max(3, Math.min(48, Math.trunc(value)));
}

function normalizeColumns(value: number | undefined): 1 | 2 | 3 {
  if (value === 1 || value === 2 || value === 3) return value;
  return 3;
}

function buildTelHref(phone: string | undefined): string | null {
  if (!phone) return null;
  const cleaned = phone.replace(/[^\d+]/g, '');
  if (!cleaned) return null;
  const href = `tel:${cleaned}`;
  return isSafeHref(href) ? href : null;
}

function buildMailtoHref(email: string | undefined): string | null {
  if (!email) return null;
  const trimmed = email.trim();
  if (!trimmed || !trimmed.includes('@')) return null;
  const href = `mailto:${trimmed}`;
  return isSafeHref(href) ? href : null;
}

function formatLocationLine(item: DirectoryFeedItem): string {
  const parts = [item.location, item.state, item.postcode].filter(
    (part): part is string => Boolean(part && part.trim())
  );
  return parts.join(', ');
}

function isExternalHttpHref(href: string): boolean {
  return /^https?:\/\//i.test(href);
}

function filterStaticItems(
  items: readonly DirectoryFeedItem[],
  params: { q: string; category: string; location: string; limit: number; offset: number }
): DirectoryFeedResponse {
  const categories = Array.from(
    new Set(items.map((item) => item.category?.trim()).filter((v): v is string => Boolean(v)))
  ).sort((a, b) => a.localeCompare(b));
  const locations = Array.from(
    new Set(items.map((item) => item.location?.trim()).filter((v): v is string => Boolean(v)))
  ).sort((a, b) => a.localeCompare(b));

  const qNeedle = params.q.trim().toLowerCase();
  const catNeedle = params.category.trim().toLowerCase();
  const locNeedle = params.location.trim().toLowerCase();

  const filtered = items.filter((item) => {
    if (catNeedle && (item.category?.toLowerCase() ?? '') !== catNeedle) return false;
    if (locNeedle && (item.location?.toLowerCase() ?? '') !== locNeedle) return false;
    if (qNeedle) {
      const hay = [
        item.title,
        item.subtitle ?? '',
        item.category ?? '',
        item.location ?? '',
        item.state ?? '',
        item.postcode ?? '',
        item.summary ?? '',
        item.badge ?? '',
        ...(item.tags ?? []),
        ...Object.values(item.meta ?? {}),
      ];
      if (!hay.some((part) => part.toLowerCase().includes(qNeedle))) return false;
    }
    return true;
  });

  return {
    items: filtered.slice(params.offset, params.offset + params.limit),
    total: filtered.length,
    categories,
    locations,
    source: 'preview',
  };
}

const pulseAnimation = keyframes`
  0%, 100% { opacity: 0.55; }
  50% { opacity: 1; }
`;

const FeedSection = styled.section`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  width: 100%;
`;

const FeedHeader = styled.header`
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
`;

const FeedHeading = styled.h2`
  margin: 0;
  font-size: clamp(1.375rem, 2.5vw, 1.875rem);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.colors.foreground};
`;

const FeedSubheading = styled.p`
  margin: 0;
  font-size: 0.9375rem;
  line-height: 1.55;
  color: ${({ theme }) => theme.colors.mutedForeground};
  max-width: 44rem;
`;

const FilterBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 0.75rem;
  padding: 1rem;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  box-shadow: ${({ theme }) => theme.shadows.sm};
`;

const ControlGroup = styled.div<{ $grow?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  flex: ${({ $grow }) => ($grow ? '2 1 15rem' : '1 1 11rem')};
  min-width: 0;
`;

const ControlLabel = styled.label`
  font-size: 0.75rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.mutedForeground};
`;

const SearchInputWrap = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

const SearchIconWrap = styled.span`
  position: absolute;
  left: 0.75rem;
  display: inline-flex;
  align-items: center;
  color: ${({ theme }) => theme.colors.mutedForeground};
  pointer-events: none;
`;

const sharedControlStyles = css`
  display: block;
  width: 100%;
  height: 2.5rem;
  font-size: 0.875rem;
  font-family: ${({ theme }) => theme.fonts.sans};
  color: ${({ theme }) => theme.colors.foreground};
  background: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  border-radius: ${({ theme }) => theme.radii.md};
  transition: border-color 140ms ease, box-shadow 140ms ease;

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.ring};
    box-shadow: 0 0 0 2px
      ${({ theme }) => `color-mix(in srgb, ${theme.colors.ring} 18%, transparent)`};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const FilterSearchInput = styled.input`
  ${sharedControlStyles}
  padding: 0 2.25rem 0 2.25rem;

  &::placeholder {
    color: ${({ theme }) => theme.colors.mutedForeground};
  }

  &::-webkit-search-cancel-button {
    -webkit-appearance: none;
    appearance: none;
  }
`;

const ClearInputButton = styled.button`
  position: absolute;
  right: 0.375rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.75rem;
  height: 1.75rem;
  padding: 0;
  border: 0;
  border-radius: ${({ theme }) => theme.radii.full};
  background: transparent;
  color: ${({ theme }) => theme.colors.mutedForeground};
  cursor: pointer;
  transition: background-color 140ms ease, color 140ms ease;

  &:hover {
    background: ${({ theme }) => theme.colors.surfaceMuted};
    color: ${({ theme }) => theme.colors.foreground};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.ring};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const FilterSelect = styled.select`
  ${sharedControlStyles}
  padding: 0 0.75rem;
  cursor: pointer;
`;

const ResetButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.375rem;
  height: 2.5rem;
  padding: 0 0.875rem;
  border-radius: ${({ theme }) => theme.radii.md};
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.foreground};
  font-size: 0.8125rem;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 140ms ease;

  &:hover {
    background: ${({ theme }) => theme.colors.surfaceMuted};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.ring};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const StatusRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
`;

const StatusText = styled.p`
  margin: 0;
  font-size: 0.8125rem;
  color: ${({ theme }) => theme.colors.mutedForeground};

  strong {
    color: ${({ theme }) => theme.colors.foreground};
    font-weight: 600;
  }
`;

const CardsGrid = styled.div<{ $columns: 1 | 2 | 3 }>`
  display: grid;
  grid-template-columns: ${({ $columns }) => `repeat(${$columns}, minmax(0, 1fr))`};
  gap: 1.125rem;

  @media (max-width: 60rem) {
    grid-template-columns: ${({ $columns }) =>
      $columns === 1 ? '1fr' : 'repeat(2, minmax(0, 1fr))'};
  }

  @media (max-width: 40rem) {
    grid-template-columns: 1fr;
  }
`;

const DirectoryCard = styled.article`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1.25rem;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  box-shadow: ${({ theme }) => theme.shadows.sm};
  transition: border-color 140ms ease, box-shadow 140ms ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.borderStrong};
    box-shadow: ${({ theme }) => theme.shadows.md};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const CardTopRow = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.5rem;
`;

const CardTitleGroup = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

const CardTitle = styled.h3`
  margin: 0;
  font-size: 1.0625rem;
  font-weight: 600;
  line-height: 1.3;
  color: ${({ theme }) => theme.colors.foreground};
`;

const CardSubtitle = styled.p`
  margin: 0;
  font-size: 0.8125rem;
  color: ${({ theme }) => theme.colors.mutedForeground};
`;

const MetaList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  font-size: 0.8125rem;
  color: ${({ theme }) => theme.colors.mutedForeground};
`;

const MetaItem = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-width: 0;
  word-break: break-word;

  svg {
    flex-shrink: 0;
  }

  a {
    color: ${({ theme }) => theme.colors.foreground};
    text-decoration: none;

    &:hover {
      color: ${({ theme }) => theme.colors.accent};
      text-decoration: underline;
    }

    &:focus-visible {
      outline: 2px solid ${({ theme }) => theme.colors.ring};
      outline-offset: 2px;
      border-radius: 2px;
    }
  }
`;

const CardSummary = styled.p`
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.55;
  color: ${({ theme }) => theme.colors.mutedForeground};
  flex: 1;
`;

const TagsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem;
`;

const TagChip = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 0.125rem 0.5rem;
  border-radius: ${({ theme }) => theme.radii.full};
  background: ${({ theme }) => theme.colors.surfaceMuted};
  color: ${({ theme }) => theme.colors.mutedForeground};
  font-size: 0.75rem;
  font-weight: 500;
`;

const ExtraMetaGrid = styled.dl`
  margin: 0;
  padding-top: 0.5rem;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.25rem 0.75rem;
  font-size: 0.75rem;

  dt {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.foreground};
  }

  dd {
    margin: 0;
    color: ${({ theme }) => theme.colors.mutedForeground};
  }
`;

const CardFooter = styled.div`
  margin-top: auto;
  padding-top: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: flex-start;
`;

const CardCtaLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.accent};
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.ring};
    outline-offset: 2px;
    border-radius: 2px;
  }
`;

const SkeletonCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1.25rem;
  min-height: 11.5rem;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
`;

const SkeletonLine = styled.div<{ $width?: string; $height?: string }>`
  width: ${({ $width }) => $width ?? '100%'};
  height: ${({ $height }) => $height ?? '0.875rem'};
  border-radius: ${({ theme }) => theme.radii.sm};
  background: ${({ theme }) => theme.colors.surfaceMuted};
  animation: ${pulseAnimation} 1.4s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const StateBox = styled.div<{ $variant?: 'neutral' | 'error' }>`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.5rem;
  padding: 1.5rem;
  border-radius: ${({ theme }) => theme.radii.lg};
  border: 1px solid
    ${({ theme, $variant }) =>
      $variant === 'error' ? theme.colors.dangerBorder : theme.colors.border};
  background: ${({ theme, $variant }) =>
    $variant === 'error' ? theme.colors.dangerBg : theme.colors.surfaceMuted};
  color: ${({ theme, $variant }) =>
    $variant === 'error' ? theme.colors.dangerText : theme.colors.foreground};
`;

const StateTitle = styled.p`
  margin: 0;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9375rem;
  font-weight: 600;
`;

const StateDescription = styled.p`
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.5;
  color: ${({ theme }) => theme.colors.mutedForeground};
`;

const PaginationNav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-top: 0.75rem;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

const PaginationInfo = styled.span`
  font-size: 0.8125rem;
  color: ${({ theme }) => theme.colors.mutedForeground};
`;

const PaginationButtons = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const PageButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  height: 2.25rem;
  padding: 0 0.875rem;
  border-radius: ${({ theme }) => theme.radii.md};
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.foreground};
  font-size: 0.8125rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 140ms ease;

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.surfaceMuted};
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.ring};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export function DirectoryFeed({
  heading = 'Find a Location or Service',
  subheading,
  endpoint = '/api/v1/extensions/directory/items',
  apiBaseUrl = '',
  searchPlaceholder = 'Search locations or services...',
  categoryLabel = 'Category',
  locationLabel = 'Location',
  emptyMessage = 'No matching locations or services found.',
  pageSize: rawPageSize = 12,
  columns: rawColumns = 3,
  showSearch = true,
  showCategoryFilter = true,
  showLocationFilter = true,
  ctaLabel = 'Learn more',
  initialItems,
  className,
}: DirectoryFeedProps) {
  const searchInputId = useId();
  const categorySelectId = useId();
  const locationSelectId = useId();
  const searchInputRef = useRef<HTMLInputElement>(null);

  const pageSize = clampPageSize(rawPageSize);
  const columns = normalizeColumns(rawColumns);
  const normalizedEndpoint = endpoint.trim();
  const endpointValid = isSafeExtensionEndpoint(normalizedEndpoint);

  const [searchInput, setSearchInput] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [page, setPage] = useState(1);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [knownCategories, setKnownCategories] = useState<string[]>([]);
  const [knownLocations, setKnownLocations] = useState<string[]>([]);
  const [feedState, setFeedState] = useState<FeedState>({ status: 'loading' });

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchInput.trim());
    }, 220);
    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    setPage(1);
  }, [debouncedQuery, selectedCategory, selectedLocation, pageSize, normalizedEndpoint]);

  const offset = (page - 1) * pageSize;

  const staticResponse = initialItems
    ? filterStaticItems(initialItems, {
        q: debouncedQuery,
        category: selectedCategory,
        location: selectedLocation,
        limit: pageSize,
        offset,
      })
    : null;

  useEffect(() => {
    if (initialItems) return;

    if (!endpointValid) {
      setFeedState({
        status: 'error',
        message:
          'Invalid directory extension endpoint. Endpoint must be a relative path under /api/v1/extensions/.',
      });
      return;
    }

    const controller = new AbortController();
    setFeedState({ status: 'loading' });

    const params = new URLSearchParams();
    if (debouncedQuery) params.set('q', debouncedQuery);
    if (selectedCategory) params.set('category', selectedCategory);
    if (selectedLocation) params.set('location', selectedLocation);
    params.set('limit', String(pageSize));
    params.set('offset', String(offset));

    const base = apiBaseUrl.trim().replace(/\/+$/, '');
    const url = `${base}${normalizedEndpoint}?${params.toString()}`;

    fetch(url, {
      method: 'GET',
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    })
      .then(async (res) => {
        if (!res.ok) {
          let message = `Directory request failed (${res.status})`;
          try {
            const payload = (await res.json()) as { error?: string; message?: string };
            message = payload.error ?? payload.message ?? message;
          } catch {
            // Non-JSON error body
          }
          throw new Error(message);
        }
        return (await res.json()) as DirectoryFeedResponse;
      })
      .then((data) => {
        if (controller.signal.aborted) return;
        const safeResponse: DirectoryFeedResponse = {
          items: Array.isArray(data.items) ? data.items : [],
          total: typeof data.total === 'number' ? data.total : 0,
          categories: Array.isArray(data.categories) ? data.categories : [],
          locations: Array.isArray(data.locations) ? data.locations : [],
          source: typeof data.source === 'string' ? data.source : 'directory',
        };
        setKnownCategories(safeResponse.categories);
        setKnownLocations(safeResponse.locations);
        setFeedState({ status: 'ready', response: safeResponse });
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        setFeedState({
          status: 'error',
          message: err instanceof Error ? err.message : 'Unable to load directory listings.',
        });
      });

    return () => controller.abort();
  }, [
    apiBaseUrl,
    debouncedQuery,
    endpointValid,
    initialItems,
    normalizedEndpoint,
    offset,
    pageSize,
    reloadNonce,
    selectedCategory,
    selectedLocation,
  ]);

  const effectiveState: FeedState = staticResponse
    ? { status: 'ready', response: staticResponse }
    : feedState;
  const availableCategories = staticResponse ? staticResponse.categories : knownCategories;
  const availableLocations = staticResponse ? staticResponse.locations : knownLocations;

  const hasActiveFilters = Boolean(searchInput.trim() || selectedCategory || selectedLocation);
  const showToolbar = showSearch || showCategoryFilter || showLocationFilter;

  function handleResetFilters() {
    setSearchInput('');
    setDebouncedQuery('');
    setSelectedCategory('');
    setSelectedLocation('');
    setPage(1);
    searchInputRef.current?.focus();
  }

  const readyResponse = effectiveState.status === 'ready' ? effectiveState.response : null;
  const items = readyResponse?.items ?? [];
  const total = readyResponse?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const rangeStart = items.length === 0 ? 0 : offset + 1;
  const rangeEnd = Math.min(offset + items.length, total);

  return (
    <FeedSection className={className} aria-label={heading || 'Directory'}>
      {heading || subheading ? (
        <FeedHeader>
          {heading ? <FeedHeading>{heading}</FeedHeading> : null}
          {subheading ? <FeedSubheading>{subheading}</FeedSubheading> : null}
        </FeedHeader>
      ) : null}

      {showToolbar && endpointValid ? (
        <FilterBar role="search" aria-label="Filter directory listings">
          {showSearch ? (
            <ControlGroup $grow>
              <ControlLabel htmlFor={searchInputId}>Search</ControlLabel>
              <SearchInputWrap>
                <SearchIconWrap aria-hidden="true">
                  <Search size={15} />
                </SearchIconWrap>
                <FilterSearchInput
                  ref={searchInputRef}
                  id={searchInputId}
                  type="search"
                  value={searchInput}
                  onChange={(event) => setSearchInput(event.target.value)}
                  placeholder={searchPlaceholder}
                  autoComplete="off"
                  maxLength={200}
                />
                {searchInput.length > 0 ? (
                  <ClearInputButton
                    type="button"
                    aria-label="Clear search query"
                    onClick={() => {
                      setSearchInput('');
                      setDebouncedQuery('');
                      searchInputRef.current?.focus();
                    }}
                  >
                    <X size={14} aria-hidden="true" />
                  </ClearInputButton>
                ) : null}
              </SearchInputWrap>
            </ControlGroup>
          ) : null}

          {showCategoryFilter ? (
            <ControlGroup>
              <ControlLabel htmlFor={categorySelectId}>{categoryLabel}</ControlLabel>
              <FilterSelect
                id={categorySelectId}
                aria-label={categoryLabel}
                value={selectedCategory}
                onChange={(event) => setSelectedCategory(event.target.value)}
              >
                <option value="">All {categoryLabel.toLowerCase()}s</option>
                {availableCategories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </FilterSelect>
            </ControlGroup>
          ) : null}

          {showLocationFilter ? (
            <ControlGroup>
              <ControlLabel htmlFor={locationSelectId}>{locationLabel}</ControlLabel>
              <FilterSelect
                id={locationSelectId}
                aria-label={locationLabel}
                value={selectedLocation}
                onChange={(event) => setSelectedLocation(event.target.value)}
              >
                <option value="">All {locationLabel.toLowerCase()}s</option>
                {availableLocations.map((location) => (
                  <option key={location} value={location}>
                    {location}
                  </option>
                ))}
              </FilterSelect>
            </ControlGroup>
          ) : null}

          {hasActiveFilters ? (
            <ResetButton type="button" onClick={handleResetFilters}>
              <X size={14} aria-hidden="true" />
              Clear filters
            </ResetButton>
          ) : null}
        </FilterBar>
      ) : null}

      {effectiveState.status === 'ready' ? (
        <StatusRow>
          <StatusText role="status" aria-live="polite">
            {total === 0 ? (
              '0 results'
            ) : (
              <>
                Showing <strong>{rangeStart}</strong>–<strong>{rangeEnd}</strong> of{' '}
                <strong>{total}</strong> {total === 1 ? 'listing' : 'listings'}
              </>
            )}
          </StatusText>
        </StatusRow>
      ) : null}

      {effectiveState.status === 'loading' ? (
        <CardsGrid $columns={columns} aria-busy="true" aria-label="Loading directory listings">
          {Array.from({ length: Math.min(pageSize, columns * 2) }, (_, index) => (
            <SkeletonCard key={index}>
              <SkeletonLine $width="65%" $height="1.125rem" />
              <SkeletonLine $width="45%" />
              <SkeletonLine $width="100%" />
              <SkeletonLine $width="85%" />
            </SkeletonCard>
          ))}
        </CardsGrid>
      ) : null}

      {effectiveState.status === 'error' ? (
        <StateBox $variant="error" role="alert">
          <StateTitle>
            <AlertCircle size={16} aria-hidden="true" />
            Directory unavailable
          </StateTitle>
          <StateDescription>{effectiveState.message}</StateDescription>
          {endpointValid ? (
            <ResetButton type="button" onClick={() => setReloadNonce((n) => n + 1)}>
              <RefreshCw size={14} aria-hidden="true" />
              Try again
            </ResetButton>
          ) : null}
        </StateBox>
      ) : null}

      {effectiveState.status === 'ready' && items.length === 0 ? (
        <StateBox>
          <StateTitle>{emptyMessage}</StateTitle>
          <StateDescription>
            {hasActiveFilters
              ? 'Try clearing or broadening your search and filter selections.'
              : 'No directory items are currently available.'}
          </StateDescription>
          {hasActiveFilters ? (
            <ResetButton type="button" onClick={handleResetFilters}>
              Reset filters
            </ResetButton>
          ) : null}
        </StateBox>
      ) : null}

      {effectiveState.status === 'ready' && items.length > 0 ? (
        <CardsGrid $columns={columns}>
          {items.map((item) => {
            const locationLine = formatLocationLine(item);
            const safeUrl = item.url && isSafeHref(item.url) ? item.url.trim() : null;
            const telHref = buildTelHref(item.phone);
            const mailtoHref = buildMailtoHref(item.email);
            const metaEntries = item.meta ? Object.entries(item.meta) : [];

            return (
              <DirectoryCard key={item.id}>
                <CardTopRow>
                  <CardTitleGroup>
                    <CardTitle>{item.title}</CardTitle>
                    {item.subtitle ? <CardSubtitle>{item.subtitle}</CardSubtitle> : null}
                  </CardTitleGroup>
                  {item.badge ? <Badge $variant="secondary">{item.badge}</Badge> : null}
                </CardTopRow>

                {item.category || locationLine || telHref || mailtoHref ? (
                  <MetaList>
                    {item.category ? (
                      <MetaItem>
                        <Tag size={14} aria-hidden="true" />
                        <span>{item.category}</span>
                      </MetaItem>
                    ) : null}
                    {locationLine ? (
                      <MetaItem>
                        <MapPin size={14} aria-hidden="true" />
                        <span>{locationLine}</span>
                      </MetaItem>
                    ) : null}
                    {telHref && item.phone ? (
                      <MetaItem>
                        <Phone size={14} aria-hidden="true" />
                        <a href={telHref}>{item.phone}</a>
                      </MetaItem>
                    ) : null}
                    {mailtoHref && item.email ? (
                      <MetaItem>
                        <Mail size={14} aria-hidden="true" />
                        <a href={mailtoHref}>{item.email}</a>
                      </MetaItem>
                    ) : null}
                  </MetaList>
                ) : null}

                {item.summary ? <CardSummary>{item.summary}</CardSummary> : null}

                {item.tags && item.tags.length > 0 ? (
                  <TagsRow>
                    {item.tags.map((tag) => (
                      <TagChip key={tag}>{tag}</TagChip>
                    ))}
                  </TagsRow>
                ) : null}

                {metaEntries.length > 0 ? (
                  <ExtraMetaGrid>
                    {metaEntries.map(([key, value]) => (
                      <div key={key} style={{ display: 'contents' }}>
                        <dt>{key}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </ExtraMetaGrid>
                ) : null}

                {safeUrl ? (
                  <CardFooter>
                    <CardCtaLink
                      href={safeUrl}
                      {...(isExternalHttpHref(safeUrl)
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                    >
                      {ctaLabel}
                      {isExternalHttpHref(safeUrl) ? (
                        <ExternalLink size={13} aria-hidden="true" />
                      ) : null}
                    </CardCtaLink>
                  </CardFooter>
                ) : null}
              </DirectoryCard>
            );
          })}
        </CardsGrid>
      ) : null}

      {effectiveState.status === 'ready' && total > pageSize ? (
        <PaginationNav aria-label="Directory pagination">
          <PaginationInfo>
            Page {page} of {totalPages}
          </PaginationInfo>
          <PaginationButtons>
            <PageButton
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((current) => Math.max(1, current - 1))}
            >
              <ChevronLeft size={14} aria-hidden="true" />
              Previous
            </PageButton>
            <PageButton
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
            >
              Next
              <ChevronRight size={14} aria-hidden="true" />
            </PageButton>
          </PaginationButtons>
        </PaginationNav>
      ) : null}
    </FeedSection>
  );
}

export const DirectoryFeedBlock = DirectoryFeed;
