'use client';

import { useId, useRef, useState, type ComponentProps, type ComponentType, type FormEvent } from 'react';
import { AlertCircle, ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import styled, { css } from 'styled-components';
import {
  isSafeAssetUrl,
  isSafeSameOriginRedirectUrl,
  type ContentType,
  type SearchResponse,
  type SearchResultItem,
  type SearchSnippetSegment,
} from '../../../lib/shared/index';
import { Badge } from './Surfaces';

type SearchLinkComponent = ComponentType<ComponentProps<'a'> & { href: string }>;

const utcDateFormatter = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
});

function formatPublishedDate(isoString: string | null | undefined): string {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  return utcDateFormatter.format(date);
}

function buildSearchUrl(
  basePath: string,
  params: { q: string; type?: ContentType; page?: number }
): string {
  const sp = new URLSearchParams();
  const trimmed = params.q.trim();
  if (trimmed) sp.set('q', trimmed);
  if (params.type) sp.set('type', params.type);
  if (params.page && params.page > 1) sp.set('page', String(params.page));
  const qs = sp.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}

function formatContentTypeLabel(type: ContentType): string {
  if (type === 'POST') return 'Post';
  if (type === 'CUSTOM') return 'Custom';
  return 'Page';
}

const SearchFormRoot = styled.form`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.625rem;
  width: 100%;
`;

const VisuallyHiddenLabel = styled.label`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`;

const InputShell = styled.div`
  position: relative;
  flex: 1 1 16rem;
  display: flex;
  align-items: center;
`;

const LeadingIcon = styled.span`
  position: absolute;
  left: 0.875rem;
  display: inline-flex;
  align-items: center;
  color: ${({ theme }) => theme.colors.mutedForeground};
  pointer-events: none;
`;

const SearchInput = styled.input`
  display: block;
  width: 100%;
  height: 2.75rem;
  padding: 0 2.5rem 0 2.5rem;
  font-size: 0.9375rem;
  color: ${({ theme }) => theme.colors.foreground};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  border-radius: ${({ theme }) => theme.radii.md};
  transition: border-color 140ms ease, box-shadow 140ms ease;

  &::placeholder {
    color: ${({ theme }) => theme.colors.mutedForeground};
  }

  &::-webkit-search-cancel-button {
    -webkit-appearance: none;
    appearance: none;
  }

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

const ClearButton = styled.button`
  position: absolute;
  right: 0.5rem;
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

const SubmitButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  height: 2.75rem;
  padding: 0 1.25rem;
  border: 1px solid transparent;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.primaryForeground};
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 140ms ease;

  &:hover {
    background: ${({ theme }) => theme.colors.primaryHover};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.ring};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const ResultsSection = styled.section`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  width: 100%;
`;

const Toolbar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem 1rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const SummaryText = styled.p`
  margin: 0;
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.mutedForeground};

  strong {
    color: ${({ theme }) => theme.colors.foreground};
    font-weight: 600;
  }
`;

const FilterNav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
`;

const filterPillStyles = css<{ $active: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 2rem;
  padding: 0 0.875rem;
  border-radius: ${({ theme }) => theme.radii.full};
  font-size: 0.8125rem;
  font-weight: 600;
  text-decoration: none;
  border: 1px solid
    ${({ theme, $active }) => ($active ? theme.colors.primary : theme.colors.borderStrong)};
  background: ${({ theme, $active }) => ($active ? theme.colors.primary : theme.colors.surface)};
  color: ${({ theme, $active }) =>
    $active ? theme.colors.primaryForeground : theme.colors.foreground};
  transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease;

  &:hover {
    background: ${({ theme, $active }) =>
      $active ? theme.colors.primaryHover : theme.colors.surfaceMuted};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.ring};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const FilterPillLink = styled.a<{ $active: boolean }>`
  ${filterPillStyles}
`;

const ResultsList = styled.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const ResultCard = styled.article`
  display: flex;
  gap: 1.25rem;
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

  @media (max-width: 40rem) {
    flex-direction: column;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const ResultThumbnail = styled.img`
  width: 7.5rem;
  height: 5.5rem;
  border-radius: ${({ theme }) => theme.radii.md};
  object-fit: cover;
  flex-shrink: 0;
  background: ${({ theme }) => theme.colors.surfaceMuted};

  @media (max-width: 40rem) {
    width: 100%;
    height: 10rem;
  }
`;

const ResultBody = styled.div`
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const ResultMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.mutedForeground};
`;

const ResultTitle = styled.h2`
  margin: 0;
  font-size: 1.125rem;
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: -0.01em;

  a {
    color: ${({ theme }) => theme.colors.foreground};
    text-decoration: none;
  }

  a:hover {
    color: ${({ theme }) => theme.colors.accent};
    text-decoration: underline;
  }

  a:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.ring};
    outline-offset: 2px;
    border-radius: 2px;
  }
`;

const ResultPath = styled.span`
  font-size: 0.75rem;
  font-family: ${({ theme }) => theme.fonts.mono};
  color: ${({ theme }) => theme.colors.mutedForeground};
  word-break: break-all;
`;

const ResultSnippet = styled.p`
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.mutedForeground};
`;

const HighlightMark = styled.mark`
  background: ${({ theme }) => theme.colors.warningBg};
  color: ${({ theme }) => theme.colors.foreground};
  padding: 0 0.125rem;
  border-radius: 2px;
  font-weight: 600;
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

const PaginationControls = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const paginationButtonStyles = css<{ $disabled?: boolean }>`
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
  text-decoration: none;
  transition: background-color 140ms ease;

  ${({ $disabled }) =>
    $disabled
      ? css`
          opacity: 0.45;
          pointer-events: none;
        `
      : css`
          &:hover {
            background: ${({ theme }) => theme.colors.surfaceMuted};
          }
        `}

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.ring};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const PaginationLink = styled.a<{ $disabled?: boolean }>`
  ${paginationButtonStyles}
`;

