'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, MessageSquareText, UserRound } from 'lucide-react';
import { isSafeAssetUrl, type MarketingBlockProps } from '../../../lib/shared/index';
import { getScrollTriggerScroller, gsap, registerGsapScrollTrigger, useGSAP } from './gsap-scroll';
import * as S from './real-stories-slider.styles';
import {
  InlineImage,
  InlineText,
  isInlineFieldVisible,
  useInlineEdit,
} from './inline-editable';

const AUTO_SCROLL_INTERVAL_MS = 6000;

interface RealStoriesSliderProps extends MarketingBlockProps<'realStoriesSlider'> {
  showEmpty?: boolean;
}

export function RealStoriesSlider({
  heading,
  stories,
  enableAnimation = true,
  autoScroll = false,
  showEmpty,
}: RealStoriesSliderProps) {
  const inlineEdit = useInlineEdit();
  const sectionRef = useRef<HTMLElement>(null);
  const directionRef = useRef<-1 | 1>(1);
  const hasMountedSlideRef = useRef(false);
  const [position, setPosition] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const headingId = useId();
  const indexedStories = stories.map((story, originalIndex) => ({ story, originalIndex }));
  const visibleStories = showEmpty
    ? indexedStories
    : indexedStories.filter(({ story, originalIndex }) =>
        Boolean(story.quote.trim()) ||
        isInlineFieldVisible(inlineEdit, `stories.${originalIndex}.quote`, false)
      );
  const visibleCount = visibleStories.length;
  const last = visibleCount - 1;
  const index = Math.min(position, Math.max(0, last));
  const current = visibleStories[index];
  const isEditingInline = Boolean(inlineEdit?.activeField);
  const isAutoScrollPaused = isHovered || isFocused || isEditingInline;

  useEffect(() => {
    if (!autoScroll || visibleCount <= 1 || isAutoScrollPaused) return;
    if (typeof window === 'undefined') return;

    const reducedMotionQuery = typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : null;
    if (reducedMotionQuery?.matches) return;

    let timerId: number | undefined;
    const schedule = () => {
      timerId = window.setInterval(() => {
        directionRef.current = 1;
        setPosition((prev) => (prev + 1) % visibleCount);
      }, AUTO_SCROLL_INTERVAL_MS);
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        if (timerId !== undefined) {
          window.clearInterval(timerId);
          timerId = undefined;
        }
      } else if (timerId === undefined) {
        schedule();
      }
    };

    schedule();
    reducedMotionQuery?.addEventListener?.('change', handleMotionChange);

    return () => {
      if (timerId !== undefined) window.clearInterval(timerId);
      reducedMotionQuery?.removeEventListener?.('change', handleMotionChange);
    };
  }, [autoScroll, visibleCount, isAutoScrollPaused, index]);

  // Scroll-triggered entrance reveal
  useGSAP(() => {
    const section = sectionRef.current;
    if (!section || !enableAnimation || inlineEdit?.enabled || !current) return;
    if (!registerGsapScrollTrigger()) return;

    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          scroller: getScrollTriggerScroller(section),
          start: 'top 82%',
          once: true,
        },
      });

      timeline.from('[data-real-story-heading]', {
        y: -20,
        opacity: 0,
        duration: 0.55,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      }, 0);

      timeline.from('[data-real-story-portrait]', {
        scale: 0.72,
        rotation: -8,
        opacity: 0,
        duration: 0.85,
        ease: 'back.out(1.4)',
        clearProps: 'transform,opacity',
      }, 0.08);

      timeline.from('[data-real-story-badge]', {
        scale: 0,
        rotation: -35,
        opacity: 0,
        duration: 0.55,
        ease: 'back.out(2.2)',
        clearProps: 'transform,opacity',
      }, 0.35);

      timeline.from('[data-real-story-copy]', {
        x: 44,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      }, 0.16);

      if (section.querySelector('[data-real-story-controls]')) {
        timeline.from('[data-real-story-controls]', {
          scale: 0.82,
          opacity: 0,
          duration: 0.45,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }, 0.38);
      }
    }, section);

    return () => motion.revert();
  }, { scope: sectionRef, dependencies: [enableAnimation, inlineEdit?.enabled, Boolean(current)], revertOnUpdate: true });

  // Directional transition when stepping between stories
  useGSAP(() => {
    if (!hasMountedSlideRef.current) {
      hasMountedSlideRef.current = true;
      return;
    }
    const section = sectionRef.current;
    if (!section || !enableAnimation || inlineEdit?.enabled || !current) return;
    if (!registerGsapScrollTrigger()) return;

    const dir = directionRef.current;
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const timeline = gsap.timeline();
      timeline.from('[data-real-story-portrait]', {
        x: dir * 28,
        scale: 0.92,
        opacity: 0,
        duration: 0.5,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      }, 0);
      timeline.from('[data-real-story-badge]', {
        scale: 0.65,
        rotation: dir * -20,
        duration: 0.45,
        ease: 'back.out(2)',
        clearProps: 'transform',
      }, 0.08);
      timeline.from('[data-real-story-copy]', {
        x: dir * 36,
        opacity: 0,
        duration: 0.45,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      }, 0.04);
    }, section);

    return () => motion.revert();
  }, { scope: sectionRef, dependencies: [index, enableAnimation, inlineEdit?.enabled], revertOnUpdate: true });

  if (!current) return showEmpty ? <p>Add a story to preview the slider.</p> : null;

  const { story, originalIndex } = current;
  const label = heading?.trim() || 'Real Stories';
  const portrait = story.imageUrl?.trim();
  const quoteField = `stories.${originalIndex}.quote`;
  const nameField = `stories.${originalIndex}.name`;
  const roleField = `stories.${originalIndex}.role`;
  const imageField = `stories.${originalIndex}.imageUrl`;
  const imageAltField = `stories.${originalIndex}.imageAlt`;
  const showName = isInlineFieldVisible(inlineEdit, nameField, Boolean(story.name));
  const showRole = isInlineFieldVisible(inlineEdit, roleField, Boolean(story.role));
  const hasQuote = Boolean(story.quote.trim());

  return (
    <S.Section
      ref={sectionRef}
      data-real-stories-slider
      aria-labelledby={headingId}
      aria-roledescription="carousel"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsFocused(false);
        }
      }}
    >
      <S.Inner>
        <S.Heading id={headingId} data-real-story-heading>
          <InlineText field="heading" value={label} label="Section label" placeholder="Real Stories" />
        </S.Heading>
        <S.Slide>
          <S.Portrait data-real-story-portrait>
            <InlineImage
              field={imageField}
              altField={imageAltField}
              currentAlt={story.imageAlt}
              label={portrait ? 'Replace portrait' : 'Add portrait'}
              fill
              borderRadius="50%"
            >
              {portrait && isSafeAssetUrl(portrait)
                ? <img src={portrait} alt={story.imageAlt ?? ''} />
                : <UserRound size="35%" strokeWidth={1.25} aria-hidden="true" />}
            </InlineImage>
            <S.Badge aria-hidden="true" data-real-story-badge><MessageSquareText strokeWidth={1.5} /></S.Badge>
          </S.Portrait>
          <S.Story
            aria-live={autoScroll && !isAutoScrollPaused ? 'off' : 'polite'}
            aria-atomic="true"
            aria-label={`Story ${index + 1} of ${visibleCount}`}
          >
            <blockquote data-real-story-copy>
              {inlineEdit?.enabled ? (
                <>
                  {hasQuote ? '“' : null}
                  <InlineText
                    field={quoteField}
                    value={story.quote}
                    label="Quote"
                    placeholder="Add a quote..."
                    multiline
                  />
                  {hasQuote ? '”' : null}
                </>
              ) : hasQuote ? (
                `“${story.quote.trim()}”`
              ) : (
                'Add a quote in the story fields.'
              )}
            </blockquote>
            {(showName || showRole) && (
              <figcaption data-real-story-copy>
                {showName && (
                  <span>
                    <InlineText field={nameField} value={story.name} label="Name" />
                  </span>
                )}
                {showRole && (
                  <span>
                    <InlineText field={roleField} value={story.role ?? ''} label="Role" />
                  </span>
                )}
              </figcaption>
            )}
          </S.Story>
          {last > 0 && <S.Controls data-real-story-controls>
            <S.Arrow
              type="button"
              aria-label="Previous story"
              disabled={index === 0}
              onClick={() => {
                directionRef.current = -1;
                setPosition(index - 1);
              }}
            >
              <ArrowLeft aria-hidden="true" />
            </S.Arrow>
            <S.Arrow
              type="button"
              aria-label="Next story"
              disabled={index === last}
              onClick={() => {
                directionRef.current = 1;
                setPosition(index + 1);
              }}
            >
              <ArrowRight aria-hidden="true" />
            </S.Arrow>
          </S.Controls>}
        </S.Slide>
      </S.Inner>
    </S.Section>
  );
}
