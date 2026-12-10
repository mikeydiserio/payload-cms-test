'use client';

import { isSafeAssetUrl, isSafeHref, type MarketingBlockProps } from '../../../lib/shared/index';
import styled from 'styled-components';
import {
  InlineImage,
  InlineText,
  isInlineFieldVisible,
  useInlineEdit,
} from './inline-editable';

export const BrandTileGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
  align-items: start;
  margin-block: 24px 56px;

  > :nth-child(even) {
    margin-top: 2.25rem;
  }

  @media (max-width: 68rem) {
    grid-template-columns: repeat(2, minmax(0, 1fr));

    > :nth-child(even) {
      margin-top: 0;
    }
  }

  @media (max-width: 36rem) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Card = styled.article`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: clamp(1.25rem, 2vw, 2.2rem);
  border-radius: 0.8rem;
  background: #fff;
  color: #04083e;
  box-shadow: 0 0.2rem 1rem rgb(4 8 62 / 11%);
  overflow-wrap: anywhere;

  img {
    display: block;
    max-width: 100%;
    width: 100%;
    height: 4.5rem;
    object-fit: contain;
    object-position: left center;
  }

  p { margin: 0; color: #20202b; line-height: 1.5; white-space: pre-line; }
  a { align-self: flex-start; margin-top: 1.6rem; font-weight: 700; text-transform: uppercase; }
  @container (max-width: 55rem) {
    padding: 1rem;
    gap: 0.75rem;
    img { height: 3.5rem; }
    a { margin-top: 0.5rem; }
  }

  a:hover, a:focus-visible { text-decoration: underline; }
`;

const Accent = styled.div`
  width: 4.5rem;
  height: 0.2rem;
  background: linear-gradient(125deg, #ed2828 32%, #fff 32% 35%, #ff7918 35% 65%, #fff 65% 68%, #ffdf4f 68%);
`;

export function BrandTile({
  name, logoUrl, description, ctaLabel = 'Learn more', ctaHref,
}: MarketingBlockProps<'brandTile'>) {
  const inlineEdit = useInlineEdit();
  const showName = isInlineFieldVisible(inlineEdit, 'name', Boolean(name?.trim()));
  const showDescription = isInlineFieldVisible(inlineEdit, 'description', Boolean(description?.trim()));
  const showCta = Boolean(ctaHref?.trim() && isSafeHref(ctaHref)) &&
    isInlineFieldVisible(inlineEdit, 'ctaLabel', Boolean(ctaLabel.trim()));

  return (
    <Card>
      {logoUrl && isSafeAssetUrl(logoUrl) ? (
        <InlineImage field="logoUrl" label="Replace logo" fill>
          <img src={logoUrl} alt={name ?? ''} loading="lazy" />
        </InlineImage>
      ) : (
        showName && (
          <strong>
            <InlineText field="name" value={name ?? ''} label="Brand name" />
          </strong>
        )
      )}
      <Accent aria-hidden="true" />
      {showDescription && (
        <p>
          <InlineText field="description" value={description ?? ''} label="Description" multiline />
        </p>
      )}
      {showCta && ctaHref && (
        <a href={ctaHref} aria-label={name?.trim() ? `${ctaLabel} about ${name}` : undefined}>
          <InlineText field="ctaLabel" value={ctaLabel} label="Link label" />
        </a>
      )}
    </Card>
  );
}
