import styled from 'styled-components';

export const Section = styled.section`
  position: relative;
  container-type: inline-size;
  padding-block: clamp(2rem, 5cqw, 4.5rem);
  overflow: visible;

  @container (max-width: 48rem) {
    padding-block: 1.5rem 2.25rem;
  }
`;

export const AccentGraphic = styled.div`
  position: absolute;
  left: calc((100% - 100cqw) / 2);
  top: 50%;
  transform: translateY(-50%);
  width: clamp(5rem, 10cqw, 9rem);
  pointer-events: none;
  z-index: 0;

  svg {
    display: block;
    width: 100%;
    height: auto;
  }

  @container (max-width: 56rem) {
    display: none;
  }
`;

export const Inner = styled.div`
  position: relative;
  z-index: 1;
  max-width: 55.5rem;
  margin-inline: auto;
  display: grid;
  justify-items: center;
  text-align: center;
  gap: clamp(1rem, 2.5cqw, 1.75rem);
`;

export const Logo = styled.img`
  display: block;
  width: auto;
  max-width: min(100%, 14rem);
  max-height: 11rem;
  height: auto;
  object-fit: contain;

  @container (max-width: 36rem) {
    max-width: min(100%, 11rem);
    max-height: 8.5rem;
  }
`;

export const Heading = styled.h2`
  margin: 0;
  color: #04083e;
  font-size: clamp(1.5rem, 3cqw, 2.35rem);
  line-height: 1.2;
`;

export const Statement = styled.p<{ $italic: boolean }>`
  margin: 0;
  color: #20202b;
  font-size: clamp(1.0625rem, 2.2cqw, 1.5rem);
  line-height: 1.5;
  font-style: ${({ $italic }) => ($italic ? 'italic' : 'normal')};
  white-space: pre-line;
  overflow-wrap: anywhere;

  @container (max-width: 36rem) {
    font-size: 1.0625rem;
    line-height: 1.55;
  }
`;
