'use client';

import { useRef } from 'react';
import { isSafeAssetUrl, isSafeHref, MAX_BASIC_TILES, type MarketingBlockProps } from '../../../lib/shared/index';
import styled from 'styled-components';
import { getScrollTriggerScroller, gsap, registerGsapScrollTrigger, useGSAP } from './gsap-scroll';
import {
  InlineImage,
  InlineText,
  isInlineFieldVisible,
  useInlineEdit,
} from './inline-editable';

const Section = styled.section`
  container-type: inline-size;
  padding-block: clamp(2rem, 5vw, 5rem);

  @container (max-width: 58rem) { padding-block: 1.25rem 2rem; }
`;

const Tiles = styled.ul`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(1.25rem, 3vw, 2.75rem);
  margin: 0;
  padding: 0;
  list-style: none;

  @container (max-width: 61rem) {
    grid-template-columns: none;
    grid-auto-flow: column;
    grid-auto-columns: 46%;
    gap: 1rem;
    overflow-x: auto;
    overscroll-behavior-inline: contain;
    scroll-snap-type: x mandatory;
    padding-block: 0.25rem 0.75rem;

    > li { min-width: 0; scroll-snap-align: start; }
    > li:last-child { scroll-snap-align: end; }
    &:has(> li:only-child) { grid-auto-columns: 100%; }
  }

  @container (max-width: 36rem) {
    grid-auto-columns: 85%;
    gap: 0.75rem;
  }
`;

const ImageFrame = styled.div`
  position: relative;
  overflow: hidden;
  border-radius: 0.45rem;

  img {
    display: block;
    width: 100%;
    aspect-ratio: 16 / 10;
    object-fit: cover;
    transition: transform 180ms ease;
  }
`;

const ImageCue = styled.span`
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  opacity: 0;
  pointer-events: none;
  transition: opacity 180ms ease;
  background: linear-gradient(133deg, rgba(149, 157, 161, 0.72) 0%, rgba(11, 20, 61, 0.85) 100%);
  color: #fff;
  font-size: 2.25rem;
  font-weight: 700;
  text-shadow: 0 0.1rem 0.55rem rgb(0 0 0 / 45%);
`;

const Tile = styled.article`
  min-width: 0;
  overflow-wrap: anywhere;

  h3 {
    margin: 0;
    color: #04083e;
    font-size: clamp(1.2rem, 2vw, 1.7rem);
    line-height: 1.25;
  }

  ${ImageFrame} + h3 { margin-top: 0.9rem; }
  p { margin: 0.5rem 0 0; line-height: 1.5; white-space: pre-line; }
`;

const TileLink = styled.a`
  display: block;
  color: inherit;
  text-decoration: none;
  border-radius: 0.45rem;

  @media (hover: hover) and (pointer: fine) {
    &:hover img { transform: scale(1.05); }
    &:hover ${ImageCue} { opacity: 1; }
  }

  &:focus-visible ${ImageCue} { opacity: 1; }
  &:focus-visible h3 { text-decoration: underline; }
  &:focus-visible { outline-offset: -0.15rem; }

  @media (prefers-reduced-motion: reduce) {
    &:hover img { transform: none; }
    img, ${ImageCue} { transition: none; }
  }
`;

const Actions = styled.div`
  display: flex;
  justify-content: center;
  margin-top: clamp(1.75rem, 4vw, 3rem);
`;

const Cta = styled.a`
  display: inline-flex;
  align-items: center;
  min-height: 3rem;
  padding: 0.7rem 1.5rem;
  border-radius: 100vmax;
  background: #04083e;
  && { color: #fff; }
  font-weight: 700;
  text-align: center;
  text-decoration: none;

  &:hover, &:focus-visible { text-decoration: underline; }
`;

type BasicTilesProps = MarketingBlockProps<'basicTiles'>;
type BasicTileProps = BasicTilesProps['items'][number] & { fieldPrefix?: string };

