import styled from 'styled-components';

export const Section = styled.section`
  container-type: inline-size;
  padding-block: clamp(1.5rem, 3.5vw, 2.75rem) 0;
  color: #00053e;
`;

export const Heading = styled.h2`
  margin: 0 0 clamp(1.5rem, 3vw, 2.5rem);
  color: #00053e;
  font-size: clamp(1.85rem, 3.2vw, 2.8125rem);
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.015em;
  text-align: left;
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(1.25rem, 2.5vw, 2.25rem) clamp(1.25rem, 2.2vw, 2rem);
  justify-items: start;

  @container (max-width: 58rem) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    justify-items: stretch;
  }

  @container (max-width: 34rem) {
    grid-template-columns: minmax(0, 1fr);
    justify-items: center;
  }
`;

export const CardFrame = styled.article`
  width: 100%;
  max-width: 242px;
  border-radius: 12px;
  overflow: hidden;
  position: relative;
  background: #ffffff;
  box-shadow: 0 0 12px 0 rgba(0, 0, 0, 0.04);

  @container (max-width: 58rem) {
    max-width: 100%;
  }

  @container (max-width: 34rem) {
    max-width: 300px;
  }
`;

export const CardButton = styled.button`
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  text-align: left;
  font: inherit;
  cursor: pointer;

  &:focus-visible {
    outline: 3px solid #e33226;
    outline-offset: 3px;
    border-radius: 12px;
  }
`;

export const CardStatic = styled.div`
  display: block;
  width: 100%;
`;

export const Figure = styled.figure`
  position: relative;
  display: block;
  margin: 0;
  width: 100%;
  padding-bottom: 146%;
  background: #f2f2f2;
  overflow: hidden;

  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
    mix-blend-mode: darken;
    display: block;
  }
`;

export const PlaceholderPortrait = styled.div`
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  color: #6b7280;
  background: #f2f2f2;
`;

export const CaptionBar = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 2;
  padding: 1rem;
  background-color: #00053e;
  color: #ffffff;
  transition: background-color 220ms ease;

  ${CardFrame}:hover & {
    background-color: #e33226;
  }
`;

export const Name = styled.h3`
  margin: 0 0 5px;
  color: #ffffff;
  font-size: 1.1875rem;
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: 0;
`;

export const Role = styled.p`
  margin: 0;
  color: #ffffff;
  font-size: 0.625rem;
  font-weight: 400;
  line-height: 1.4;
  letter-spacing: 0.04em;
  text-transform: uppercase;
`;

export const Divider = styled.hr`
  border: 0;
  border-bottom: 1px solid #949ca1;
  margin: clamp(2.5rem, 6vw, 5.25rem) 0 0;
  width: 100%;
`;

export const ModalBackdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: grid;
  place-items: center;
  padding: 1.25rem;
  background: rgba(0, 0, 0, 0.6);
  overflow-y: auto;
`;

export const ModalDialog = styled.div`
  position: relative;
  width: min(100%, 888px);
  max-height: calc(100vh - 2.5rem);
  overflow-y: auto;
  border-radius: 20px;
  background: #ffffff;
  color: #000000;
  padding: clamp(2rem, 5vw, 4.5rem);
  box-shadow: 0 0 20px 5px rgba(0, 0, 0, 0.1);
`;

export const ModalClose = styled.button`
  position: absolute;
  top: 1.1rem;
  right: 1.1rem;
  display: grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  border: 0;
  border-radius: 999px;
  background: #f4f4f6;
  color: #00053e;
  cursor: pointer;
  transition: background-color 160ms ease, color 160ms ease;

  &:hover {
    background: #00053e;
    color: #ffffff;
  }

  &:focus-visible {
    outline: 2px solid #e33226;
    outline-offset: 2px;
  }
`;

export const ModalTitle = styled.h3`
  margin: 0 0 1.5em;
  color: #00053e;
  font-size: clamp(1.35rem, 2.2vw, 1.75rem);
  font-weight: 400;
  line-height: 1.25;
  text-align: center;
`;

export const ModalBody = styled.div`
  font-size: clamp(1rem, 1.3vw, 1.125rem);
  line-height: 1.55;
  color: #000000;

  p {
    margin: 0 0 1.25em;
  }

  p:last-child {
    margin-bottom: 0;
  }

  em {
    font-style: italic;
  }
`;

export const EmptyNote = styled.p`
  margin: 0;
  padding: 1.5rem;
  border: 1px dashed #cbd5e1;
  border-radius: 10px;
  color: #64748b;
  font-size: 0.9375rem;
`;
