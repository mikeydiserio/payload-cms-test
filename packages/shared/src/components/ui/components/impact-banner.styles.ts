import styled from 'styled-components';

export const Section = styled.section`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  container-type: inline-size;
  width: 100%;
  background: #000534;
  color: #fff;
`;

export const BackgroundImage = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: -2;
`;

export const Overlay = styled.span`
  position: absolute;
  inset: 0;
  z-index: -1;
`;

export const Inner = styled.div`
  width: 100%;
  max-width: var(--hero-content-max-width, 1100px);
  margin-inline: auto;
  padding-inline: var(--hero-content-padding-x, 24px);
  padding-block: clamp(2.5rem, 6cqw, 5.5rem);
  box-sizing: border-box;
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  align-items: center;
  gap: clamp(1.5rem, 4cqw, 3.25rem);

  @container (max-width: 54rem) {
    grid-template-columns: minmax(0, 1fr);
    padding-block: clamp(2rem, 6cqw, 3.25rem);
    gap: 1.5rem;
  }
`;

export const Copy = styled.div`
  min-width: 0;
  display: grid;
  gap: 1rem;
  overflow-wrap: anywhere;

  @container (max-width: 54rem) {
    text-align: center;
    justify-items: center;
  }
`;

export const Heading = styled.h2`
  margin: 0;
  color: #fff;
  font-size: clamp(1.75rem, 3.5cqw, 2.75rem);
  line-height: 1.15;
  white-space: pre-line;
`;

export const Description = styled.p`
  margin: 0;
  max-width: 44ch;
  color: rgb(255 255 255 / 92%);
  font-size: clamp(0.95rem, 1.4cqw, 1.0625rem);
  line-height: 1.55;
  white-space: pre-line;
`;

export const CarouselRegion = styled.div`
  min-width: 0;
  display: grid;
  gap: 0.85rem;
`;

export const CarouselStage = styled.div`
  position: relative;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 0.5rem;

  @container (max-width: 36rem) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const Track = styled.ul`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 100%;
  overflow-x: auto;
  overscroll-behavior-inline: contain;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  margin: 0;
  padding: 0;
  list-style: none;

  &::-webkit-scrollbar {
    display: none;
  }
`;

export const Slide = styled.li`
  min-width: 0;
  scroll-snap-align: center;
  display: grid;
  justify-items: center;
  align-content: center;
  gap: 0.65rem;
  padding-inline: 0.25rem;
`;

export const SlideImage = styled.img`
  display: block;
  width: 100%;
  max-width: 100%;
  max-height: 22rem;
  height: auto;
  object-fit: contain;
`;

export const SlideCaption = styled.p`
  margin: 0;
  font-size: 0.875rem;
  color: rgb(255 255 255 / 85%);
  text-align: center;
`;

export const NavButton = styled.button`
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  padding: 0;
  border: 1px solid rgb(255 255 255 / 35%);
  border-radius: 999rem;
  background: rgb(4 8 62 / 45%);
  color: #fff;
  cursor: pointer;
  transition: background-color 160ms ease, transform 160ms ease, opacity 160ms ease;

  &:hover:enabled {
    background: rgb(255 255 255 / 20%);
  }

  &:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 2px;
  }

  &:disabled {
    opacity: 0.4;
    cursor: default;
  }

  @container (max-width: 36rem) {
    display: none;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const MobileControls = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
`;

export const MobileNavButton = styled.button`
  display: none;

  @container (max-width: 36rem) {
    display: grid;
    place-items: center;
    width: 2.75rem;
    height: 2.75rem;
    padding: 0;
    border: 1px solid rgb(255 255 255 / 35%);
    border-radius: 999rem;
    background: rgb(4 8 62 / 45%);
    color: #fff;
    cursor: pointer;
  }

  &:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 2px;
  }
`;

export const Dots = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
`;

export const Dot = styled.button<{ $active: boolean }>`
  width: ${({ $active }) => ($active ? '1.5rem' : '0.625rem')};
  height: 0.625rem;
  padding: 0;
  border: 0;
  border-radius: 999rem;
  background: ${({ $active }) => ($active ? '#fff' : 'rgb(255 255 255 / 45%)')};
  cursor: pointer;
  transition: opacity 160ms ease, transform 160ms ease;

  &:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const EmptyHint = styled.p`
  margin: 0;
  padding: 1.5rem;
  border: 1px dashed rgb(255 255 255 / 40%);
  border-radius: 0.5rem;
  text-align: center;
  font-size: 0.9rem;
  color: rgb(255 255 255 / 80%);
`;
