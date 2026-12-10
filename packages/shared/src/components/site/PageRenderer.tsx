'use client';

import Link from 'next/link';
import { publishedDate } from '../../lib/site/published-date';
import type { ReactNode } from 'react';
import styled from 'styled-components';
import {
  isSafeAssetUrl,
  isSafeHref,
  resolvePageBreadcrumbs,
  type LayoutDeliveryPayload,
  type PageBreadcrumbs,
  type ThemeSettings,
} from '../../lib/shared/index';
import { Badge, Breadcrumbs, CookieConsentBanner, NobsThemeProvider } from '../ui/index';
import { AnalyticsScripts } from './AnalyticsScripts';
import { RenderBlocks, type InlineBlockEditorCallbacks } from './ComponentRegistry';
import { SiteFooter } from './site-footer';
import { SiteHeader } from './SiteHeader';

const Shell = styled.div<{ $narrow: boolean }>`
  --hero-content-max-width: ${({ $narrow }) => ($narrow ? '780px' : '1100px')};
  --hero-content-padding-x: 24px;
  min-height: 100vh;

  @media (max-width: 64rem) {
    --hero-content-padding-x: clamp(1rem, 3vw, 1.5rem);
  }
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.foreground};
`;

const PreviewBanner = styled.div`
  background: #fef3c7;
  color: #92400e;
  border-bottom: 1px solid #f59e0b;
  padding: 8px 20px;
  font-size: 13px;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

const Container = styled.div`
  width: 100%;
  max-width: var(--hero-content-max-width);
  margin: 0 auto;
  padding-inline: var(--hero-content-padding-x);

  &[data-brand-profile-page] {
    --information-tile-image-position: left center;
  }

  > [data-big-hero-banner],
  > [data-block-component='bigHeroBanner']:not([data-block-width]),
  > [data-editor-block-component='bigHeroBanner']:not([data-block-width]),
  > [data-hero-banner],
  > [data-navigation-tiles],
  > [data-impact-banner],
  > [data-real-stories-slider],
  > [data-cta-band],
  > [data-block-component='heroBanner']:not([data-block-width]),
  > [data-block-component='navigationTiles']:not([data-block-width]),
  > [data-block-component='impactBanner']:not([data-block-width]),
  > [data-block-component='realStoriesSlider']:not([data-block-width]),
  > [data-block-component='cta']:not([data-block-width]):has([data-cta-band]),
  > [data-editor-block-component='heroBanner']:not([data-block-width]),
  > [data-editor-block-component='navigationTiles']:not([data-block-width]),
  > [data-editor-block-component='impactBanner']:not([data-block-width]),
  > [data-editor-block-component='realStoriesSlider']:not([data-block-width]),
  > [data-editor-block-component='cta']:not([data-block-width]):has([data-cta-band]) {
    width: 100cqw;
    max-width: none;
    margin-inline: calc((100% - 100cqw) / 2);
  }
`;

const Main = styled.main`
  container-type: inline-size;
  flex: 1;
  padding-bottom: 64px;

  &:has([data-cta-band]:last-child),
  &:has(> div > [data-block-component='cta']:last-child [data-cta-band]),
  &:has(> div > [data-editor-block-component='cta']:last-child [data-cta-band]) {
    padding-bottom: 0;
  }

  @media (max-width: 64rem) { padding-bottom: 2rem; }
`;

const BlogHeader = styled.div`
  padding: 40px 0 20px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  margin-bottom: 12px;