const PaginationDisabled = styled.span<{ $disabled?: boolean }>`
  ${paginationButtonStyles}
`;

export interface SiteSearchFormProps {
  initialQuery?: string;
  action?: string;
  contentType?: ContentType;
  placeholder?: string;
  label?: string;
  submitLabel?: string;
  onSubmitQuery?: (query: string) => void;
  className?: string;
}

export function SiteSearchForm({
  initialQuery = '',
  action = '/search',
  contentType,
  placeholder = 'Search pages and posts...',
  label = 'Search site',
  submitLabel = 'Search',
  onSubmitQuery,
  className,
}: SiteSearchFormProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState(initialQuery);
  const [trackedInitial, setTrackedInitial] = useState(initialQuery);

  if (initialQuery !== trackedInitial) {
    setTrackedInitial(initialQuery);
    setValue(initialQuery);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    if (!onSubmitQuery) return;
    event.preventDefault();
    onSubmitQuery(value.trim());
  }

  function handleClear() {
    setValue('');
    inputRef.current?.focus();
  }

  const safeAction = isSafeSameOriginRedirectUrl(action) ? action.trim() : '/search';

  return (
    <SearchFormRoot
      role="search"
      method="GET"
      action={safeAction}
      aria-label={label}
      onSubmit={handleSubmit}
      className={className}
    >
      <VisuallyHiddenLabel htmlFor={inputId}>{label}</VisuallyHiddenLabel>
      <InputShell>
        <LeadingIcon aria-hidden="true">
          <Search size={16} />
        </LeadingIcon>
        <SearchInput
          ref={inputRef}
          id={inputId}
          type="search"
          name="q"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder={placeholder}
          autoComplete="off"
          maxLength={200}
        />
        {value.length > 0 ? (
          <ClearButton type="button" aria-label="Clear search" onClick={handleClear}>
            <X size={14} aria-hidden="true" />
          </ClearButton>
        ) : null}
      </InputShell>
      {contentType ? <input type="hidden" name="type" value={contentType} /> : null}
      <SubmitButton type="submit">{submitLabel}</SubmitButton>
    </SearchFormRoot>
  );
}

function SnippetSegments({
  segments,
  fallback,
}: {
  segments: SearchSnippetSegment[];
  fallback: string | null;
}) {
  if (segments.length === 0) {
    if (!fallback) return null;
    return <ResultSnippet>{fallback}</ResultSnippet>;
  }

  return (
    <ResultSnippet>
      {segments.map((segment, index) =>
        segment.highlighted ? (
          <HighlightMark key={index}>{segment.text}</HighlightMark>
        ) : (
          <span key={index}>{segment.text}</span>
        )
      )}
    </ResultSnippet>
  );
}

export interface SiteSearchResultsProps {
  query: string;
  response: SearchResponse | null;
  activeType?: ContentType;
  error?: string | null;
  searchBasePath?: string;
  linkComponent?: SearchLinkComponent;
  className?: string;
}

const FILTER_OPTIONS: ReadonlyArray<{ label: string; value: ContentType | undefined }> = [
  { label: 'All', value: undefined },
  { label: 'Pages', value: 'PAGE' },
  { label: 'Posts', value: 'POST' },
];

