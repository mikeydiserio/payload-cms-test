'use client';

import { Children, useEffect, useId, useRef, useState, type ReactNode } from 'react';
import type { MarketingBlockProps } from '../../../lib/shared/index';
import styled from 'styled-components';
import { getScrollTriggerScroller, gsap, registerGsapScrollTrigger, useGSAP } from './gsap-scroll';
import { InlineText, isInlineFieldVisible, useInlineEdit } from './inline-editable';

const Section = styled.section`
  padding-block: clamp(2rem, 5vw, 5rem);
  min-width: 0;
  container-type: inline-size;

  @container (max-width: 55rem) { padding-block: 1.5rem; }

  h2 {
    margin: 0 0 clamp(1.5rem, 4vw, 4rem);
    text-align: center;
    color: #04083e;
    font-size: clamp(1.8rem, 3.25vw, 3.7rem);

    @container (max-width: 55rem) { margin-bottom: 0.75rem; }
  }
`;

const Track = styled.ul`
  --gap: clamp(0.8rem, 3cqw, 3rem);
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: calc((100% - 3 * var(--gap)) / 4);
  gap: var(--gap);
  align-items: start;
  overflow-x: auto;
  overscroll-behavior-inline: contain;
  scroll-snap-type: x mandatory;
  scroll-padding-inline: 0.8rem;
  scrollbar-width: thin;
  padding: 0.8rem 0.8rem 1rem;
  margin: 0;
  list-style: none;

  @container (max-width: 55rem) {
    --gap: 1rem;
    grid-auto-columns: calc((100% - var(--gap)) / 2);
  }

  @container (max-width: 32rem) {
    grid-auto-columns: 86%;

    &:has(> li:only-child) { grid-auto-columns: 100%; }
  }
`;

const Slide = styled.li`
  min-width: 0;
  scroll-snap-align: start;

  &:nth-child(even) { margin-top: clamp(0.8rem, 3cqw, 3.5rem); }
  @container (max-width: 55rem) { &:nth-child(even) { margin-top: 0; } }
`;

const Controls = styled.div`
  display: flex;
  justify-content: center;
  gap: 0.6rem;
  margin-top: 1rem;

  button {
    min-width: 2.75rem;
    min-height: 2.75rem;
    padding: 0.3rem 0.65rem;
    border: 0;
    background: none;
    color: #04083e;
    font: inherit;
    font-weight: 700;
    cursor: pointer;
  }

  button:disabled { opacity: 0.45; cursor: default; }
`;

type SliderProps = MarketingBlockProps<'slider'> & {
  children: ReactNode;
  previousButtonContent?: ReactNode;
  nextButtonContent?: ReactNode;
};

export function Slider({
  heading,
  loop = false,
  previousLabel,
  nextLabel,
  enableAnimation = true,
  previousButtonContent,
  nextButtonContent,
  children,
}: SliderProps) {
  const inlineEdit = useInlineEdit();
  const id = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const slides = Children.toArray(children);
  const [position, setPosition] = useState({ start: true, end: true });

  function updatePosition() {
    const element = track.current;
    if (!element) return;
    const start = element.scrollLeft <= 1;
    const end = element.scrollWidth - element.clientWidth - element.scrollLeft <= 1;
    setPosition((current) => current.start === start && current.end === end ? current : { start, end });
  }

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    updatePosition();
    const resize = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(updatePosition);
    resize?.observe(element);
    return () => {
      resize?.disconnect();
    };
  }, [slides.length]);

  useGSAP(() => {
    const section = sectionRef.current;
    if (!section || !enableAnimation || inlineEdit?.enabled || !slides.length) return;
    if (!registerGsapScrollTrigger()) return;

    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const offscreenLeft = () => -(section.getBoundingClientRect().right + 64);

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          scroller: getScrollTriggerScroller(section),
          start: 'top 84%',
          once: true,
          invalidateOnRefresh: true,
        },
      });

      if (section.querySelector('[data-slider-heading]')) {
        timeline.from('[data-slider-heading]', {
          x: offscreenLeft,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }, 0);
      }

      timeline.from('[data-slider-track]', {
        x: offscreenLeft,
        opacity: 0,
        duration: 0.95,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      }, 0.06);

      const visibleSlides = Array.from(section.querySelectorAll<HTMLElement>('[data-slider-slide]')).slice(0, 4);
      if (visibleSlides.length) {
        timeline.from(visibleSlides, {
          x: -72,
          duration: 0.85,
          stagger: { each: 0.06, from: 'end' },
          ease: 'power3.out',
          clearProps: 'transform',
        }, 0.12);
      }

      if (section.querySelector('[data-slider-controls]')) {
        timeline.from('[data-slider-controls]', {
          x: offscreenLeft,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }, 0.22);
      }
    }, section);

    return () => motion.revert();
  }, { scope: sectionRef, dependencies: [enableAnimation, inlineEdit?.enabled, slides.length], revertOnUpdate: true });

  function move(direction: -1 | 1) {
    const element = track.current;
    if (!element) return;
    const [first, second] = element.children;
    const step = first instanceof HTMLElement && second instanceof HTMLElement
      ? second.offsetLeft - first.offsetLeft
      : element.clientWidth;
    const max = element.scrollWidth - element.clientWidth;
    const left = loop && direction < 0 && position.start ? max
      : loop && direction > 0 && position.end ? 0
      : element.scrollLeft + direction * step;
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
    element.scrollTo({ left, behavior });
  }

  if (!slides.length) return null;
  const showControls = !position.start || !position.end;
  const showHeading = isInlineFieldVisible(inlineEdit, 'heading', Boolean(heading?.trim()));

  return <Section ref={sectionRef} aria-labelledby={heading?.trim() ? `${id}-heading` : undefined}>
    {showHeading && (
      <h2 id={`${id}-heading`} data-slider-heading>
        <InlineText field="heading" value={heading ?? ''} label="Heading" />
      </h2>
    )}
    <Track ref={track} id={id} data-slider-track onScroll={updatePosition} tabIndex={showControls ? 0 : undefined}
      aria-label={heading?.trim() ? `${heading} slides` : 'Slides'}>
      {slides.map((slide, index) => <Slide key={typeof slide === 'object' && 'key' in slide ? slide.key : index}
        data-slider-slide>{slide}</Slide>)}
    </Track>
    {showControls && <Controls data-slider-controls>
      <button type="button" aria-controls={id} aria-label={previousLabel?.trim() || 'Previous slide'}
        disabled={!loop && position.start} onClick={() => move(-1)}>
        {previousButtonContent ?? (previousLabel?.trim() || '←')}
      </button>
      <button type="button" aria-controls={id} aria-label={nextLabel?.trim() || 'Next slide'}
        disabled={!loop && position.end} onClick={() => move(1)}>
        {nextButtonContent ?? (nextLabel?.trim() || '→')}
      </button>
    </Controls>}
  </Section>;
}