`;

function getBreadcrumbItems(
  { homeLabel, parentLabel, parentHref, currentLabel }: PageBreadcrumbs,
  { site, route }: LayoutDeliveryPayload,
) {
  const routePath = route.routePath.replace(/\/+$/, '');
  const ancestors = new Map<string, { label: string; href: string }>();

  for (const { label, href } of site.navigation) {
    if (!href.startsWith('/') || !isSafeHref(href)) continue;
    const [pathname = ''] = href.split(/[?#]/, 1);
    const path = pathname.replace(/\/+$/, '');
    if (path && routePath.startsWith(`${path}/`)) {
      ancestors.set(path, { label, href });
    }
  }

  const parents = parentLabel
    ? [{ label: parentLabel, href: parentHref && isSafeHref(parentHref) ? parentHref : undefined }]
    : [...ancestors.entries()].sort(([a], [b]) => a.length - b.length).map(([, item]) => item);

  return [
    { label: homeLabel || 'Home', href: '/' },
    ...parents,
    { label: currentLabel || route.title },
  ];
}

export function PageRenderer({
  payload,
  embeddedPreview = false,
  viewportMode,
  selectedBlockId,
  onSelectBlock,
  inlineEditor,
  mainPlaceholderEnd,
}: {
  payload: LayoutDeliveryPayload & { site: { theme?: ThemeSettings } };
  embeddedPreview?: boolean;
  viewportMode?: 'desktop' | 'tablet' | 'mobile';
  selectedBlockId?: string | null;
  onSelectBlock?: (blockId: string) => void;
  inlineEditor?: InlineBlockEditorCallbacks;
  mainPlaceholderEnd?: ReactNode;
}) {
  const { site, route, mode } = payload;
  const { breadcrumbs, placeholders } = resolvePageBreadcrumbs(route);
  const mainBlocks = placeholders['main'] ?? [];
  const showBreadcrumbs = breadcrumbs?.enabled ?? false;
  const bannerIndex = mainBlocks.findIndex((block) =>
    block.component === 'bigHeroBanner' || block.component === 'heroBanner',
  );
  const heroIndex = bannerIndex === -1
    ? mainBlocks.findIndex((block) => block.component === 'hero')
    : bannerIndex;
  const contentStart = showBreadcrumbs ? heroIndex + 1 : mainBlocks.length;
  const blockEditorProps = { selectedBlockId, onSelectBlock, viewportMode, inlineEditor };
  const isBlogPost = route.type === 'POST' || route.layout === 'blog';
  const forceCompactHeader = viewportMode === 'tablet' || viewportMode === 'mobile';

  return (
    <NobsThemeProvider overrides={site.theme && { primary: site.theme.primaryColor, accent: site.theme.accentColor }}>
      <Shell
        $narrow={isBlogPost}
        style={embeddedPreview ? { minHeight: 'auto' } : undefined}
      >
        {!embeddedPreview && mode !== 'preview' ? (
          <AnalyticsScripts analytics={site.analytics} cookieConsent={site.cookieConsent} />
        ) : null}

        {mode === 'preview' ? (
          <PreviewBanner>
            <span>
              Preview Mode — Viewing <strong>{route.title}</strong> ({route.status})
            </span>
            {!embeddedPreview ? (
              <span style={{ display: 'flex', gap: 12 }}>
                <Link
                  href={`/admin/collections/${route.type === 'POST' ? 'posts' : 'pages'}/${route.id}`}
                  style={{ textDecoration: 'underline' }}
                >
                  Back to Page Editor
                </Link>
                <a
                  href={`/next/exit-preview?path=${encodeURIComponent(route.routePath)}`}
                  style={{ textDecoration: 'underline' }}
                >
                  Exit preview
                </a>
              </span>
            ) : null}
          </PreviewBanner>
        ) : null}

        {route.layout !== 'blank' ? (
          <SiteHeader site={site} forceCompact={forceCompactHeader} />
        ) : null}

        <Main>
          <Container data-brand-profile-page={route.routePath.startsWith('/intoworkgroup/') || undefined}>
            {isBlogPost ? (
              <BlogHeader>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
                  {route.taxonomies.map((t) => (
                    <Badge key={t.id} $variant={t.kind === 'CATEGORY' ? 'default' : 'secondary'}>
                      {t.name}
                    </Badge>
                  ))}
                </div>
                <h1 style={{ margin: '0 0 10px', fontSize: 34, lineHeight: 1.15, letterSpacing: '-0.03em' }}>
                  {route.title}
                </h1>
                {route.excerpt ? (
                  <p style={{ margin: '0 0 14px', fontSize: 16, color: '#52525b' }}>{route.excerpt}</p>
                ) : null}
                <div style={{ fontSize: 13, color: '#71717a' }}>
                  By <strong>{route.author.name}</strong>
                  {route.publishedAt
                    ? ` • Published ${publishedDate.format(new Date(route.publishedAt))}`
                    : ' • Draft'}
                </div>
                {route.featuredImage && isSafeAssetUrl(route.featuredImage.url) ? (
                  <img
                    src={route.featuredImage.url}
                    alt={route.featuredImage.altText || route.title}
                    style={{ width: '100%', borderRadius: 10, marginTop: 20 }}
                  />
                ) : null}
              </BlogHeader>
            ) : null}

            <RenderBlocks blocks={mainBlocks.slice(0, contentStart)} {...blockEditorProps} />
            {breadcrumbs?.enabled ? <Breadcrumbs items={getBreadcrumbItems(breadcrumbs, payload)} /> : null}
            {contentStart < mainBlocks.length ? (
              <RenderBlocks blocks={mainBlocks.slice(contentStart)} {...blockEditorProps} />
            ) : null}
            {mainBlocks.length === 0 && !mainPlaceholderEnd ? (
              <div style={{ padding: '48px 0', color: '#71717a', textAlign: 'center' }}>
                No blocks on this page yet. Add blocks in the CMS Studio Page Editor.
              </div>
            ) : null}
          </Container>
          {mainPlaceholderEnd}
        </Main>

        {route.layout !== 'blank' && <SiteFooter site={site} generatedAt={payload.generatedAt} />}
        {!embeddedPreview ? <CookieConsentBanner config={site.cookieConsent} /> : null}
      </Shell>
    </NobsThemeProvider>
  );
}
