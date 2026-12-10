'use client';

import { useRef } from 'react';
import { isSafeAssetUrl, isSafeHref, type MarketingBlockProps } from '../../../lib/shared/index';
import * as S from './big-hero-banner.styles';
import { gsap, supportsGsapMotion, useGSAP } from './gsap-scroll';
import {
  InlineImage,
  InlineText,
  isInlineFieldVisible,
  useInlineEdit,
} from './inline-editable';

gsap.registerPlugin(useGSAP);

export function BigHeroBanner({
  heading, description, imageUrl, imageAlt, ctaLabel, ctaHref, enableAnimation = true,
}: MarketingBlockProps<'bigHeroBanner'>) {
  const inlineEdit = useInlineEdit();
  const bannerRef = useRef<HTMLElement>(null);
  const image = imageUrl && isSafeAssetUrl(imageUrl) ? imageUrl : undefined;
  const href = ctaHref && isSafeHref(ctaHref) ? ctaHref : undefined;

  const shouldAnimate = Boolean(enableAnimation && !inlineEdit?.enabled);

  useGSAP(() => {
    const banner = bannerRef.current;
    if (!banner) return;

    const main = banner.closest('main');
    const shell = main?.parentElement;
    const resizeObserver = new ResizeObserver(() => updateOffset());
    function updateOffset() {
      if (!main || !shell) return;
      const offset = main.getBoundingClientRect().top - shell.getBoundingClientRect().top;
      banner?.style.setProperty('--big-hero-header-offset', `${offset}px`);
    }
    updateOffset();
    for (let sibling = main?.previousElementSibling; sibling; sibling = sibling.previousElementSibling) {
      resizeObserver.observe(sibling);
    }

    const motion = shouldAnimate && supportsGsapMotion() ? gsap.matchMedia() : null;
    if (motion) {
      motion.add('(prefers-reduced-motion: no-preference)', () => {
        const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
        timeline.fromTo(
          '[data-big-hero-copy]',
          { yPercent: 35, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.65, stagger: 0.08, clearProps: 'transform,opacity' },
          0
        );
        if (image) {
          timeline.fromTo(
            '[data-big-hero-circle]',
            { opacity: 0 },
            { opacity: 1, duration: 0.35, ease: 'power2.out', clearProps: 'opacity' },
            0.05
          );
          timeline.fromTo(
            '[data-big-hero-image]',
            { yPercent: 100, opacity: 1 },
            { yPercent: 0, opacity: 1, duration: 0.85, clearProps: 'transform,opacity' },
            0.1
          );
          timeline.fromTo(
            '[data-big-hero-accent]',
            { scale: 0, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.45, clearProps: 'transform,opacity' },
            0.5
          );
        }
        banner.setAttribute('data-big-hero-ready', 'true');
      }, banner);
    } else {
      banner.setAttribute('data-big-hero-ready', 'true');
    }

    return () => {
      motion?.revert();
      resizeObserver.disconnect();
      banner.style.removeProperty('--big-hero-header-offset');
    };
  }, { scope: bannerRef, dependencies: [image, shouldAnimate], revertOnUpdate: true });

  const showDescription = isInlineFieldVisible(inlineEdit, 'description', Boolean(description));
  const showCta = Boolean(href) && isInlineFieldVisible(inlineEdit, 'ctaLabel', Boolean(ctaLabel));

  return (
    <S.Banner ref={bannerRef} $animate={shouldAnimate} data-big-hero-banner>
      <S.Inner $hasImage={Boolean(image)}>
        <S.Copy>
          <h1 data-big-hero-copy>
            <InlineText field="heading" value={heading || 'Page title'} label="Heading" placeholder="Page title" />
          </h1>
          {showDescription && (
            <p data-big-hero-copy>
              <InlineText field="description" value={description ?? ''} label="Description" multiline />
            </p>
          )}
          {showCta && href && (
            <S.Action href={href} data-big-hero-copy>
              <InlineText field="ctaLabel" value={ctaLabel ?? ''} label="Button label" />
            </S.Action>
          )}
        </S.Copy>
        {image && (
          <S.Artwork>
            <S.Circle data-big-hero-circle>
              <InlineImage
                field="imageUrl"
                altField="imageAlt"
                currentAlt={imageAlt}
                label="Replace image"
                fill
                borderRadius="50%"
              >
                <img src={image} alt={imageAlt ?? ''} fetchPriority="high" data-big-hero-image />
              </InlineImage>
            </S.Circle>
            <S.Accent aria-hidden="true" data-big-hero-accent />
          </S.Artwork>
        )}
      </S.Inner>
    </S.Banner>
  );
}