export function SiteSearchResults({
  query,
  response,
  activeType,
  error,
  searchBasePath = '/search',
  linkComponent,
  className,
}: SiteSearchResultsProps) {
  const trimmedQuery = query.trim();
  const normalizedBasePath = searchBasePath.trim().split(/[?#]/, 1)[0] ?? '';
  const safeBasePath = isSafeSameOriginRedirectUrl(normalizedBasePath)
    ? normalizedBasePath
    : '/search';
  const LinkEl: SearchLinkComponent | 'a' = linkComponent ?? 'a';

  if (error) {
    return (
      <ResultsSection className={className}>
        <StateBox $variant="error" role="alert">
          <StateTitle>
            <AlertCircle size={16} aria-hidden="true" />
            Search unavailable
          </StateTitle>
          <StateDescription>{error}</StateDescription>
        </StateBox>
      </ResultsSection>
    );
  }

  if (!trimmedQuery) {
    return (
      <ResultsSection className={className}>
        <StateBox>
          <StateTitle>Search this site</StateTitle>
          <StateDescription>
            Enter keywords above to search published pages and blog posts.
          </StateDescription>
        </StateBox>
      </ResultsSection>
    );
  }

  const results: SearchResultItem[] = response?.results ?? [];
  const total = response?.pagination.total ?? 0;
  const limit = response?.pagination.limit ?? 10;
  const offset = response?.pagination.offset ?? 0;
  const currentPage = Math.floor(offset / Math.max(1, limit)) + 1;
  const totalPages = Math.max(1, Math.ceil(total / Math.max(1, limit)));
  const rangeStart = results.length === 0 ? 0 : offset + 1;
  const rangeEnd = Math.min(offset + results.length, total);

  return (
    <ResultsSection className={className} aria-label="Search results">
      <Toolbar>
        <SummaryText role="status" aria-live="polite">
          {total === 0 ? (
            <>
              No results for <strong>&ldquo;{trimmedQuery}&rdquo;</strong>
            </>
          ) : results.length === 0 ? (
            <>
              <strong>{total}</strong> {total === 1 ? 'result' : 'results'} for{' '}
              <strong>&ldquo;{trimmedQuery}&rdquo;</strong> (page {currentPage} is out of range)
            </>
          ) : (
            <>
              Showing <strong>{rangeStart}</strong>–<strong>{rangeEnd}</strong> of{' '}
              <strong>{total}</strong> {total === 1 ? 'result' : 'results'} for{' '}
              <strong>&ldquo;{trimmedQuery}&rdquo;</strong>
            </>
          )}
        </SummaryText>

        <FilterNav aria-label="Filter search results by content type">
          {FILTER_OPTIONS.map((option) => {
            const isActive = activeType === option.value;
            const href = buildSearchUrl(safeBasePath, { q: trimmedQuery, type: option.value });
            return (
              <FilterPillLink
                key={option.label}
                as={LinkEl}
                href={href}
                $active={isActive}
                aria-current={isActive ? 'page' : undefined}
              >
                {option.label}
              </FilterPillLink>
            );
          })}
        </FilterNav>
      </Toolbar>

      {results.length === 0 ? (
        <StateBox>
          <StateTitle>No matching content found</StateTitle>
          <StateDescription>
            Try different or fewer keywords
            {activeType ? ', or clear the content type filter to search all content.' : '.'}
          </StateDescription>
        </StateBox>
      ) : (
        <ResultsList>
          {results.map((item) => {
            const safeHref = isSafeSameOriginRedirectUrl(item.routePath)
              ? item.routePath.trim()
              : '/';
            const safeThumb =
              item.featuredImageUrl && isSafeAssetUrl(item.featuredImageUrl)
                ? item.featuredImageUrl
                : null;
            const formattedDate = formatPublishedDate(item.publishedAt);

            return (
              <li key={item.id}>
                <ResultCard>
                  {safeThumb ? (
                    <ResultThumbnail src={safeThumb} alt="" loading="lazy" />
                  ) : null}
                  <ResultBody>
                    <ResultMeta>
                      <Badge $variant={item.type === 'POST' ? 'default' : 'secondary'}>
                        {formatContentTypeLabel(item.type)}
                      </Badge>
                      {formattedDate ? <span>{formattedDate}</span> : null}
                      <ResultPath>{item.routePath}</ResultPath>
                    </ResultMeta>
                    <ResultTitle>
                      <LinkEl href={safeHref}>{item.title}</LinkEl>
                    </ResultTitle>
                    <SnippetSegments segments={item.snippet} fallback={item.excerpt} />
                  </ResultBody>
                </ResultCard>
              </li>
            );
          })}
        </ResultsList>
      )}

      {total > limit ? (
        <PaginationNav aria-label="Search results pagination">
          <PaginationInfo>
            Page {currentPage} of {totalPages}
          </PaginationInfo>
          <PaginationControls>
            {currentPage > 1 ? (
              <PaginationLink
                as={LinkEl}
                href={buildSearchUrl(safeBasePath, {
                  q: trimmedQuery,
                  type: activeType,
                  page: Math.min(currentPage - 1, totalPages),
                })}
              >
                <ChevronLeft size={14} aria-hidden="true" />
                Previous
              </PaginationLink>
            ) : (
              <PaginationDisabled $disabled aria-disabled="true">
                <ChevronLeft size={14} aria-hidden="true" />
                Previous
              </PaginationDisabled>
            )}

            {currentPage < totalPages ? (
              <PaginationLink
                as={LinkEl}
                href={buildSearchUrl(safeBasePath, {
                  q: trimmedQuery,
                  type: activeType,
                  page: currentPage + 1,
                })}
              >
                Next
                <ChevronRight size={14} aria-hidden="true" />
              </PaginationLink>
            ) : (
              <PaginationDisabled $disabled aria-disabled="true">
                Next
                <ChevronRight size={14} aria-hidden="true" />
              </PaginationDisabled>
            )}
          </PaginationControls>
        </PaginationNav>
      ) : null}
    </ResultsSection>
  );
}
