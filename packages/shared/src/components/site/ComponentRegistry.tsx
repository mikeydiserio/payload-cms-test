'use client';

import Link from 'next/link';
import {
  Badge,
  BasicTiles,
  BigHeroBanner,
  BrandStatement,
  BrandTile,
  BrandTileGrid,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Column,
  ContentFeature,
  DirectoryFeed,
  EventGallery,
  Grid,
  HeroBanner,
  ImpactBanner,
  InformationTile,
  InformationTileGrid,
  InlineEditProvider,
  InlineImage,
  InlineText,
  MediaTiles,
  NavigationTiles,
  ProfileGrid,
  RealStoriesSlider,
  Row,
  Slider,
  ValueWheel,
  isInlineFieldVisible,
  useInlineEdit,
  type InlineEditContextValue,
  type InlineImagePickRequest,
} from '../ui/index';
import { useMemo, useState, type ReactNode } from 'react';
import styled from 'styled-components';
import {
  getGridRows,
  getLayoutColumns,
  isSafeAssetUrl,
  isSafeHref,
  marketingBlockSchemas,
  navigationTilesSchema,
  sliderSlideComponents,
  type DirectoryFeedItem,
  type LayoutBlockNode,
} from '../../lib/shared/index';
import type { PublicForm } from '../../lib/payload/forms';
import { publishedDate } from '../../lib/site/published-date';
import { sanitizeHtml } from '../../lib/site/sanitize';
import { FormBlock } from './blocks/FormBlock';

const DEMO_DIRECTORY_ITEMS: readonly DirectoryFeedItem[] = [
  {
    id: 'preview-melbourne',
    title: 'Melbourne Central Hub',
    subtitle: 'Employment & Apprenticeship Support',
    category: 'Apprenticeships',
    location: 'Melbourne',
    state: 'VIC',
    postcode: '3000',
    summary: 'In-person advisory, employer partnerships, and career pathways.',
    badge: 'Flagship',
    tags: ['In-Person', 'Accessible'],
  },
  {
    id: 'preview-sydney',
    title: 'Sydney Training Centre',
    subtitle: 'Accredited Courses & Recruitment',
    category: 'Training & RTO',
    location: 'Sydney',
    state: 'NSW',
    postcode: '2000',
    summary: 'Vocational training workshops and local placement services.',
    tags: ['Workshops', 'Hybrid'],
  },
];

const HeroSection = styled.section`
  padding: 56px 0 40px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const HeroHeading = styled.h1`
  margin: 0;
  font-size: clamp(28px, 4.5vw, 46px);
  line-height: 1.12;
  letter-spacing: -0.03em;
  max-width: 780px;
`;

const HeroSubheading = styled.p`
  margin: 0;
  font-size: 17px;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.mutedForeground};
  max-width: 660px;
`;

const CtaRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 8px;
`;

