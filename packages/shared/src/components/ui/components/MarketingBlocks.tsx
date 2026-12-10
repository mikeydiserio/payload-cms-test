'use client';

import { useEffect, useRef, useState } from 'react';
import type { MarketingBlockProps } from '../../../lib/shared/index';
import styled from 'styled-components';
import {
  InlineImage,
  InlineImageButton,
  InlineText,
  isInlineFieldVisible,
  useInlineEdit,
} from './inline-editable';

const Trail = styled.nav`
  padding: 20px 0;
  font-size: 0.9375rem;

  ol {
    display: flex;
    flex-wrap: wrap;
    gap: 0.55rem;
    list-style: none;
    margin: 0;
    padding: 0;
  }

  li + li::before {
    content: '/';
    margin-right: 0.55rem;
    color: #667085;
  }

  a { text-decoration: underline; }
`;

export function Breadcrumbs({
  items,
}: {
  items: { label: string; href?: string; inlineField?: string }[];
}) {
  return (
    <Trail aria-label="Breadcrumb">
      <ol>
        {items.map(({ label, href, inlineField }, index) => {
          const content = inlineField ? (
            <InlineText field={inlineField} value={label} label="Breadcrumb label" />
          ) : (
            label
          );
          return (
            <li key={index}>
              {index === items.length - 1
                ? <span aria-current="page">{content}</span>
                : href ? <a href={href}>{content}</a> : <span>{content}</span>}
            </li>
          );
        })}
      </ol>
    </Trail>
  );
}

const Banner = styled.section<{ $centered?: boolean }>`
  position: relative;
  isolation: isolate;
  display: grid;
  align-content: ${({ $centered }) => ($centered ? 'center' : 'end')};
  width: 100%;
  min-height: ${({ $centered }) => ($centered ? 'clamp(280px, 40vw, 490px)' : 'clamp(260px, 36vw, 460px)')};
  padding-block: clamp(32px, 6vw, 72px);
  padding-inline: 0;
  overflow: hidden;
  border-block: 1px solid rgb(255 255 255 / 14%);
  background: #00053e;
  color: #fff;

  @container (max-width: 48rem) {
    min-height: clamp(12.5rem, 36cqw, 16rem);
    padding-block: clamp(1.25rem, 5cqw, 2rem);
  }

  > img, > video, > span[data-banner-overlay] {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    z-index: -2;
  }

  > span[data-banner-overlay] { z-index: -1; }

  h1 {
    max-width: 24ch;
    margin: 0;
    font-size: clamp(2.1rem, 4.8vw, 4.25rem);
    font-weight: 700;
    line-height: 1.1;
    text-shadow: 0 2px 18px rgba(0, 5, 62, 0.32);
  }

  p { max-width: 52ch; margin: 0 0 0.9rem; font-size: 1.125rem; }
  h1 + p { margin: 1rem 0 0; }
`;

const BannerInner = styled.div<{ $alignment: NonNullable<MarketingBlockProps<'heroBanner'>['contentAlignment']> }>`
  width: 100%;
  max-width: var(--hero-content-max-width, 1100px);
  margin-inline: auto;
  padding-inline: var(--hero-content-padding-x, 24px);
  box-sizing: border-box;
  display: grid;
  justify-items: ${({ $alignment }) => ({ left: 'start', center: 'center', right: 'end' })[$alignment]};
  text-align: ${({ $alignment }) => $alignment};
`;

const BannerCta = styled.a`
  margin-top: 1.25rem;
  padding: 0.7rem 1rem;
  background: #fff;
  color: #101936;
  font-weight: 700;
`;

const Playback = styled.button`
  margin-top: 1rem;
  padding: 0.45rem 0.75rem;
  color: #fff;
  background: #101936;
  border: 1px solid currentColor;
  cursor: pointer;
`;

type HeroBannerProps = MarketingBlockProps<'heroBanner'> & { heading: string };

export function HeroBanner(props: HeroBannerProps) {
  const activeVideoUrl = props.backgroundMode === 'colour' || props.backgroundMode === 'image'
    ? undefined : props.videoUrl;
  return <HeroBannerContent key={activeVideoUrl} {...props} />;
}