export function BasicTile({
  imageUrl,
  imageAlt,
  heading,
  description,
  href,
  fieldPrefix,
}: BasicTileProps) {
  const inlineEdit = useInlineEdit();
  const destination = href?.trim();
  const linked = destination && isSafeHref(destination);
  const headingField = fieldPrefix ? `${fieldPrefix}.heading` : undefined;
  const descriptionField = fieldPrefix ? `${fieldPrefix}.description` : undefined;
  const imageField = fieldPrefix ? `${fieldPrefix}.imageUrl` : undefined;
  const imageAltField = fieldPrefix ? `${fieldPrefix}.imageAlt` : undefined;
  const showHeading = headingField
    ? isInlineFieldVisible(inlineEdit, headingField, Boolean(heading.trim()))
    : Boolean(heading.trim());
  const showDescription = descriptionField
    ? isInlineFieldVisible(inlineEdit, descriptionField, Boolean(description.trim()))
    : Boolean(description.trim());

  const content = (
    <>
      {imageUrl && isSafeAssetUrl(imageUrl) && (
        <ImageFrame>
          {imageField ? (
            <InlineImage
              field={imageField}
              altField={imageAltField}
              currentAlt={imageAlt}
              label="Replace image"
              fill
            >
              <img src={imageUrl} alt={imageAlt ?? ''} loading="lazy" />
            </InlineImage>
          ) : (
            <img src={imageUrl} alt={imageAlt ?? ''} loading="lazy" />
          )}
          {linked && <ImageCue aria-hidden="true">→</ImageCue>}
        </ImageFrame>
      )}
      {showHeading && (
        <h3>
          {headingField ? (
            <InlineText field={headingField} value={heading} label="Tile heading" />
          ) : (
            heading
          )}
        </h3>
      )}
      {showDescription && (
        <p>
          {descriptionField ? (
            <InlineText
              field={descriptionField}
              value={description}
              label="Tile description"
              multiline
            />
          ) : (
            description
          )}
        </p>
      )}
    </>
  );
  const isExternal = Boolean(linked && /^https?:\/\//i.test(destination));
  return (
    <Tile>
      {linked ? (
        <TileLink
          href={destination}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
        >
          {content}
        </TileLink>
      ) : (
        content
      )}
    </Tile>
  );
}

export function BasicTiles({
  items,
  ctaLabel,
  ctaHref,
  enableAnimation = true,
}: BasicTilesProps) {
  const inlineEdit = useInlineEdit();
  const sectionRef = useRef<HTMLElement>(null);
  const tiles = items
    .map((tile, originalIndex) => ({ tile, originalIndex }))
    .filter(({ tile, originalIndex }) =>
      Boolean(
        tile.heading.trim() ||
          tile.description.trim() ||
          (tile.imageUrl && isSafeAssetUrl(tile.imageUrl))
      ) ||
      isInlineFieldVisible(inlineEdit, `items.${originalIndex}.heading`, false) ||
      isInlineFieldVisible(inlineEdit, `items.${originalIndex}.description`, false)
    )
    .slice(0, MAX_BASIC_TILES);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section || !enableAnimation || inlineEdit?.enabled || tiles.length === 0) return;
      if (!registerGsapScrollTrigger()) return;

      const tileEls = gsap.utils.toArray<HTMLElement>('[data-basic-tile-item]', section);
      if (!tileEls.length) return;
      const ctaEl = section.querySelector<HTMLElement>('[data-basic-tiles-cta]');

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            scroller: getScrollTriggerScroller(section),
            start: 'top 84%',
            once: true,
          },
        });

        tl.from(tileEls, {
          y: 60,
          opacity: 0,
          duration: 0.72,
          stagger: 0.11,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        if (ctaEl) {
          tl.from(
            ctaEl,
            {
              y: 28,
              opacity: 0,
              duration: 0.52,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            '-=0.35'
          );
        }
      });
    },
    {
      scope: sectionRef,
      dependencies: [enableAnimation, tiles.length, inlineEdit?.enabled],
      revertOnUpdate: true,
    }
  );

  if (!tiles.length) return null;

  const showCta =
    Boolean(ctaHref?.trim() && isSafeHref(ctaHref)) &&
    isInlineFieldVisible(inlineEdit, 'ctaLabel', Boolean(ctaLabel?.trim()));

  return (
    <Section ref={sectionRef}>
      <Tiles>
        {tiles.map(({ tile, originalIndex }) => (
          <li key={originalIndex} data-basic-tile-item="">
            <BasicTile {...tile} fieldPrefix={`items.${originalIndex}`} />
          </li>
        ))}
      </Tiles>
      {showCta && ctaHref && (
        <Actions data-basic-tiles-cta="">
          <Cta href={ctaHref}>
            <InlineText field="ctaLabel" value={ctaLabel ?? ''} label="CTA label" />
          </Cta>
        </Actions>
      )}
    </Section>
  );
}
