'use client';

import { useId, useRef } from 'react';
import { isSafeHref, type MarketingBlockProps } from '../../../lib/shared/index';
import { CirclePlay, Megaphone, ScrollText } from 'lucide-react';
import styled from 'styled-components';
import { getScrollTriggerScroller, gsap, registerGsapScrollTrigger, useGSAP } from './gsap-scroll';
import { InlineText, isInlineFieldVisible, useInlineEdit } from './inline-editable';

const Section = styled.section`
  container-type: inline-size;
  padding-block: clamp(2rem, 5vw, 5rem);

  @container (max-width: 52rem) { padding-block: 1.5rem; }

  h2 {
    margin: 0 0 2rem;
    text-align: center;
    color: #04083e;
    font-size: clamp(1.8rem, 3vw, 3.2rem);

    @container (max-width: 52rem) { margin-bottom: 1rem; }
  }
`;

const Tiles = styled.ul`
  position: relative;
  columns: 3;
  column-gap: clamp(1rem, 4cqw, 4rem);
  list-style: none;
  margin: 0;
  padding: 0;

  > li {
    position: relative;
    break-inside: avoid;
    margin-bottom: clamp(1rem, 2cqw, 2rem);
  }

  @container (max-width: 52rem) {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.875rem;
    > li { margin: 0; display: grid; }
  }
  @container (max-width: 31rem) { grid-template-columns: minmax(0, 1fr); }
`;

const Card = styled.article`
  border-radius: 0.8rem;
  background: #fcf4dd;
  color: #04083e;
  padding: clamp(1.4rem, 3cqw, 3.1rem);
  overflow-wrap: anywhere;

  > svg {
    display: block;
    width: clamp(2rem, 4.5cqw, 4rem);
    height: auto;
    color: #df261d;
    margin-bottom: 1.25rem;
  }

  h3 { margin: 0; line-height: 1.2; font-size: clamp(1.2rem, 2.2cqw, 1.85rem); }
  a { text-decoration: none; }
  a:hover, a:focus-visible { text-decoration: underline; }
  p { margin: 1.2rem 0 0; line-height: 1.55; white-space: pre-line; color: #20202b; }

  @container (max-width: 52rem) {
    padding: 1rem;
    > svg { width: 1.75rem; margin-bottom: 0.65rem; }
    p { margin-top: 0.5rem; }
  }
`;

const SearchBarForm = styled.form`
  display: grid;
  grid-template-columns: minmax(160px, 1.4fr) repeat(4, minmax(110px, 1fr)) auto;
  gap: 10px;
  margin-bottom: 2.25rem;
  align-items: stretch;

  input,
  select {
    width: 100%;
    height: 38px;
    padding: 6px 10px;
    border: 1px solid rgba(4, 8, 62, 0.22);
    border-radius: 0;
    background: #fff;
    color: #20202b;
    font-size: 0.85rem;
    outline: none;
  }

  input:focus,
  select:focus {
    border-color: #04083e;
  }

  button {
    height: 38px;
    padding: 0 22px;
    border: 0;
    background: #e33226;
    color: #fff;
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    cursor: pointer;
    white-space: nowrap;
  }

  button:hover {
    background: #c4271c;
  }

  @container (max-width: 58rem) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @container (max-width: 31rem) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const ReadMoreLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  margin-top: 1.35rem;
  color: #e33226;
  font-size: 0.875rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  text-decoration: none;

  &:hover,
  &:focus-visible {
    color: #04083e;
    text-decoration: underline;
  }
`;

const MEDIA_SEARCH_PROGRAMS = [
  'Career Advice',
  'Mature Age Programs',
  'Australian Apprenticeship Support Services',
  'Apprentice and Employment Service (previously GTO)',
  'Women in Trades',
  'Disability Employment Services',
  'Permanent Recruitment / Executive Search',
  'Short Term Placements / Labour Hire',
  'Workforce Australia Programs',
  'Language, Literacy, Numeracy, and Digital skills',
  'Pre-employment Programs',
  'Registered Training Organisation',
  'Secondary Education',
  'Vocational Education and Training',
  'Support for people living with a disability',
  'First Nations Programs',
  'Youth at Risk Programs',
];