function HeroBannerContent({
  heading, description, imageUrl, videoUrl, fallbackImageUrl, backgroundMode, backgroundColor, backgroundGradient,
  eyebrow, ctaLabel, ctaHref, contentAlignment = 'left',
}: HeroBannerProps) {
  const inlineEdit = useInlineEdit();
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const activeMode = backgroundMode ?? (videoUrl ? 'video' : imageUrl ? 'image' : 'colour');
  const activeVideoUrl = activeMode === 'video' ? videoUrl : undefined;
  const poster = activeMode === 'video' ? fallbackImageUrl || imageUrl
    : activeMode === 'image' ? imageUrl : undefined;
  const showVideo = Boolean(activeVideoUrl && !videoFailed);
  const colour = backgroundColor?.trim();
  const gradient = backgroundGradient?.trim();
  const isGradient = gradient && /^(?:repeating-)?(?:linear|radial|conic)-gradient\([\w#%.,()+ /-]+\)$/i.test(gradient)
    && !/url\s*\(/i.test(gradient);
  const overlay = isGradient ? gradient
    : (!colour || poster || showVideo) ? ({
        left: 'linear-gradient(90deg, #101936ed, #10193666)',
        center: 'linear-gradient(90deg, rgba(11, 20, 61, 0.34) 0%, rgba(11, 20, 61, 0.48) 100%)',
        right: 'linear-gradient(270deg, #101936ed, #10193666)',
      })[contentAlignment] : undefined;

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    function syncMotion() {
      if (preference.matches) element?.pause();
      else void element?.play().catch(() => {});
    }
    syncMotion();
    preference.addEventListener('change', syncMotion);
    return () => preference.removeEventListener('change', syncMotion);
  }, [activeVideoUrl]);

  const showEyebrow = isInlineFieldVisible(inlineEdit, 'eyebrow', Boolean(eyebrow));
  const showDescription = isInlineFieldVisible(inlineEdit, 'description', Boolean(description));
  const showCta = Boolean(ctaHref) && isInlineFieldVisible(inlineEdit, 'ctaLabel', Boolean(ctaLabel));

  return (
    <Banner data-hero-banner $centered={contentAlignment === 'center'} style={{ backgroundColor: colour }}>
      {poster && <img src={poster} alt="" />}
      {showVideo && <video ref={video} src={activeVideoUrl} poster={poster}
        muted loop playsInline preload="metadata" aria-hidden
        onError={() => setVideoFailed(true)}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />}
      {overlay && <span data-banner-overlay aria-hidden style={{ backgroundImage: overlay }} />}
      <InlineImageButton
        field={activeMode === 'video' ? 'fallbackImageUrl' : 'imageUrl'}
        label={poster ? 'Replace background' : 'Add background'}
      />
      <BannerInner data-hero-banner-inner $alignment={contentAlignment}>
        {showEyebrow && (
          <p>
            <InlineText field="eyebrow" value={eyebrow ?? ''} label="Eyebrow" />
          </p>
        )}
        <h1>
          <InlineText field="heading" value={heading} label="Heading" placeholder="Page title" />
        </h1>
        {showDescription && (
          <p>
            <InlineText
              field="description"
              value={description ?? ''}
              label="Description"
              multiline
            />
          </p>
        )}
        {showCta && ctaHref && (
          <BannerCta href={ctaHref}>
            <InlineText field="ctaLabel" value={ctaLabel ?? ''} label="Button label" />
          </BannerCta>
        )}
        {showVideo && (
          <Playback type="button" onClick={() => {
            if (playing) video.current?.pause();
            else void video.current?.play().catch(() => {});
          }}>
            {playing ? 'Pause background video' : 'Play background video'}
          </Playback>
        )}
      </BannerInner>
    </Banner>
  );
}

export const InformationTileGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 245px), 1fr));
  gap: 18px;
  margin-block: 20px 36px;
`;

const Tile = styled.article`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 22px;
  border: 1px solid ({ theme }) => theme.colors.border;
  border-radius: 12px;
  background: ({ theme }) => theme.colors.surface;

  img {
    width: 100%;
    height: 100px;
    object-fit: contain;
    object-position: var(--information-tile-image-position, center);
  }
  h3, p { margin: 0; }
  p { line-height: 1.55; }
  a { width: fit-content; margin-top: auto; padding-top: 8px; text-decoration: underline; }
`;

export function InformationTile({
  heading, description, imageUrl, imageAlt, ctaLabel, ctaHref,
}: MarketingBlockProps<'informationTile'> & { heading: string }) {
  const inlineEdit = useInlineEdit();
  const showDescription = isInlineFieldVisible(inlineEdit, 'description', Boolean(description));
  const showCta = Boolean(ctaHref) && isInlineFieldVisible(inlineEdit, 'ctaLabel', Boolean(ctaLabel));

  return (
    <Tile>
      {imageUrl && (
        <InlineImage field="imageUrl" altField="imageAlt" currentAlt={imageAlt} label="Replace image" fill>
          <img src={imageUrl} alt={imageAlt ?? ''} loading="lazy" />
        </InlineImage>
      )}
      <h3>
        <InlineText field="heading" value={heading} label="Title" placeholder="Information tile" />
      </h3>
      {showDescription && (
        <p>
          <InlineText
            field="description"
            value={description ?? ''}
            label="Description"
            multiline
          />
        </p>
      )}
      {showCta && ctaHref && (
        <a href={ctaHref} aria-label={`${ctaLabel ?? ''} about ${heading}`}>
          <InlineText field="ctaLabel" value={ctaLabel ?? ''} label="Link label" />
        </a>
      )}
    </Tile>
  );
}
