'use client';

import { useRef } from 'react';
import { isSafeAssetUrl, isSafeHref, type NavigationTilesProps } from '../../../lib/shared/index';
import styled from 'styled-components';
import { getScrollTriggerScroller, gsap, registerGsapScrollTrigger, useGSAP } from './gsap-scroll';
import {
  InlineImageButton,
  InlineText,
  isInlineFieldVisible,
  useInlineEdit,
} from './inline-editable';

const Section = styled.section`
  container: navigation-tiles / inline-size;
`;

const Heading = styled.h2<{ $alignment: 'center' | 'left' }>`
  margin: 0;
  padding: clamp(2rem, 5vw, 5rem) clamp(1.25rem, 3vw, 3rem);
  color: #04083e;
  font-size: clamp(1.8rem, 3vw, 3.2rem);
  text-align: ${({ $alignment }) => $alignment};

  @container navigation-tiles (width <= 65rem) {
    padding: clamp(1.25rem, 3cqi, 2rem) 1rem;
    font-size: clamp(1.6rem, 4cqi, 2.5rem);
  }
`;

const Tiles = styled.ul<{ $columns: number }>`
  display: grid;
  grid-template-columns: repeat(${({ $columns }) => $columns}, minmax(0, 1fr));
  margin: 0;
  padding: 0;
  list-style: none;

  @container navigation-tiles (width > 44rem) {
    @media (hover: hover) and (pointer: fine) {
      > li:hover > a {
        z-index: 1;
        transform: translateY(-16px);
      }

      &:has(> li:hover) > li:not(:hover) > a::after {
        opacity: 1;
      }
    }
  }

  @media (prefers-reduced-motion: reduce) {
    > li:hover > a { transform: none; }
  }

  @container navigation-tiles (width <= 65rem) {
    grid-template-columns: repeat(${({ $columns }) => Math.min(2, $columns)}, minmax(0, 1fr));
  }
  @container navigation-tiles (width <= 44rem) {
    grid-template-columns: none;
    grid-auto-flow: column;
    grid-auto-columns: ${({ $columns }) => ($columns === 1 ? '100%' : '84%')};
    gap: 0.75rem;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    overscroll-behavior-inline: contain;

    > li { scroll-snap-align: start; }
    > li:last-child { scroll-snap-align: end; }
  }
`;

const Tile = styled.a`
  position: relative;
  isolation: isolate;
  display: flex;
  align-items: end;
  min-height: clamp(14rem, 24vw, 34rem);
  height: 100%;
  padding: clamp(1rem, 2.8vw, 3.5rem);
  background: #101936;
  && { color: #fff; }
  font-size: clamp(1.15rem, 1.55vw, 2.15rem);
  font-weight: 700;
  line-height: 1.15;
  overflow-wrap: anywhere;
  text-decoration: none;
  transition: transform 180ms ease;

  img, &::before {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    z-index: -2;
  }

  &::before {
    content: '';
    z-index: -1;
    background: linear-gradient(180deg, rgb(0 0 0 / 25%), rgb(0 0 0 / 83%));
  }

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    backdrop-filter: grayscale(1);
    opacity: 0;
    pointer-events: none;
    transition: opacity 180ms ease;
  }

  @container navigation-tiles (width <= 65rem) {
    min-height: clamp(11rem, 30cqi, 17rem);
    padding: clamp(1rem, 2.5cqi, 1.5rem);
  }

  > span { position: relative; z-index: 1; }

  @media (prefers-reduced-motion: reduce) {
    &, &::after { transition: none; }
  }

  &:hover, &:focus-visible { text-decoration: underline; }
  &:focus-visible { outline: 0.2rem solid #fff; outline-offset: -0.35rem; }
`;

export function NavigationTiles({
  heading,
  headingAlignment = 'center',
  items,
  enableAnimation = true,
}: NavigationTilesProps) {
  const inlineEdit = useInlineEdit();
  const sectionRef = useRef<HTMLElement>(null);
  const links = items
    .map((item, originalIndex) => ({ item, originalIndex }))
    .filter(({ item, originalIndex }) =>
      Boolean(item.href.trim() && isSafeHref(item.href)) &&
      (Boolean(item.title.trim()) || isInlineFieldVisible(inlineEdit, `items.${originalIndex}.title`, false))
    );

  useGSAP(() => {
    const section = sectionRef.current;
    if (!section || !enableAnimation || inlineEdit?.enabled || !links.length) return;
    if (!registerGsapScrollTrigger()) return;

    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('[data-navigation-tile]', {
        y: 64,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: section,
          scroller: getScrollTriggerScroller(section),
          start: 'top 85%',
          once: true,
        },
      });
    }, section);

    return () => motion.revert();
  }, { scope: sectionRef, dependencies: [enableAnimation, inlineEdit?.enabled, links.length], revertOnUpdate: true });

  if (!links.length) return null;
  const showHeading = isInlineFieldVisible(inlineEdit, 'heading', Boolean(heading?.trim()));

  return (
    <Section ref={sectionRef} data-navigation-tiles>
      {showHeading && (
        <Heading $alignment={headingAlignment}>
          <InlineText field="heading" value={heading ?? ''} label="Heading" />
        </Heading>
      )}
      <Tiles $columns={Math.min(5, links.length)}>
        {links.map(({ item: { title, href, imageUrl }, originalIndex }) => (
          <li key={originalIndex} data-navigation-tile>
            <Tile href={href}>
              {imageUrl && isSafeAssetUrl(imageUrl) && <img src={imageUrl} alt="" loading="lazy" />}
              <InlineImageButton
                field={`items.${originalIndex}.imageUrl`}
                label={imageUrl ? 'Replace image' : 'Add image'}
              />
              <span>
                <InlineText
                  field={`items.${originalIndex}.title`}
                  value={title}
                  label="Tile title"
                />
              </span>
            </Tile>
          </li>
        ))}
      </Tiles>
    </Section>
  );
}
