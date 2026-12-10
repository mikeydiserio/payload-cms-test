'use client';

import { useId, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { isSafeAssetUrl, type MarketingBlockProps } from '../../../lib/shared/index';
import * as S from './impact-banner.styles';
import {
  InlineImage,
  InlineImageButton,
  InlineText,
  isInlineFieldVisible,
  useInlineEdit,
} from './inline-editable';

const SAFE_CSS_COLOR_RE = /^(?:#[0-9a-f]{3,8}|(?:rgb|rgba|hsl|hsla)\([0-9.,% /]+\)|[a-z]{3,24})$/i;

interface ImpactBannerProps extends MarketingBlockProps<'impactBanner'> {
  showEmpty?: boolean;
}

export function ImpactBanner({
  heading,
  description,
  backgroundImageUrl,
  overlayColor,
  slides,
  showEmpty = false,
}: ImpactBannerProps) {
  const inlineEdit = useInlineEdit();
  const headingId = useId();
  const trackId = useId();
  const trackRef = useRef<HTMLUListElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const safeBg = backgroundImageUrl?.trim() && isSafeAssetUrl(backgroundImageUrl.trim())
    ? backgroundImageUrl.trim()
    : undefined;
  const rawOverlay = overlayColor?.trim();
  const safeOverlay = rawOverlay && SAFE_CSS_COLOR_RE.test(rawOverlay)
    ? rawOverlay
    : 'rgba(0, 5, 52, 0.72)';

  const validSlides = slides
    .map((slide, originalIndex) => {
      const url = slide.imageUrl?.trim();
      if (!url || !isSafeAssetUrl(url)) return null;
      return {
        originalIndex,
        imageUrl: url,
        imageAlt: slide.imageAlt ?? '',
        caption: slide.caption ?? '',
        hasCaption: Boolean(slide.caption?.trim()),
      };
    })
    .filter(
      (
        slide
      ): slide is {
        originalIndex: number;
        imageUrl: string;
        imageAlt: string;
        caption: string;
        hasCaption: boolean;
      } => slide !== null
    );

  const cleanHeading = heading?.trim();
  const cleanDescription = description?.trim();
  const showHeading = isInlineFieldVisible(inlineEdit, 'heading', Boolean(cleanHeading));
  const showDescription = isInlineFieldVisible(inlineEdit, 'description', Boolean(cleanDescription));

  if (!showHeading && !showDescription && !validSlides.length && !showEmpty) {
    return null;
  }

  const currentIndex = validSlides.length ? Math.min(activeIndex, validSlides.length - 1) : 0;

  function scrollToSlide(nextIndex: number) {
    const element = trackRef.current;
    if (!element || !validSlides.length) return;
    const wrapped = (nextIndex + validSlides.length) % validSlides.length;
    setActiveIndex(wrapped);
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
    element.scrollTo({ left: wrapped * element.clientWidth, behavior });
  }

  function handleTrackScroll() {
    const element = trackRef.current;
    if (!element || element.clientWidth <= 0) return;
    const next = Math.round(element.scrollLeft / element.clientWidth);
    if (next !== currentIndex && next >= 0 && next < validSlides.length) {
      setActiveIndex(next);
    }
  }

  const hasMultipleSlides = validSlides.length > 1;

  return (
    <S.Section data-impact-banner aria-labelledby={cleanHeading ? headingId : undefined}>
      {safeBg && <S.BackgroundImage src={safeBg} alt="" loading="lazy" />}
      <S.Overlay aria-hidden="true" style={{ backgroundColor: safeOverlay }} />
      <InlineImageButton
        field="backgroundImageUrl"
        label={safeBg ? 'Replace background' : 'Add background'}
      />
      <S.Inner>
        <S.Copy>
          {showHeading && (
            <S.Heading id={headingId}>
              <InlineText field="heading" value={heading ?? ''} label="Heading" />
            </S.Heading>
          )}
          {showDescription && (
            <S.Description>
              <InlineText field="description" value={description ?? ''} label="Description" multiline />
            </S.Description>
          )}
        </S.Copy>

        <S.CarouselRegion aria-roledescription={hasMultipleSlides ? 'carousel' : undefined}>
          {validSlides.length > 0 ? (
            <>
              <S.CarouselStage>
                {hasMultipleSlides ? (
                  <S.NavButton
                    type="button"
                    aria-controls={trackId}
                    aria-label="Previous slide"
                    onClick={() => scrollToSlide(currentIndex - 1)}
                  >
                    <ChevronLeft size={22} aria-hidden="true" />
                  </S.NavButton>
                ) : <span aria-hidden="true" />}

                <S.Track
                  id={trackId}
                  ref={trackRef}
                  onScroll={handleTrackScroll}
                  tabIndex={hasMultipleSlides ? 0 : undefined}
                  aria-label={cleanHeading ? `${cleanHeading} slides` : 'Partner slides'}
                  onKeyDown={(event) => {
                    if (!hasMultipleSlides) return;
                    if (event.key === 'ArrowLeft') {
                      event.preventDefault();
                      scrollToSlide(currentIndex - 1);
                    } else if (event.key === 'ArrowRight') {
                      event.preventDefault();
                      scrollToSlide(currentIndex + 1);
                    }
                  }}
                >
                  {validSlides.map((slide, index) => {
                    const captionField = `slides.${slide.originalIndex}.caption`;
                    const showCaption = isInlineFieldVisible(inlineEdit, captionField, slide.hasCaption);
                    return (
                      <S.Slide key={slide.originalIndex} aria-label={`Slide ${index + 1} of ${validSlides.length}`}>
                        <InlineImage
                          field={`slides.${slide.originalIndex}.imageUrl`}
                          altField={`slides.${slide.originalIndex}.imageAlt`}
                          currentAlt={slide.imageAlt}
                          label="Replace slide"
                          fill
                        >
                          <S.SlideImage src={slide.imageUrl} alt={slide.imageAlt} loading="lazy" />
                        </InlineImage>
                        {showCaption && (
                          <S.SlideCaption>
                            <InlineText field={captionField} value={slide.caption} label="Slide caption" />
                          </S.SlideCaption>
                        )}
                      </S.Slide>
                    );
                  })}
                </S.Track>

                {hasMultipleSlides ? (
                  <S.NavButton
                    type="button"
                    aria-controls={trackId}
                    aria-label="Next slide"
                    onClick={() => scrollToSlide(currentIndex + 1)}
                  >
                    <ChevronRight size={22} aria-hidden="true" />
                  </S.NavButton>
                ) : <span aria-hidden="true" />}
              </S.CarouselStage>

              {hasMultipleSlides && (
                <S.MobileControls>
                  <S.MobileNavButton
                    type="button"
                    aria-controls={trackId}
                    aria-label="Previous slide"
                    onClick={() => scrollToSlide(currentIndex - 1)}
                  >
                    <ChevronLeft size={20} aria-hidden="true" />
                  </S.MobileNavButton>
                  <S.Dots role="tablist" aria-label="Choose slide">
                    {validSlides.map((_, index) => (
                      <S.Dot
                        key={index}
                        type="button"
                        $active={index === currentIndex}
                        aria-label={`Show slide ${index + 1} of ${validSlides.length}`}
                        aria-current={index === currentIndex ? 'true' : undefined}
                        onClick={() => scrollToSlide(index)}
                      />
                    ))}
                  </S.Dots>
                  <S.MobileNavButton
                    type="button"
                    aria-controls={trackId}
                    aria-label="Next slide"
                    onClick={() => scrollToSlide(currentIndex + 1)}
                  >
                    <ChevronRight size={20} aria-hidden="true" />
                  </S.MobileNavButton>
                </S.MobileControls>
              )}
            </>
          ) : showEmpty ? (
            <S.EmptyHint>Add slide images in the inspector to preview the partner carousel.</S.EmptyHint>
          ) : null}
        </S.CarouselRegion>
      </S.Inner>
    </S.Section>
  );
}