const MEDIA_SEARCH_STATES = ['ACT', 'NSW', 'NT', 'QLD', 'SA', 'TAS', 'VIC', 'WA'];

const MEDIA_SEARCH_BRANDS = [
  'AGA',
  'ATT',
  'Australian Trade Training College',
  'Collective',
  'FindStaff',
  'Help',
  'Interact',
  'IntoJobs',
  'iTFE',
  'Mas National',
  'MRAEL',
  'Nara',
  'Skill Hire',
  'Work & Training',
];

const MEDIA_SEARCH_INITIATIVES = [
  'Collective',
  'Inner North Community Foundation',
  'IntoWork Vibrant Futures Awards',
  'SEA Program',
];

const icons = { article: ScrollText, announcement: Megaphone, video: CirclePlay };
type MediaTilesProps = MarketingBlockProps<'mediaTiles'>;
type MediaTileProps = MediaTilesProps['items'][number] & { fieldPrefix?: string };

export function MediaTile({
  icon = 'article',
  title,
  description,
  backgroundColor,
  href,
  fieldPrefix,
}: MediaTileProps) {
  const inlineEdit = useInlineEdit();
  const Icon = icon === 'none' ? undefined : icons[icon];
  const link = href?.trim();
  const safeLink = link && isSafeHref(link) ? link : undefined;
  const isExternal = Boolean(safeLink && /^https?:\/\//i.test(safeLink));
  const titleField = fieldPrefix ? `${fieldPrefix}.title` : undefined;
  const descriptionField = fieldPrefix ? `${fieldPrefix}.description` : undefined;
  const showTitle = titleField
    ? isInlineFieldVisible(inlineEdit, titleField, Boolean(title.trim()))
    : Boolean(title.trim());
  const showDescription = descriptionField
    ? isInlineFieldVisible(inlineEdit, descriptionField, Boolean(description.trim()))
    : Boolean(description.trim());

  const titleContent = titleField ? (
    <InlineText field={titleField} value={title} label="Tile title" />
  ) : (
    title
  );

  return (
    <Card style={{ backgroundColor: backgroundColor?.trim() || undefined }}>
      {Icon && <Icon aria-hidden="true" strokeWidth={1.25} />}
      {showTitle && (
        <h3>
          {safeLink ? (
            <a
              href={safeLink}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
            >
              {titleContent}
            </a>
          ) : (
            titleContent
          )}
        </h3>
      )}
      {showDescription && (
        <p>
          {descriptionField ? (
            <InlineText field={descriptionField} value={description} label="Tile description" multiline />
          ) : (
            description
          )}
        </p>
      )}
      {safeLink && (
        <ReadMoreLink
          href={safeLink}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
        >
          Read More <span aria-hidden="true">→</span>
        </ReadMoreLink>
      )}
    </Card>
  );
}

export function MediaTiles({
  heading,
  showSearchBar = false,
  items,
  enableAnimation = true,
}: MediaTilesProps) {
  const inlineEdit = useInlineEdit();
  const headingId = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const tilesRef = useRef<HTMLUListElement>(null);
  const tiles = items
    .map((tile, originalIndex) => ({ tile, originalIndex }))
    .filter(({ tile, originalIndex }) =>
      Boolean(tile.title.trim() || tile.description.trim()) ||
      isInlineFieldVisible(inlineEdit, `items.${originalIndex}.title`, false) ||
      isInlineFieldVisible(inlineEdit, `items.${originalIndex}.description`, false)
    );

  useGSAP(
    () => {
      const section = sectionRef.current;
      const tilesEl = tilesRef.current;
      if (!section || !tilesEl || !enableAnimation || inlineEdit?.enabled || tiles.length === 0) {
        return;
      }
      if (!registerGsapScrollTrigger()) return;

      const tileEls = gsap.utils.toArray<HTMLElement>('[data-media-tile]', tilesEl);
      if (!tileEls.length) return;
      const headingEl = section.querySelector<HTMLElement>('[data-media-tiles-heading]');
      const total = tileEls.length;

      const getCenterX = (_index: number, el: HTMLElement) =>
        tilesEl.clientWidth / 2 - (el.offsetLeft + el.offsetWidth / 2);
      const getCenterY = (_index: number, el: HTMLElement) =>
        tilesEl.clientHeight / 2 - (el.offsetTop + el.offsetHeight / 2);
      const getStackRotation = (index: number) => {
        const offsetFromMiddle = index - (total - 1) / 2;
        return Math.max(-10, Math.min(10, offsetFromMiddle * 3.2));
      };

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: tilesEl,
            scroller: getScrollTriggerScroller(tilesEl),
            start: 'top 84%',
            once: true,
            invalidateOnRefresh: true,
          },
        });

        if (headingEl) {
          tl.from(
            headingEl,
            {
              y: 28,
              opacity: 0,
              duration: 0.48,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            0
          );
        }

        // Beat 1: appear stacked together at the center of the grid
        tl.fromTo(
          tileEls,
          {
            x: getCenterX,
            y: getCenterY,
            rotation: getStackRotation,
            scale: 0.84,
            opacity: 0,
            zIndex: (index: number) => total - index,
          },
          {
            x: getCenterX,
            y: getCenterY,
            rotation: getStackRotation,
            scale: 0.94,
            opacity: 1,
            duration: 0.4,
            stagger: 0.035,
            ease: 'power2.out',
          },
          0.06
        );

        // Beat 2: fan out smoothly to each tile's final position
        tl.to(
          tileEls,
          {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 1,
            duration: 0.85,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform,opacity,zIndex',
          },
          '+=0.08'
        );
      });
    },
    {
      scope: sectionRef,
      dependencies: [enableAnimation, tiles.length, inlineEdit?.enabled],
      revertOnUpdate: true,
    }
  );

  if (!tiles.length) return null;
  const showHeading = isInlineFieldVisible(inlineEdit, 'heading', Boolean(heading?.trim()));

  return (
    <Section
      ref={sectionRef}
      data-media-tiles
      aria-labelledby={heading?.trim() ? headingId : undefined}
    >
      {showHeading && (
        <h2 id={headingId} data-media-tiles-heading="">
          <InlineText field="heading" value={heading ?? ''} label="Heading" />
        </h2>
      )}
      {showSearchBar && (
        <SearchBarForm
          role="search"
          aria-label="Filter media releases"
          onSubmit={(event) => event.preventDefault()}
        >
          <input type="text" name="s" placeholder="Search keyword" aria-label="Search keyword" />
          <select name="searchprogram" aria-label="Filter by program" defaultValue="">
            <option value="">All Program</option>
            {MEDIA_SEARCH_PROGRAMS.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
          <select name="searchstate" aria-label="Filter by state" defaultValue="">
            <option value="">All State</option>
            {MEDIA_SEARCH_STATES.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
          <select name="searchbrand" aria-label="Filter by brand" defaultValue="">
            <option value="">All Brands</option>
            {MEDIA_SEARCH_BRANDS.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
          <select name="searchinitiatives" aria-label="Filter by initiative" defaultValue="">
            <option value="">All Initiatives</option>
            {MEDIA_SEARCH_INITIATIVES.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
          <button type="submit">Search</button>
        </SearchBarForm>
      )}
      <Tiles ref={tilesRef}>
        {tiles.map(({ tile, originalIndex }) => (
          <li key={originalIndex} data-media-tile="">
            <MediaTile {...tile} fieldPrefix={`items.${originalIndex}`} />
          </li>
        ))}
      </Tiles>
    </Section>
  );
}
