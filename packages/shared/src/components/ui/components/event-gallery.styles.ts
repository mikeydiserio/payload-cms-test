import styled from 'styled-components';

export const Section = styled.section`
  container-type: inline-size;
  padding-block: clamp(2.25rem, 5cqw, 4.75rem);

  @container (max-width: 48rem) {
    padding-block: 1.75rem 2.25rem;
  }
`;

export const Heading = styled.h2`
  margin: 0 0 clamp(1.25rem, 3cqw, 2.25rem);
  text-align: center;
  color: #04083e;
  font-size: clamp(1.75rem, 3.2cqw, 2.75rem);
  line-height: 1.15;
`;

export const FilterBar = styled.div`
  margin-bottom: clamp(1.5rem, 3cqw, 2.25rem);
`;

export const FilterPills = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.55rem 0.75rem;

  @container (max-width: 42rem) {
    display: none;
  }
`;

export const FilterPill = styled.button<{ $active: boolean }>`
  min-height: 2.35rem;
  padding: 0.45rem 1.05rem;
  border-radius: 999rem;
  border: 1px solid #04083e;
  background: ${({ $active }) => ($active ? '#04083e' : 'transparent')};
  color: ${({ $active }) => ($active ? '#fff' : '#04083e')};
  font: inherit;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 160ms ease, color 160ms ease;

  &:hover {
    background: #04083e;
    color: #fff;
  }

  &:focus-visible {
    outline: 2px solid #04083e;
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const MobileFilterWrap = styled.div`
  display: none;

  @container (max-width: 42rem) {
    display: grid;
    gap: 0.35rem;
  }
`;

export const MobileFilterLabel = styled.label`
  font-size: 0.8125rem;
  font-weight: 600;
  color: #04083e;
`;

export const MobileFilterSelect = styled.select`
  width: 100%;
  min-height: 2.85rem;
  padding: 0.55rem 0.9rem;
  border: 1px solid #04083e;
  border-radius: 0.5rem;
  background: #fff;
  color: #04083e;
  font: inherit;
  font-size: 0.9375rem;
  font-weight: 600;
`;

export const Grid = styled.ul`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(1.25rem, 2.5cqw, 2rem) clamp(0.85rem, 1.8cqw, 1.35rem);
  list-style: none;
  margin: 0;
  padding: 0;

  @container (max-width: 52rem) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.25rem 1rem;
  }

  @container (max-width: 32rem) {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.25rem;
  }
`;

export const CardItem = styled.li`
  min-width: 0;
`;

export const CardOverlay = styled.span`
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  background: linear-gradient(145deg, rgb(164 153 199 / 72%) 0%, rgb(0 5 62 / 86%) 100%);
  color: #fff;
  opacity: 0;
  pointer-events: none;
  transition: opacity 180ms ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const CardImage = styled.img`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 180ms ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const CardButton = styled.button`
  display: grid;
  gap: 0.75rem;
  width: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: center;
  cursor: pointer;

  @media (hover: hover) and (pointer: fine) {
    &:hover ${CardImage} {
      transform: scale(1.06);
    }

    &:hover ${CardOverlay} {
      opacity: 1;
    }
  }

  &:focus-visible {
    outline: 2px solid #04083e;
    outline-offset: 4px;
    border-radius: 0.45rem;
  }

  &:focus-visible ${CardOverlay} {
    opacity: 1;
  }

  @media (prefers-reduced-motion: reduce) {
    &:hover ${CardImage} {
      transform: none;
    }
  }
`;

export const ImageFrame = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 581 / 524;
  overflow: hidden;
  border-radius: 0.45rem;
  background: #eceef4;
`;

export const PhotoCountBadge = styled.span`
  position: absolute;
  right: 0.6rem;
  bottom: 0.6rem;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.25rem 0.6rem;
  border-radius: 999rem;
  background: rgb(4 8 62 / 78%);
  color: #fff;
  font-size: 0.75rem;
  font-weight: 600;
  line-height: 1.2;
`;

export const CardDetails = styled.div`
  display: grid;
  gap: 0.2rem;
  min-width: 0;
  overflow-wrap: anywhere;
`;

export const CardTitle = styled.h3`
  margin: 0;
  color: #04083e;
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.3;
`;

export const CardDate = styled.span`
  color: #5b6374;
  font-size: 0.875rem;
  line-height: 1.35;
`;

export const Actions = styled.div`
  display: flex;
  justify-content: center;
  margin-top: clamp(1.75rem, 3.5cqw, 2.5rem);
`;

export const LoadMoreButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 3rem;
  padding: 0.7rem 2rem;
  border: 0;
  border-radius: 999rem;
  background: #04083e;
  color: #fff;
  font: inherit;
  font-size: 0.95rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background-color 160ms ease;

  &:hover {
    background: #bf241a;
  }

  &:focus-visible {
    outline: 2px solid #04083e;
    outline-offset: 3px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const EmptyState = styled.p`
  margin: 0;
  padding: 1.5rem;
  text-align: center;
  color: #5b6374;
`;

export const LightboxBackdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  gap: 0.75rem;
  padding: clamp(0.75rem, 2.5vw, 1.5rem);
  background: rgb(4 8 62 / 94%);
  color: #fff;
`;

export const LightboxHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-width: 0;
`;

export const LightboxMeta = styled.div`
  min-width: 0;
  display: grid;
  gap: 0.15rem;

  strong {
    font-size: clamp(0.95rem, 2vw, 1.15rem);
    line-height: 1.25;
  }

  span {
    font-size: 0.85rem;
    color: rgb(255 255 255 / 78%);
  }
`;

export const LightboxIconButton = styled.button`
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  flex-shrink: 0;
  padding: 0;
  border: 1px solid rgb(255 255 255 / 35%);
  border-radius: 999rem;
  background: rgb(4 8 62 / 75%);
  color: #fff;
  cursor: pointer;
  transition: background-color 150ms ease;

  &:hover {
    background: rgb(255 255 255 / 20%);
  }

  &:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const LightboxStage = styled.div`
  position: relative;
  min-height: 0;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: clamp(0.4rem, 1.5vw, 1.25rem);

  @media (max-width: 40rem) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const LightboxNav = styled(LightboxIconButton)`
  @media (max-width: 40rem) {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    z-index: 2;

    &[data-dir='prev'] {
      left: 0.25rem;
    }

    &[data-dir='next'] {
      right: 0.25rem;
    }
  }
`;

export const LightboxFigure = styled.figure`
  margin: 0;
  min-height: 0;
  height: 100%;
  display: grid;
  place-items: center;
`;

export const LightboxImage = styled.img`
  display: block;
  max-width: 100%;
  max-height: 70dvh;
  width: auto;
  height: auto;
  object-fit: contain;
  border-radius: 0.4rem;
`;

export const LightboxThumbs = styled.div`
  display: flex;
  justify-content: safe center;
  gap: 0.5rem;
  overflow-x: auto;
  padding-block: 0.25rem;
  scrollbar-width: thin;
`;

export const LightboxThumb = styled.button<{ $active: boolean }>`
  flex: 0 0 auto;
  width: 3.75rem;
  height: 3rem;
  padding: 0;
  border: 2px solid ${({ $active }) => ($active ? '#fff' : 'transparent')};
  border-radius: 0.35rem;
  overflow: hidden;
  background: transparent;
  opacity: ${({ $active }) => ($active ? 1 : 0.6)};
  cursor: pointer;

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 2px;
  }
`;