const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 18px;
`;

const ImpactRow = styled(Row)`
  @container (33rem < width <= 55rem) { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  @container (max-width: 33rem) { grid-template-columns: minmax(0, 1fr); gap: 0.25rem; }
`;

const SectionBlock = styled.section`
  padding: 28px 0;

  @container (max-width: 55rem) { padding-block: 1rem; }
  &:has(#what-we-do:only-child) { padding: 0; }
`;

const SectionHeading = styled.h2`
  margin: 0 0 18px;
  font-size: 24px;
  letter-spacing: -0.02em;
`;

const RichProse = styled.div`
  font-size: 18px;
  line-height: 1.55;
  color: ${({ theme }) => theme.colors.foreground};

  h2 {
    margin: 32px 0 16px;
    font-size: clamp(1.75rem, 2.8vw, 2.35rem);
    font-weight: 600;
    line-height: 1.2;
    letter-spacing: -0.02em;
    color: #00053e;
  }

  h3 {
    margin: 26px 0 12px;
    font-size: clamp(1.25rem, 2vw, 1.5rem);
    font-weight: 600;
    line-height: 1.3;
    color: #00053e;
  }

  h4 {
    margin: 24px 0 12px;
    font-size: clamp(1.2rem, 1.9vw, 1.55rem);
    font-weight: 600;
    line-height: 1.35;
    color: #00053e;
  }

  p {
    margin: 0 0 18px;
  }

  a {
    color: #e33226;
    text-decoration: underline;
    text-underline-offset: 2px;
    transition: color 160ms ease;

    &:hover {
      color: #00053e;
    }
  }

  ul, ol {
    margin: 0 0 20px;
    padding-left: 24px;
  }

  li {
    margin-bottom: 8px;
  }

  blockquote {
    margin: 20px 0;
    padding: 12px 18px;
    border-left: 3px solid ${({ theme }) => theme.colors.primary};
    background: ${({ theme }) => theme.colors.surfaceMuted};
    border-radius: 0 ${({ theme }) => theme.radii.md} ${({ theme }) => theme.radii.md} 0;
  }

  code {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.88em;
    padding: 2px 5px;
    background: ${({ theme }) => theme.colors.surfaceMuted};
    border-radius: 4px;
  }

  img {
    display: block;
    max-width: 100%;
    height: auto;
    margin: 16px 0;
    border: none;
    border-radius: 0;
  }

  img.aligncenter {
    margin: 0 auto 2rem;
    max-width: min(100%, 502px);
  }

  img.alignfull {
    width: 100%;
    margin: 0 auto 2rem;
  }

  img.alignbadge {
    width: 119px;
    height: 119px;
    object-fit: contain;
    margin: 0 0 1.5rem;
  }

  details {
    margin: 0 0 14px;
    border-radius: 6px;
    overflow: hidden;
    background: #ffffff;
  }

  details > summary {
    list-style: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 18px 24px;
    background: #f0f1f4;
    color: #00053e;
    font-size: 1.08rem;
    font-weight: 600;
    line-height: 1.3;
    border-radius: 6px;
    transition: background-color 180ms ease, color 180ms ease, box-shadow 180ms ease;
  }

  details > summary::-webkit-details-marker {
    display: none;
  }

  details > summary::after {
    content: '';
    flex-shrink: 0;
    width: 10px;
    height: 10px;
    border-right: 2px solid currentColor;
    border-bottom: 2px solid currentColor;
    transform: rotate(45deg);
    transition: transform 180ms ease;
    margin-top: -4px;
  }

  details[open] > summary {
    background: #00053e;
    color: #ffffff;
    box-shadow: 0 10px 25px rgba(0, 5, 62, 0.16);
  }

  details[open] > summary::after {
    transform: rotate(225deg);
    margin-top: 4px;
  }

  details > :not(summary) {
    margin: 0;
    padding: 20px 24px 18px;
    font-size: 16px;
    line-height: 1.65;
  }

  details > ul,
  details > ol {
    padding-left: 42px;
  }

  details > ul li,
  details > ol li {
    margin-bottom: 10px;
  }

  details > ul li:last-child,
  details > ol li:last-child {
    margin-bottom: 0;
  }

  .iw-section-heading {
    margin: 48px 0 24px;
    text-align: center;
    font-size: clamp(1.9rem, 3.2vw, 2.75rem);
    font-weight: 600;
    line-height: 1.2;
    color: #00053e;
  }

  img.iw-inline-logo {
    display: inline-block;
    width: auto;
    max-width: 280px;
    max-height: 96px;
    object-fit: contain;
    margin: 12px 0;
  }

  .iw-photo-masonry {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr;
    grid-template-rows: 260px 260px;
    gap: 18px;
    margin: 40px 0;

    figure {
      margin: 0;
      border-radius: 6px;
      overflow: hidden;
      height: 100%;
    }

    img {
      width: 100%;
      height: 100%;
      margin: 0;
      object-fit: cover;
      object-position: center;
    }

    > figure:first-child {
      grid-row: span 2;
    }

    > figure:nth-child(2) {
      grid-column: span 2;
    }

    &[data-count='3'] > figure:nth-child(3) {
      grid-column: span 2;
    }
  }

  > :first-child {
    margin-top: 0;
  }

  > :last-child {
    margin-bottom: 0;
  }

  @container (max-width: 55rem) {
    font-size: 16px;
    line-height: 1.55;
    h2, h3, h4 { margin-block: 1.25rem 0.65rem; }
    p + h2 { margin-top: 1.25rem; }
    details > summary { padding: 14px 18px; font-size: 1rem; }
    details > :not(summary) { padding: 16px 18px; }
    details > ul, details > ol { padding-left: 34px; }
    .iw-photo-masonry {
      grid-template-columns: minmax(0, 1fr);
      grid-template-rows: auto;
      gap: 14px;
      > figure:first-child,
      > figure:nth-child(2),
      &[data-count='3'] > figure:nth-child(3) {
        grid-row: auto;
        grid-column: auto;
      }
      img {
        aspect-ratio: 16 / 10;
        height: auto;
      }
    }
  }
`;

const CtaBand = styled.section`
  background: #e8e8e8;
  padding: clamp(2.5rem, 5vw, 4rem) var(--hero-content-padding-x, 24px);
`;

const CtaCard = styled.div`
  max-width: var(--hero-content-max-width, 1100px);
  margin: 0 auto;
  padding: clamp(2rem, 4vw, 3.25rem) clamp(1.75rem, 4vw, 3.5rem);
  border-radius: 16px;
  background: #ffffff;
  color: #00053e;
  box-shadow: 0 18px 40px rgba(0, 5, 62, 0.08);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 24px;

  @container (max-width: 55rem) { padding: 1.75rem 1.5rem; gap: 1.25rem; }
  @container (max-width: 33rem) { align-items: flex-start; flex-direction: column; }
`;

const CtaCopy = styled.div`
  max-width: 620px;

  h2 {
    margin: 0 0 10px;
    font-size: clamp(1.65rem, 2.8vw, 2.25rem);
    font-weight: 700;
    line-height: 1.2;
    color: #00053e;
  }

  p {
    margin: 0;
    font-size: 1rem;
    line-height: 1.55;
    color: #374151;
  }
`;

const CtaPill = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 15px 30px;
  border-radius: 999px;
  background: #00053e;
  color: #ffffff;
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  text-decoration: none;
  transition: background-color 180ms ease, transform 180ms ease;

  a:hover &,
  &:hover {
    background: #e33226;
  }
`;

const StandaloneCtaWrap = styled(SectionBlock)`
  padding: 12px 0 32px;
`;

const Figure = styled.figure`
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;

  img {
    width: 100%;
    height: auto;
    border-radius: 6px;
    border: none;
    box-shadow: 0 20px 45px rgba(0, 5, 62, 0.1);
  }

  figcaption {
    font-size: 13px;
    color: ${({ theme }) => theme.colors.mutedForeground};
    text-align: center;
  }
`;

const RichProseEditable = styled.div`
  position: relative;
  border-radius: 6px;
  cursor: text;
  outline: 1.5px dashed transparent;
  outline-offset: 4px;
  transition: outline-color 140ms ease, background-color 140ms ease;

  &:hover {
    outline-color: rgba(109, 40, 217, 0.45);
    background-color: rgba(109, 40, 217, 0.04);
  }

  &:focus-visible {
    outline: 2px solid #6d28d9;
    outline-offset: 4px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const RichProseEmpty = styled.p`
  margin: 0;
  padding: 12px 0;
  color: ${({ theme }) => theme.colors.mutedForeground};
  font-style: italic;
`;

const EmptyImagePlaceholder = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 100%;
  min-height: 180px;
  padding: 24px;
  border: 2px dashed rgba(109, 40, 217, 0.45);
  border-radius: ${({ theme }) => theme.radii.lg};
  background: rgba(109, 40, 217, 0.04);
  color: #5b21b6;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 140ms ease, border-color 140ms ease;

  &:hover {
    background: rgba(109, 40, 217, 0.09);
    border-color: #6d28d9;
  }

  &:focus-visible {
    outline: 2px solid #6d28d9;
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

function HeroBlock({
  eyebrow,
  heading,
  subheading,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: {
  eyebrow: string;
  heading: string;
  subheading: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}) {
  const inlineEdit = useInlineEdit();
  const showEyebrow = isInlineFieldVisible(inlineEdit, 'eyebrow', Boolean(eyebrow));
  const showSubheading = isInlineFieldVisible(inlineEdit, 'subheading', Boolean(subheading));
  const showPrimary = isInlineFieldVisible(inlineEdit, 'primaryCtaLabel', Boolean(primaryLabel));
  const showSecondary = isInlineFieldVisible(
    inlineEdit,
    'secondaryCtaLabel',
    Boolean(secondaryLabel)
  );

  return (
    <HeroSection>
      {showEyebrow ? (
        <div>
          <Badge $variant="secondary">
            <InlineText field="eyebrow" value={eyebrow} label="Eyebrow" />
          </Badge>
        </div>
      ) : null}
      <HeroHeading>
        <InlineText field="heading" value={heading} label="Hero heading" />
      </HeroHeading>
      {showSubheading ? (
        <HeroSubheading>
          <InlineText field="subheading" value={subheading} label="Hero subheading" multiline />
        </HeroSubheading>
      ) : null}
      {showPrimary || showSecondary ? (
        <CtaRow>
          {showPrimary ? (
            <Link href={primaryHref}>
              <Button as="span" $size="lg">
                <InlineText
                  field="primaryCtaLabel"
                  value={primaryLabel}
                  label="Primary button label"
                />
              </Button>
            </Link>
          ) : null}
          {showSecondary ? (
            <Link href={secondaryHref}>
              <Button as="span" $size="lg" $variant="outline">
                <InlineText
                  field="secondaryCtaLabel"
                  value={secondaryLabel}
                  label="Secondary button label"
                />
              </Button>
            </Link>
          ) : null}
        </CtaRow>
      ) : null}
    </HeroSection>
  );
}

function InlineRichTextBlock({
  html,
  renderRichText,
}: {
  html: string;
  renderRichText?: InlineBlockEditorCallbacks['renderRichText'];
}) {
  const inlineEdit = useInlineEdit();
  const [editing, setEditing] = useState(false);

  if (!inlineEdit?.enabled || !renderRichText) {
    return (
      <SectionBlock>
        <RichProse dangerouslySetInnerHTML={{ __html: sanitizeHtml(html) }} />
      </SectionBlock>
    );
  }

  if (editing) {
    return (
      <SectionBlock>
        {renderRichText({
          value: html,
          onChange: (nextHtml) => inlineEdit.updateField('html', nextHtml),
          onClose: () => setEditing(false),
        })}
      </SectionBlock>
    );
  }

  const sanitized = sanitizeHtml(html);
  const isEmpty = !sanitized.replace(/<[^>]*>/g, '').trim() && !/<img\b/i.test(sanitized);

  function startEditing() {
    inlineEdit?.selectBlock?.();
    setEditing(true);
  }

  return (
    <SectionBlock>
      <RichProseEditable
        role="button"
        tabIndex={0}
        aria-label="Edit rich text"
        title="Click to edit rich text"
        data-inline-editable="richtext"
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          startEditing();
        }}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            event.stopPropagation();
            startEditing();
          }
        }}
      >
        {isEmpty ? (
          <RichProseEmpty>Click to edit rich text...</RichProseEmpty>
        ) : (
          <RichProse dangerouslySetInnerHTML={{ __html: sanitized }} />
        )}
      </RichProseEditable>
    </SectionBlock>
  );
}

function ImageBlock({
  url,
  alt,
  caption,
}: {
  url: string;
  alt: string;
  caption: string;
}) {
  const inlineEdit = useInlineEdit();
  const validUrl = Boolean(url && isSafeAssetUrl(url));
  const showCaption = isInlineFieldVisible(inlineEdit, 'caption', Boolean(caption));

  if (!validUrl) {
    if (!inlineEdit?.enabled) return null;
    return (
      <Figure>
        <EmptyImagePlaceholder
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            inlineEdit.selectBlock?.();
            inlineEdit.requestImagePick?.({
              fieldPath: 'url',
              altFieldPath: 'alt',
              currentAlt: alt,
              label: 'Choose image',
            });
          }}
        >
          <span>Choose image</span>
          <span style={{ fontSize: 12, fontWeight: 400, opacity: 0.8 }}>
            Click to select an image from Media Library
          </span>
        </EmptyImagePlaceholder>
        {showCaption ? (
          <figcaption>
            <InlineText field="caption" value={caption} label="Image caption" />
          </figcaption>
        ) : null}
      </Figure>
    );
  }

  return (
    <Figure>
      <InlineImage field="url" altField="alt" currentAlt={alt} label="Replace image" fill>
        <img src={url} alt={alt} />
      </InlineImage>
      {showCaption ? (
        <figcaption>
          <InlineText field="caption" value={caption} label="Image caption" />
        </figcaption>
      ) : null}
    </Figure>
  );
}

function FeaturesBlock({
  heading,
  items,
}: {
  heading: string;
  items: Array<{ title?: string; description?: string }>;
}) {
  const inlineEdit = useInlineEdit();
  const showHeading = isInlineFieldVisible(inlineEdit, 'heading', Boolean(heading));

  return (
    <SectionBlock>
      {showHeading ? (
        <SectionHeading>
          <InlineText field="heading" value={heading} label="Features heading" />
        </SectionHeading>
      ) : null}
      <FeatureGrid>
        {items.map((item, idx) => (
          <Card key={idx}>
            <CardHeader>
              <CardTitle>
                <InlineText
                  field={`items.${idx}.title`}
                  value={item.title ?? `Feature ${idx + 1}`}
                  label={`Feature ${idx + 1} title`}
                />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p style={{ margin: 0, fontSize: 14, color: '#52525b', lineHeight: 1.6 }}>
                <InlineText
                  field={`items.${idx}.description`}
                  value={item.description ?? ''}
                  label={`Feature ${idx + 1} description`}
                  placeholder="Add description..."
                  multiline
                />
              </p>
            </CardContent>
          </Card>
        ))}
      </FeatureGrid>
    </SectionBlock>
  );
}

function CtaBlock({
  heading,
  description,
  buttonLabel,
  buttonHref,
}: {
  heading: string;
  description: string;
  buttonLabel: string;
  buttonHref: string;
}) {
  const inlineEdit = useInlineEdit();
  const showHeading = isInlineFieldVisible(inlineEdit, 'heading', Boolean(heading));
  const showDescription = isInlineFieldVisible(inlineEdit, 'description', Boolean(description));
  const showButton = isInlineFieldVisible(inlineEdit, 'buttonLabel', Boolean(buttonLabel));
  const isExternal = /^https?:\/\//i.test(buttonHref);
  const externalProps = isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {};

  if (!showHeading && !showDescription) {
    if (!showButton) return null;
    return (
      <StandaloneCtaWrap>
        <Link href={buttonHref} style={{ textDecoration: 'none' }} {...externalProps}>
          <CtaPill>
            <InlineText field="buttonLabel" value={buttonLabel} label="CTA button label" />
          </CtaPill>
        </Link>
      </StandaloneCtaWrap>
    );
  }

  return (
    <CtaBand data-cta-band="">
      <CtaCard>
        <CtaCopy>
          {showHeading ? (
            <h2>
              <InlineText field="heading" value={heading} label="CTA heading" />
            </h2>
          ) : null}
          {showDescription ? (
            <p>
              <InlineText
                field="description"
                value={description}
                label="CTA description"
                multiline
              />
            </p>
          ) : null}
        </CtaCopy>
        {showButton ? (
          <Link href={buttonHref} style={{ textDecoration: 'none' }} {...externalProps}>
            <CtaPill>
              <InlineText field="buttonLabel" value={buttonLabel} label="CTA button label" />
            </CtaPill>
          </Link>
        ) : null}
      </CtaCard>
    </CtaBand>
  );
}

export interface BlogPostPreview {
  id: string;
  title: string;
  routePath: string;
  excerpt: string | null;
  publishedAt: string | null;
  author: { name: string };
}

/** Posts are resolved on the server (see `src/lib/payload/delivery.ts`), not fetched in the browser. */
function BlogListBlock({ heading, posts: allPosts }: { heading?: string; posts: BlogPostPreview[] }) {
  const inlineEdit = useInlineEdit();
  const posts = allPosts.filter((post) => isSafeHref(post.routePath));
  const showHeading = isInlineFieldVisible(inlineEdit, 'heading', Boolean(heading));

  return (
    <SectionBlock>
      {showHeading ? (
        <SectionHeading>
          <InlineText field="heading" value={heading ?? ''} label="Blog section heading" />
        </SectionHeading>
      ) : null}
      <FeatureGrid>
        {posts.map((post) => (
          <Link key={post.id} href={post.routePath}>
            <Card style={{ height: '100%' }}>
              <CardHeader>
                <CardTitle>{post.title}</CardTitle>
                <CardDescription>
                  {post.author.name}
                  {post.publishedAt
                    ? ` • ${publishedDate.format(new Date(post.publishedAt))}`
                    : ''}
                </CardDescription>
              </CardHeader>
              {post.excerpt ? (
                <CardContent>
                  <p style={{ margin: 0, fontSize: 13, color: '#52525b' }}>{post.excerpt}</p>
                </CardContent>
              ) : null}
            </Card>
          </Link>
        ))}
      </FeatureGrid>
    </SectionBlock>
  );
}

const LayoutGrid = styled.div<{ $columns: number; $weights?: string }>`
  display: grid;
  width: 100%;
  gap: clamp(12px, 2vw, 24px);
  grid-template-columns: ${({ $columns, $weights }) => $weights ?? `repeat(${$columns}, minmax(0, 1fr))`};
  > div { min-width: 0; overflow-wrap: anywhere; }
  @media (max-width: 900px) {
    grid-template-columns: repeat(${({ $columns }) => Math.min(2, $columns)}, minmax(0, 1fr));
  }
  @media (max-width: 560px) { grid-template-columns: minmax(0, 1fr); }
`;

const SPACING_PX: Record<string, string> = {
  none: '0px',
  sm: '12px',
  md: '24px',
  lg: '40px',
  xl: '64px',
};

const RADIUS_PX: Record<string, string> = {
  none: '0px',
  sm: '4px',
  md: '8px',
  lg: '14px',
  xl: '24px',
};

const SAFE_HTML_ID_RE = /^[A-Za-z][A-Za-z0-9_-]*$/;
const SAFE_CLASS_RE = /^[A-Za-z0-9_ -]+$/;
const SAFE_CSS_COLOR_RE = /^(?:#[0-9a-f]{3,8}|(?:rgb|rgba|hsl|hsla)\([0-9.,% /]+\)|[a-z]{3,24})$/i;
const SAFE_CSS_GRADIENT_RE = /^(?:repeating-)?(?:linear|radial|conic)-gradient\([\w#%.,()+ /-]+\)$/i;

function safeCssColor(raw?: string): string | undefined {
  const trimmed = raw?.trim();
  if (!trimmed || !SAFE_CSS_COLOR_RE.test(trimmed)) return undefined;
  return trimmed;
}

function safeCssGradient(raw?: string): string | undefined {
  const trimmed = raw?.trim();
  if (!trimmed || !SAFE_CSS_GRADIENT_RE.test(trimmed) || /url\s*\(/i.test(trimmed)) {
    return undefined;
  }
  return trimmed;
}

interface PresentationStyleProps {
  $editorInteractive: boolean;
  $selected: boolean;
  $hiddenInPreview: boolean;
  $textAlign?: 'left' | 'center' | 'right';
  $contentWidth?: 'narrow' | 'normal' | 'wide' | 'full';
  $textColor?: string;
  $backgroundColor?: string;
  $backgroundGradient?: string;
  $paddingTop?: string;
  $paddingBottom?: string;
  $paddingX?: string;
  $marginTop?: string;
  $marginBottom?: string;
  $borderRadius?: string;
  $hideOnMobile?: boolean;
  $hideOnTablet?: boolean;
  $hideOnDesktop?: boolean;
}

const BlockPresentationFrame = styled.div<PresentationStyleProps>`
  position: relative;
  display: block;
  width: 100%;
  box-sizing: border-box;
  ${({ $contentWidth }) =>
    $contentWidth === 'narrow'
      ? 'max-width: 720px; margin-inline: auto;'
      : $contentWidth === 'normal'
        ? 'max-width: 1100px; margin-inline: auto;'
        : $contentWidth === 'wide'
          ? 'max-width: 1320px; margin-inline: auto;'
          : $contentWidth === 'full'
            ? 'width: 100cqw; max-width: none; margin-inline: calc((100% - 100cqw) / 2);'
            : ''}
  ${({ $textAlign }) => ($textAlign ? `text-align: ${$textAlign};` : '')}
  ${({ $textColor }) =>
    $textColor
      ? `color: ${$textColor};
         h1, h2, h3, h4, h5, h6, p, li, span, blockquote, figcaption, small { color: ${$textColor}; }`
      : ''}
  ${({ $backgroundColor }) => ($backgroundColor ? `background-color: ${$backgroundColor};` : '')}
  ${({ $backgroundGradient }) => ($backgroundGradient ? `background-image: ${$backgroundGradient};` : '')}
  ${({ $paddingTop }) => ($paddingTop ? `padding-top: ${$paddingTop};` : '')}
  ${({ $paddingBottom }) => ($paddingBottom ? `padding-bottom: ${$paddingBottom};` : '')}
  ${({ $paddingX }) => ($paddingX ? `padding-inline: ${$paddingX};` : '')}
  ${({ $marginTop }) => ($marginTop ? `margin-top: ${$marginTop};` : '')}
  ${({ $marginBottom }) => ($marginBottom ? `margin-bottom: ${$marginBottom};` : '')}
  ${({ $borderRadius }) => ($borderRadius ? `border-radius: ${$borderRadius};` : '')}

  ${({ $textAlign }) =>
    $textAlign === 'center'
      ? `
        h1, h2, h3, p { margin-inline: auto; }
        > section { align-items: center; }
        [data-hero-banner-inner] { justify-items: center; }
      `
      : $textAlign === 'right'
        ? `
          h1, h2, h3, p { margin-left: auto; margin-right: 0; }
          > section { align-items: flex-end; }
          [data-hero-banner-inner] { justify-items: end; }
        `
        : ''}

  ${({ $editorInteractive, $hideOnMobile }) =>
    !$editorInteractive && $hideOnMobile
      ? '@media (max-width: 639px) { display: none; }'
      : ''}
  ${({ $editorInteractive, $hideOnTablet }) =>
    !$editorInteractive && $hideOnTablet
      ? '@media (min-width: 640px) and (max-width: 1024px) { display: none; }'
      : ''}
  ${({ $editorInteractive, $hideOnDesktop }) =>
    !$editorInteractive && $hideOnDesktop
      ? '@media (min-width: 1025px) { display: none; }'
      : ''}

  ${({ $hiddenInPreview }) =>
    $hiddenInPreview ? 'opacity: 0.38; filter: grayscale(0.55);' : ''}

  ${({ $editorInteractive, $selected }) =>
    $editorInteractive
      ? `
        cursor: pointer;
        transition: box-shadow 140ms ease;

        &::after {
          content: '';
          position: absolute;
          inset: 0;
          z-index: 25;
          pointer-events: none;
          border-radius: inherit;
          border: ${$selected ? '2px solid #6d28d9' : '2px dashed transparent'};
          background: ${$selected ? 'rgba(109, 40, 217, 0.12)' : 'transparent'};
          box-shadow: ${$selected ? 'inset 0 0 0 1px rgba(255, 255, 255, 0.55), 0 0 0 3px rgba(109, 40, 217, 0.22)' : 'none'};
          transition: border-color 140ms ease, background-color 140ms ease, box-shadow 140ms ease;
        }

        &:hover::after {
          border-color: ${$selected ? '#6d28d9' : 'rgba(109, 40, 217, 0.48)'};
          background: ${$selected ? 'rgba(109, 40, 217, 0.12)' : 'rgba(109, 40, 217, 0.04)'};
        }

        &:has([data-inline-editing='true'])::after {
          background: transparent;
        }
      `
      : ''}
`;

export interface InlineBlockEditorCallbacks {
  onUpdateField: (blockId: string, fieldPath: string, value: string) => void;
  onRequestImagePick: (blockId: string, request: InlineImagePickRequest) => void;
  renderRichText?: (options: {
    value: string;
    onChange: (html: string) => void;
    onClose: () => void;
  }) => ReactNode;
}

export interface RenderBlockEditorProps {
  selectedBlockId?: string | null;
  onSelectBlock?: (blockId: string) => void;
  viewportMode?: 'desktop' | 'tablet' | 'mobile';
  inlineEditor?: InlineBlockEditorCallbacks;
}

function BlockInlineScope({
  blockId,
  isSelected,
  inlineEditor,
  onSelectBlock,
  children,
}: {
  blockId: string;
  isSelected: boolean;
  inlineEditor: InlineBlockEditorCallbacks;
  onSelectBlock?: (blockId: string) => void;
  children: ReactNode;
}) {
  const [activeField, setActiveField] = useState<string | null>(null);
  const contextValue = useMemo<InlineEditContextValue>(
    () => ({
      enabled: true,
      isBlockSelected: isSelected,
      activeField,
      setActiveField,
      updateField: (fieldPath, value) => inlineEditor.onUpdateField(blockId, fieldPath, value),
      requestImagePick: (request) => inlineEditor.onRequestImagePick(blockId, request),
      selectBlock: onSelectBlock ? () => onSelectBlock(blockId) : undefined,
    }),
    [activeField, blockId, inlineEditor, isSelected, onSelectBlock]
  );

  return <InlineEditProvider value={contextValue}>{children}</InlineEditProvider>;
}

export function RenderBlock({
  block,
  demo = false,
  selectedBlockId,
  onSelectBlock,
  viewportMode,
  inlineEditor,
}: {
  block: LayoutBlockNode;
  demo?: boolean;
} & RenderBlockEditorProps) {
  const activeInlineEditor = !demo ? inlineEditor : undefined;
  const content = renderBlockContent({
    block,
    demo,
    selectedBlockId,
    onSelectBlock,
    viewportMode,
    inlineEditor: activeInlineEditor,
  });
  if (!content) return null;

  const isSelected = Boolean(onSelectBlock && selectedBlockId === block.id);
  const rendered = activeInlineEditor ? (
    <BlockInlineScope
      blockId={block.id}
      isSelected={isSelected}
      inlineEditor={activeInlineEditor}
      onSelectBlock={onSelectBlock}
    >
      {content}
    </BlockInlineScope>
  ) : (
    content
  );

  const p = block.presentation;
  const customId = p?.customId?.trim();
  const safeId = customId && SAFE_HTML_ID_RE.test(customId) ? customId : undefined;
  const customClass = p?.customClassName?.trim();
  const safeClass = customClass && SAFE_CLASS_RE.test(customClass) ? customClass : undefined;
  const ariaLabel = p?.ariaLabel?.trim() || undefined;
  const hasBannerAlignment = block.component === 'heroBanner' &&
    marketingBlockSchemas.heroBanner.shape.contentAlignment.safeParse(block.props.contentAlignment).data !== undefined;
  const textAlign = !hasBannerAlignment && p?.textAlign !== 'default' ? p?.textAlign : undefined;
  const contentWidth = p?.contentWidth && p.contentWidth !== 'default' ? p.contentWidth : undefined;
  const textColor = safeCssColor(p?.textColor);
  const backgroundColor = safeCssColor(p?.backgroundColor);
  const backgroundGradient = safeCssGradient(p?.backgroundGradient);
  const paddingTop = p?.paddingTop && p.paddingTop !== 'default' ? SPACING_PX[p.paddingTop] : undefined;
  const paddingBottom =
    p?.paddingBottom && p.paddingBottom !== 'default' ? SPACING_PX[p.paddingBottom] : undefined;
  const paddingX = p?.paddingX && p.paddingX !== 'default' ? SPACING_PX[p.paddingX] : undefined;
  const marginTop = p?.marginTop && p.marginTop !== 'default' ? SPACING_PX[p.marginTop] : undefined;
  const marginBottom =
    p?.marginBottom && p.marginBottom !== 'default' ? SPACING_PX[p.marginBottom] : undefined;
  const borderRadius =
    p?.borderRadius && p.borderRadius !== 'default' ? RADIUS_PX[p.borderRadius] : undefined;
  const hideOnMobile = Boolean(p?.hideOnMobile);
  const hideOnTablet = Boolean(p?.hideOnTablet);
  const hideOnDesktop = Boolean(p?.hideOnDesktop);

  const hasPresentation = Boolean(
    (p?.variant && p.variant !== 'default') ||
      safeId ||
      safeClass ||
      ariaLabel ||
      textAlign ||
      contentWidth ||
      textColor ||
      backgroundColor ||
      backgroundGradient ||
      paddingTop ||
      paddingBottom ||
      paddingX ||
      marginTop ||
      marginBottom ||
      borderRadius ||
      hideOnMobile ||
      hideOnTablet ||
      hideOnDesktop
  );

  if (!onSelectBlock && !hasPresentation) return rendered;

  const hiddenInPreview = Boolean(
    onSelectBlock &&
      ((viewportMode === 'mobile' && hideOnMobile) ||
        (viewportMode === 'tablet' && hideOnTablet) ||
        ((!viewportMode || viewportMode === 'desktop') && hideOnDesktop))
  );

  return (
    <BlockPresentationFrame
      id={safeId}
      className={safeClass}
      aria-label={ariaLabel}
      $editorInteractive={Boolean(onSelectBlock)}
      $selected={isSelected}
      $hiddenInPreview={hiddenInPreview}
      $textAlign={textAlign}
      $contentWidth={contentWidth}
      $textColor={textColor}
      $backgroundColor={backgroundColor}
      $backgroundGradient={backgroundGradient}
      $paddingTop={paddingTop}
      $paddingBottom={paddingBottom}
      $paddingX={paddingX}
      $marginTop={marginTop}
      $marginBottom={marginBottom}
      $borderRadius={borderRadius}
      $hideOnMobile={hideOnMobile}
      $hideOnTablet={hideOnTablet}
      $hideOnDesktop={hideOnDesktop}
      data-block-component={block.component === 'newsCards' ? 'basicTiles' : block.component}
      data-block-variant={p?.variant ?? 'default'}
      data-block-width={contentWidth}
      data-editor-block-id={onSelectBlock ? block.id : undefined}
      data-editor-block-component={
        onSelectBlock ? (block.component === 'newsCards' ? 'basicTiles' : block.component) : undefined
      }
      data-editor-selected={isSelected ? 'true' : undefined}
      onClick={
        onSelectBlock
          ? (event) => {
              event.stopPropagation();
              onSelectBlock(block.id);
            }
          : undefined
      }
    >
      {rendered}
    </BlockPresentationFrame>
  );
}

function renderBlockContent({
  block,
  demo = false,
  selectedBlockId,
  onSelectBlock,
  viewportMode,
  inlineEditor,
}: {
  block: LayoutBlockNode;
  demo?: boolean;
} & RenderBlockEditorProps) {
  const props = block.props ?? {};

  const text = (key: string) => typeof props[key] === 'string' ? props[key] : undefined;
  const media = (key: string) => {
    const value = text(key);
    return value && isSafeAssetUrl(value) ? value : undefined;
  };
  const link = (key: string) => {
    const value = text(key);
    return value && isSafeHref(value) ? value : undefined;
  };

  if (block.component === 'grid') {
    const { count } = getLayoutColumns(block);
    // Source keyed this off the block id; Payload stores it as the grid's `rowVariant`.
    const LayoutRow = (props.rowVariant === 'impact' || block.id === 'home-impact') && count === 3 ? ImpactRow : Row;
    return <Grid>{getGridRows(block).map((slots) => (
      <LayoutRow key={slots[0]} columns={count}>
        {slots.map((slot) => <Column key={slot}>
          <RenderBlocks
            blocks={block.children?.[slot] ?? []}
            demo={demo}
            selectedBlockId={selectedBlockId}
            onSelectBlock={onSelectBlock}
            viewportMode={viewportMode}
            inlineEditor={inlineEditor}
          />
        </Column>)}
      </LayoutRow>
    ))}</Grid>;
  }

  switch (block.component) {
    case 'columns': {
      const { count, layout, slots } = getLayoutColumns(block);
      const weights = layout === 'thirdSplit' ? 'minmax(0, 1fr) minmax(0, 2fr)'
        : layout === 'quarterSplit' ? 'minmax(0, 1fr) minmax(0, 3fr)' : undefined;
      return <LayoutGrid $columns={count} $weights={weights}>{slots.map((slot, index) => {
        const children = block.children?.[slot] ?? [];
        return <div key={slot}>
          {demo && !children.length ? (
            <small>Empty cell {index + 1}</small>
          ) : (
            <RenderBlocks
              blocks={children}
              demo={demo}
              selectedBlockId={selectedBlockId}
              onSelectBlock={onSelectBlock}
              viewportMode={viewportMode}
              inlineEditor={inlineEditor}
            />
          )}
        </div>;
      })}</LayoutGrid>;
    }
    case 'breadcrumbs': {
      const parentLabel = text('parentLabel');
      return <Breadcrumbs items={[
        { label: text('homeLabel') || 'Home', href: '/', inlineField: 'homeLabel' },
        ...(parentLabel ? [{ label: parentLabel, href: link('parentHref'), inlineField: 'parentLabel' }] : []),
        { label: text('currentLabel') || 'Current page', inlineField: 'currentLabel' },
      ]} />;
    }
    case 'bigHeroBanner':
      return <BigHeroBanner heading={text('heading')} description={text('description')}
        imageUrl={media('imageUrl')} imageAlt={text('imageAlt')}
        ctaLabel={text('ctaLabel')} ctaHref={link('ctaHref')}
        enableAnimation={props.enableAnimation !== false} />;
    case 'heroBanner':
      return <HeroBanner heading={text('heading') || 'Page title'} description={text('description')}
        eyebrow={text('eyebrow')} imageUrl={media('imageUrl')} videoUrl={media('videoUrl')}
        backgroundMode={marketingBlockSchemas.heroBanner.shape.backgroundMode.safeParse(props.backgroundMode).data}
        fallbackImageUrl={media('fallbackImageUrl')} backgroundColor={text('backgroundColor')}
        backgroundGradient={text('backgroundGradient')}
        contentAlignment={marketingBlockSchemas.heroBanner.shape.contentAlignment.safeParse(
          props.contentAlignment ?? block.presentation?.textAlign,
        ).data}
        ctaLabel={text('ctaLabel')} ctaHref={link('ctaHref')} />;
    case 'realStoriesSlider': {
      const stories = marketingBlockSchemas.realStoriesSlider.safeParse(props);
      return stories.success ? <RealStoriesSlider {...stories.data} showEmpty={demo || Boolean(onSelectBlock)} /> : null;
    }
    case 'slider': {
      const slider = marketingBlockSchemas.slider.safeParse(props);
      const slides = (block.children?.slides ?? []).filter((slide) =>
        sliderSlideComponents.some((component) => component === slide.component));
      return slider.success ? <Slider {...slider.data}>
        {slides.map((slide) => (
          <RenderBlock
            key={slide.id}
            block={slide}
            demo={demo}
            selectedBlockId={selectedBlockId}
            onSelectBlock={onSelectBlock}
            viewportMode={viewportMode}
            inlineEditor={inlineEditor}
          />
        ))}
      </Slider> : null;
    }
    case 'brandTile': {
      const brand = marketingBlockSchemas.brandTile.safeParse(props);
      if (!brand.success) return null;
      const href = brand.data.ctaHref;
      const previewHref = demo && href?.startsWith('/intoworkgroup/')
        ? href.replace('/intoworkgroup/', '/brands/').replace(/\/$/, '') : href;
      return <BrandTile {...brand.data} ctaHref={previewHref} />;
    }
    case 'mediaTiles': {
      const media = marketingBlockSchemas.mediaTiles.safeParse(props);
      return media.success ? <MediaTiles {...media.data} /> : null;
    }
    case 'basicTiles':
    case 'newsCards': {
      const tiles = marketingBlockSchemas.basicTiles.safeParse(props);
      return tiles.success ? <BasicTiles {...tiles.data} /> : null;
    }
    case 'contentFeature': {
      const feature = marketingBlockSchemas.contentFeature.safeParse(props);
      return feature.success ? <ContentFeature {...feature.data} /> : null;
    }
    case 'valueWheel': {
      const wheel = marketingBlockSchemas.valueWheel.safeParse(props);
      return wheel.success ? <ValueWheel {...wheel.data} /> : null;
    }
    case 'navigationTiles': {
      const tiles = navigationTilesSchema.safeParse(props);
      return tiles.success ? <NavigationTiles {...tiles.data} /> : null;
    }
    case 'informationTile': {
      const tile = marketingBlockSchemas.informationTile.safeParse(props);
      const tileFields = tile.success ? tile.data : {
        description: text('description'),
        imageAlt: text('imageAlt'),
        ctaLabel: text('ctaLabel'),
      };
      return <InformationTile {...tileFields} heading={text('heading') || 'Information'}
        imageUrl={media('imageUrl')} ctaHref={link('ctaHref')} />;
    }
    case 'brandStatement': {
      const statement = marketingBlockSchemas.brandStatement.safeParse(props);
      return statement.success ? <BrandStatement {...statement.data} showEmpty={demo || Boolean(onSelectBlock)} /> : null;
    }
    case 'impactBanner': {
      const impact = marketingBlockSchemas.impactBanner.safeParse(props);
      return impact.success ? <ImpactBanner {...impact.data} showEmpty={demo || Boolean(onSelectBlock)} /> : null;
    }
    case 'eventGallery': {
      const gallery = marketingBlockSchemas.eventGallery.safeParse(props);
      return gallery.success ? <EventGallery {...gallery.data} showEmpty={demo || Boolean(onSelectBlock)} /> : null;
    }
    case 'profileGrid': {
      const grid = marketingBlockSchemas.profileGrid.safeParse(props);
      return grid.success ? <ProfileGrid {...grid.data} showEmpty={demo || Boolean(onSelectBlock)} /> : null;
    }
    case 'hero': {
      const eyebrow = typeof props['eyebrow'] === 'string' ? props['eyebrow'] : '';
      const heading = typeof props['heading'] === 'string' ? props['heading'] : 'Untitled Hero';
      const subheading = typeof props['subheading'] === 'string' ? props['subheading'] : '';
      const primaryLabel = typeof props['primaryCtaLabel'] === 'string' ? props['primaryCtaLabel'] : '';
      const primaryRawHref = typeof props['primaryCtaHref'] === 'string' ? props['primaryCtaHref'] : '/';
      const primaryHref = isSafeHref(primaryRawHref) ? primaryRawHref : '/';
      const secondaryLabel =
        typeof props['secondaryCtaLabel'] === 'string' ? props['secondaryCtaLabel'] : '';
      const secondaryRawHref =
        typeof props['secondaryCtaHref'] === 'string' ? props['secondaryCtaHref'] : '/';
      const secondaryHref = isSafeHref(secondaryRawHref) ? secondaryRawHref : '/';

      return (
        <HeroBlock
          eyebrow={eyebrow}
          heading={heading}
          subheading={subheading}
          primaryLabel={primaryLabel}
          primaryHref={primaryHref}
          secondaryLabel={secondaryLabel}
          secondaryHref={secondaryHref}
        />
      );
    }

    case 'richText': {
      const html = typeof props['html'] === 'string' ? props['html'] : '';
      return <InlineRichTextBlock html={html} renderRichText={inlineEditor?.renderRichText} />;
    }

    case 'image': {
      const url = typeof props['url'] === 'string' ? props['url'] : '';
      const alt = typeof props['alt'] === 'string' ? props['alt'] : '';
      const caption = typeof props['caption'] === 'string' ? props['caption'] : '';
      if ((!url || !isSafeAssetUrl(url)) && !inlineEditor) return null;
      return <ImageBlock url={url} alt={alt} caption={caption} />;
    }

    case 'features': {
      const heading = typeof props['heading'] === 'string' ? props['heading'] : '';
      const items = Array.isArray(props['items'])
        ? (props['items'] as Array<{ title?: string; description?: string }>)
        : [];
      return <FeaturesBlock heading={heading} items={items} />;
    }

    case 'cta': {
      const heading = typeof props['heading'] === 'string' ? props['heading'] : '';
      const description = typeof props['description'] === 'string' ? props['description'] : '';
      const buttonLabel = typeof props['buttonLabel'] === 'string' ? props['buttonLabel'] : '';
      const buttonRawHref = typeof props['buttonHref'] === 'string' ? props['buttonHref'] : '/';
      const buttonHref = isSafeHref(buttonRawHref) ? buttonRawHref : '/';
      return (
        <CtaBlock
          heading={heading}
          description={description}
          buttonLabel={buttonLabel}
          buttonHref={buttonHref}
        />
      );
    }

    case 'form': {
      const formSlug = typeof props['formSlug'] === 'string' ? props['formSlug'] : '';
      const heading = typeof props['heading'] === 'string' ? props['heading'] : undefined;
      if (demo) return <SectionBlock><h3>{heading || 'Form'}</h3><p>CMS form: {formSlug || 'Choose a form slug'}</p>
        <form onSubmit={(event) => event.preventDefault()}>
          <label>Email address <input type="email" required /></label>
          <button type="submit">Submit preview</button>
        </form>
      </SectionBlock>;
      return (
        <SectionBlock>
          <FormBlock form={(props['form'] as PublicForm | null | undefined) ?? null} heading={heading} />
        </SectionBlock>
      );
    }

    case 'blogList': {
      const heading = typeof props['heading'] === 'string' ? props['heading'] : 'Latest Posts';
      const limit = typeof props['limit'] === 'number' ? props['limit'] : 3;
      if (demo) return <SectionBlock><h3>{heading}</h3><ul>
        {Array.from({ length: Math.max(0, Math.min(20, Math.trunc(limit))) }, (_, index) =>
          <li key={index}>Sample article {index + 1}</li>)}
      </ul></SectionBlock>;
      const posts = Array.isArray(props['posts']) ? (props['posts'] as BlogPostPreview[]) : [];
      return <BlogListBlock heading={heading} posts={posts} />;
    }

    case 'DirectoryFeed': {
      const heading = text('heading') ?? 'Find a Location or Service';
      const subheading = text('subheading');
      const endpoint = text('endpoint') ?? '/api/locations/feed';
      if (demo) {
        return (
          <SectionBlock>
            <SectionHeading>{heading}</SectionHeading>
            {subheading ? <p style={{ margin: '0 0 12px', fontSize: 13 }}>{subheading}</p> : null}
            <FeatureGrid>
              {DEMO_DIRECTORY_ITEMS.map((item) => (
                <Card key={item.id}>
                  <CardHeader>
                    <CardTitle>{item.title}</CardTitle>
                    <CardDescription>
                      {[item.category, item.location, item.state].filter(Boolean).join(' • ')}
                    </CardDescription>
                  </CardHeader>
                  {item.summary ? (
                    <CardContent>
                      <p style={{ margin: 0, fontSize: 13 }}>{item.summary}</p>
                    </CardContent>
                  ) : null}
                </Card>
              ))}
            </FeatureGrid>
          </SectionBlock>
        );
      }

      const rawColumns = props['columns'];
      const columns: 1 | 2 | 3 = rawColumns === 1 || rawColumns === 2 ? rawColumns : 3;
      const pageSize =
        typeof props['pageSize'] === 'number' && Number.isInteger(props['pageSize'])
          ? props['pageSize']
          : 12;

      return (
        <SectionBlock>
          <DirectoryFeed
            heading={heading}
            subheading={subheading}
            endpoint={endpoint}
            searchPlaceholder={text('searchPlaceholder')}
            categoryLabel={text('categoryLabel')}
            locationLabel={text('locationLabel')}
            emptyMessage={text('emptyMessage')}
            pageSize={pageSize}
            columns={columns}
            showSearch={props['showSearch'] !== false}
            showCategoryFilter={props['showCategoryFilter'] !== false}
            showLocationFilter={props['showLocationFilter'] !== false}
            ctaLabel={text('ctaLabel')}
          />
        </SectionBlock>
      );
    }

    default:
      return null;
  }
}

export function RenderBlocks({
  blocks,
  demo = false,
  selectedBlockId,
  onSelectBlock,
  viewportMode,
  inlineEditor,
}: {
  blocks: LayoutBlockNode[];
  demo?: boolean;
} & RenderBlockEditorProps) {
  const sections: LayoutBlockNode[][] = [];
  for (const block of blocks) {
    const previous = sections.at(-1);
    if (
      (block.component === 'informationTile' || block.component === 'brandTile') &&
      previous?.[0]?.component === block.component
    ) {
      previous.push(block);
    } else {
      sections.push([block]);
    }
  }

  return sections.map((section) => {
    const first = section[0];
    if (!first) return null;
    if (first.component === 'informationTile') {
      return (
        <InformationTileGrid key={first.id}>
          {section.map((block) => (
            <RenderBlock
              key={block.id}
              block={block}
              demo={demo}
              selectedBlockId={selectedBlockId}
              onSelectBlock={onSelectBlock}
              viewportMode={viewportMode}
              inlineEditor={inlineEditor}
            />
          ))}
        </InformationTileGrid>
      );
    }
    if (first.component === 'brandTile') {
      return (
        <BrandTileGrid key={first.id}>
          {section.map((block) => (
            <RenderBlock
              key={block.id}
              block={block}
              demo={demo}
              selectedBlockId={selectedBlockId}
              onSelectBlock={onSelectBlock}
              viewportMode={viewportMode}
              inlineEditor={inlineEditor}
            />
          ))}
        </BrandTileGrid>
      );
    }
    return (
      <RenderBlock
        key={first.id}
        block={first}
        demo={demo}
        selectedBlockId={selectedBlockId}
        onSelectBlock={onSelectBlock}
        viewportMode={viewportMode}
        inlineEditor={inlineEditor}
      />
    );
  });
}

