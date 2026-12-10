import styled from 'styled-components';

export const Section = styled.section`
  container-type: inline-size;
  margin-top: clamp(2.5rem, 5vw, 4.5rem);
  padding-block: clamp(3rem, 6vw, 5.3rem) clamp(2.25rem, 4.5vw, 3.75rem);
  background: #e8e8e8;
  color: #00053e;
`;

export const Inner = styled.div`
  width: 100%;
  max-width: var(--hero-content-max-width, 1100px);
  margin-inline: auto;
  padding-inline: var(--hero-content-padding-x, 24px);
  box-sizing: border-box;
`;

export const Heading = styled.h2`
  width: fit-content;
  margin: 0 0 clamp(1.75rem, 4vw, 3.25rem);
  padding: 0.65rem 1.9rem;
  border-radius: 999rem;
  background: #00053e;
  color: white;
  font-size: 0.875rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  text-transform: uppercase;
`;

export const Slide = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
  column-gap: clamp(1.5rem, 6cqw, 5rem);
  align-items: center;

  @container (max-width: 38rem) {
    grid-template-columns: minmax(0, 1fr);
    row-gap: 1.75rem;
  }
`;

export const Portrait = styled.div`
  position: relative;
  display: grid;
  place-items: center;
  justify-self: center;
  width: min(100%, 17.5rem);
  aspect-ratio: 1;
  border-radius: 50%;
  background: #d2d6de;

  img {
    width: 100%;
    height: 100%;
    border-radius: inherit;
    object-fit: cover;
  }

  @container (max-width: 38rem) {
    width: min(100%, 14rem);
  }
`;

export const Badge = styled.span`
  position: absolute;
  right: -0.5rem;
  bottom: 0.5rem;
  display: grid;
  place-items: center;
  width: 30%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: #e33226;
  color: white;

  svg { width: 52%; height: auto; }
`;

export const Story = styled.figure`
  margin: 0;
  min-width: 0;
  overflow-wrap: anywhere;

  blockquote {
    margin: 0;
    font-size: clamp(1.125rem, 1.8cqw, 1.3rem);
    font-weight: 400;
    line-height: 1.45;
    white-space: pre-line;
    color: #00053e;
  }

  figcaption {
    display: grid;
    gap: 0.3rem;
    margin-top: 1.5rem;
    font-size: 1rem;
    font-weight: 700;
    color: #00053e;
  }
`;

export const Controls = styled.div`
  grid-column: 2;
  display: flex;
  gap: 0.75rem;
  margin-top: clamp(1rem, 4cqw, 3rem);

  @container (max-width: 38rem) {
    grid-column: 1;
    margin-top: 0;
  }
`;

export const Arrow = styled.button`
  display: grid;
  place-items: center;
  width: clamp(2.75rem, 5cqw, 4rem);
  aspect-ratio: 1;
  border: 0;
  border-radius: 50%;
  background: white;
  color: #04083e;
  cursor: pointer;

  &:hover:enabled { background: #04083e; color: white; }
  &:focus-visible { outline: 0.15rem solid #04083e; outline-offset: 0.15rem; }
  &:disabled { opacity: 0.5; cursor: default; }
`;
