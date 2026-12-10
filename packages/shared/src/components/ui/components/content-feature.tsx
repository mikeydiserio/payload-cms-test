'use client';

import { useRef, useState } from 'react';
import { isSafeAssetUrl, isSafeHref, type MarketingBlockProps } from '../../../lib/shared/index';
import styled from 'styled-components';
import { getScrollTriggerScroller, gsap, registerGsapScrollTrigger, useGSAP } from './gsap-scroll';
import {
  InlineImage,
  InlineText,
  isInlineFieldVisible,
  useInlineEdit,
} from './inline-editable';

const Feature = styled.section<{ $hasMedia: boolean; $textSide: 'left' | 'right' }>`
  display: grid;
  align-items: center;
  gap: clamp(1.5rem, 6vw, 7rem);
  padding-block: clamp(2.5rem, 6vw, 7rem);
  color: #04083e;
  grid-template-columns: ${({ $hasMedia, $textSide }) => !$hasMedia ? 'minmax(0, 1fr)'
    : $textSide === 'left' ? 'minmax(0, 1.25fr) minmax(0, 1fr)'
      : 'minmax(0, 1fr) minmax(0, 1.25fr)'};
  grid-template-areas: ${({ $hasMedia, $textSide }) => !$hasMedia ? '"copy"'
    : $textSide === 'left' ? '"copy media"' : '"media copy"'};

  @container (max-width: 55rem) {
    gap: clamp(1rem, 3cqi, 2rem);
    padding-block: clamp(1.5rem, 4cqi, 2.5rem);
  }

  @container (max-width: 35rem) {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas: ${({ $hasMedia }) => $hasMedia ? '"copy" "media"' : '"copy"'};
  }
`;

const Copy = styled.div`
  grid-area: copy;
  min-width: 0;
  overflow-wrap: anywhere;

  h2 {
    margin: 0;
    font-size: clamp(2rem, 3.15vw, 4rem);
    line-height: 1.14;
    text-wrap: balance;
  }

  p {
    max-width: 58ch;
    margin: 1.6rem 0 0;
    color: #20202b;
    font-size: clamp(1.05rem, 1.25vw, 1.55rem);
    line-height: 1.5;
    white-space: pre-line;
  }
`;

const Pill = styled.span`
  display: inline-block;
  margin-bottom: 1.4rem;
  padding: 0.65rem 1.4rem;
  border-radius: 100vmax;
  background: #04083e;
  color: #fff;
  font-weight: 700;
  text-transform: uppercase;
`;

const Action = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  margin-top: 1.6rem;
  font-weight: 700;
  text-transform: uppercase;
  text-decoration: underline;
  text-underline-offset: 0.2em;
`;

const Media = styled.div`
  grid-area: media;
  min-width: 0;

  @container (max-width: 35rem) {
    img { aspect-ratio: 16 / 10; object-fit: cover; }
  }

  img, video {
    display: block;
    width: 100%;
    border-radius: 0.4rem;
  }
`;

type ContentFeatureProps = MarketingBlockProps<'contentFeature'>;

function FeatureMedia({ imageUrl, imageAlt, videoUrl, captionsUrl }: Pick<ContentFeatureProps,
  'imageUrl' | 'imageAlt' | 'videoUrl' | 'captionsUrl'>) {
  const [videoFailed, setVideoFailed] = useState(false);

  if (videoUrl && !videoFailed) {
    return <video src={videoUrl} controls playsInline preload="metadata" poster={imageUrl}
      onError={() => setVideoFailed(true)}>
      {captionsUrl && <track src={captionsUrl} kind="captions" srcLang="en" label="English" />}
    </video>;
  }

  if (imageUrl) {
    return (
      <InlineImage field="imageUrl" altField="imageAlt" currentAlt={imageAlt} label="Replace image" fill>
        <img src={imageUrl} alt={imageAlt ?? ''} loading="lazy" />
      </InlineImage>
    );
  }
  return <p>Video unavailable.</p>;
}

export function ContentFeature({
  badge, heading, description, ctaLabel, ctaHref, imageUrl, imageAlt, videoUrl, captionsUrl,
  textSide = 'right', enableAnimation = true,
}: ContentFeatureProps) {
  const inlineEdit = useInlineEdit();
  const featureRef = useRef<HTMLElement>(null);
  const image = imageUrl && isSafeAssetUrl(imageUrl) ? imageUrl : undefined;
  const video = videoUrl && isSafeAssetUrl(videoUrl) ? videoUrl : undefined;
  const captions = captionsUrl && isSafeAssetUrl(captionsUrl) ? captionsUrl : undefined;

  useGSAP(() => {
    const feature = featureRef.current;
    if (!feature || !enableAnimation || inlineEdit?.enabled) return;
    if (!registerGsapScrollTrigger()) return;

    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('[data-content-feature-item]', {
        y: 52,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: feature,
          scroller: getScrollTriggerScroller(feature),
          start: 'top 82%',
          once: true,
        },
      });
    }, feature);

    return () => motion.revert();
  }, { scope: featureRef, dependencies: [enableAnimation, inlineEdit?.enabled, Boolean(image || video)], revertOnUpdate: true });

  const showBadge = isInlineFieldVisible(inlineEdit, 'badge', Boolean(badge?.trim()));
  const showHeading = isInlineFieldVisible(inlineEdit, 'heading', Boolean(heading?.trim()));
  const showDescription = isInlineFieldVisible(inlineEdit, 'description', Boolean(description?.trim()));
  const showCta = Boolean(ctaHref?.trim() && isSafeHref(ctaHref)) &&
    isInlineFieldVisible(inlineEdit, 'ctaLabel', Boolean(ctaLabel?.trim()));

  return (
    <Feature ref={featureRef} $hasMedia={Boolean(image || video)} $textSide={textSide}>
      <Copy>
        {showBadge && (
          <Pill data-content-feature-item>
            <InlineText field="badge" value={badge ?? ''} label="Pill label" />
          </Pill>
        )}
        {showHeading && (
          <h2 data-content-feature-item>
            <InlineText field="heading" value={heading ?? ''} label="Title" />
          </h2>
        )}
        {showDescription && (
          <p data-content-feature-item>
            <InlineText field="description" value={description ?? ''} label="Description" multiline />
          </p>
        )}
        {showCta && ctaHref && (
          <Action href={ctaHref} data-content-feature-item>
            <InlineText field="ctaLabel" value={ctaLabel ?? ''} label="CTA label" />
            <span aria-hidden="true">→</span>
          </Action>
        )}
      </Copy>
      {(image || video) && <Media data-content-feature-item>
        <FeatureMedia key={video} imageUrl={image} imageAlt={imageAlt} videoUrl={video} captionsUrl={captions} />
      </Media>}
    </Feature>
  );
}
