import styled, { css, keyframes } from 'styled-components';

const revealFallback = keyframes`
  to {
    opacity: 1;
    transform: none;
  }
`;

export const Banner = styled.section<{ $animate?: boolean }>`
  --big-hero-padding-y: clamp(2rem, 5vw, 5rem);
  --big-hero-available-height: calc(100svh - var(--big-hero-header-offset, 0px));
  display: grid;
  align-items: center;
  min-block-size: var(--big-hero-available-height);
  padding: var(--big-hero-padding-y) clamp(1.5rem, 5vw, 5rem);
  background: #fff;
  color: #04083e;
  container-type: inline-size;

  ${({ $animate }) =>
    $animate &&
    css`
      @media (prefers-reduced-motion: no-preference) {
        &:not([data-big-hero-ready='true']) {
          [data-big-hero-copy] {
            opacity: 0;
            transform: translateY(35%);
            animation: ${revealFallback} 0.3s ease 1.5s forwards;
          }

          [data-big-hero-circle] {
            opacity: 0;
            animation: ${revealFallback} 0.3s ease 1.5s forwards;
          }

          [data-big-hero-image] {
            opacity: 0;
            transform: translateY(100%);
            animation: ${revealFallback} 0.3s ease 1.5s forwards;
          }

          [data-big-hero-accent] {
            opacity: 0;
            transform: scale(0);
            animation: ${revealFallback} 0.3s ease 1.5s forwards;
          }
        }
      }
    `}

  @container (max-width: 64rem) {
    --big-hero-padding-y: clamp(1.25rem, 3cqi, 2rem);
    min-block-size: auto;
    padding-inline: clamp(1rem, 4cqi, 2.5rem);
  }
`;

export const Inner = styled.div<{ $hasImage: boolean }>`
  display: grid;
  grid-template-columns: ${({ $hasImage }) => $hasImage ? 'minmax(0, 0.72fr) minmax(0, 1fr)' : 'minmax(0, 1fr)'};
  align-items: center;
  gap: clamp(2rem, 5cqw, 5rem);
  width: 100%;
  max-width: 78rem;
  margin-inline: auto;

  @container (max-width: 60rem) { gap: clamp(1rem, 3cqi, 2rem); }

  @container (max-width: 36rem) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const Copy = styled.div`
  display: grid;
  justify-items: start;
  gap: 1.5rem;
  overflow-wrap: anywhere;

  @container (max-width: 60rem) { gap: 0.875rem; }

  h1 {
    margin: 0;
    max-width: 14ch;
    font-size: clamp(2.5rem, 6cqw, 4.75rem);
    line-height: 1.04;
    font-weight: 700;
    text-wrap: balance;

    @container (max-width: 60rem) { font-size: clamp(2rem, 5.6cqi, 3.5rem); }
  }

  p {
    max-width: 52ch;
    margin: 0;
    color: #252525;
    font-size: clamp(1rem, 1.5cqw, 1.125rem);
    line-height: 1.75;
    white-space: pre-line;

    @container (max-width: 60rem) { line-height: 1.5; }
  }
`;

export const Action = styled.a`
  display: inline-flex;
  justify-content: center;
  padding: 1.25rem clamp(1.5rem, 4cqw, 3.25rem);
  border-radius: 100vmax;
  background: #04083e;
  color: #fff;
  font-size: 0.9375rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-decoration: none;
  text-transform: uppercase;

  @container (max-width: 60rem) { padding: 0.875rem 1.375rem; }

  &:hover { background: #232961; }
  &:focus-visible { outline: 0.125rem solid #04083e; outline-offset: 0.25rem; }
`;

export const Artwork = styled.div`
  position: relative;
  width: min(100%, 42rem);
  margin-inline: auto;

  @container (max-width: 60rem) { width: min(100%, 26rem); }
  @container (max-width: 36rem) { width: min(78%, 19rem); }

  @container (width > 60rem) {
    width: min(100%, 42rem, max(15rem, calc(var(--big-hero-available-height) - 2 * var(--big-hero-padding-y))));
  }
`;

export const Circle = styled.div`
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: 50%;
  background: #e9ecf1;

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const Accent = styled.span`
  position: absolute;
  inset-inline-end: 2.5%;
  inset-block-end: 0;
  width: 27%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: #e52b20;
  pointer-events: none;
`;
