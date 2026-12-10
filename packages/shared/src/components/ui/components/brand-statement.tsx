'use client';

import { useId } from 'react';
import { isSafeAssetUrl, type MarketingBlockProps } from '../../../lib/shared/index';
import * as S from './brand-statement.styles';
import {
  InlineImage,
  InlineText,
  isInlineFieldVisible,
  useInlineEdit,
} from './inline-editable';

interface BrandStatementProps extends MarketingBlockProps<'brandStatement'> {
  showEmpty?: boolean;
}

export function BrandStatement({
  logoUrl,
  logoAlt,
  heading,
  statement,
  italic = true,
  showAccentGraphic = true,
  showEmpty = false,
}: BrandStatementProps) {
  const inlineEdit = useInlineEdit();
  const headingId = useId();
  const safeLogo = logoUrl?.trim() && isSafeAssetUrl(logoUrl.trim()) ? logoUrl.trim() : undefined;
  const cleanHeading = heading?.trim();
  const cleanStatement = statement?.trim();
  const showHeading = isInlineFieldVisible(inlineEdit, 'heading', Boolean(cleanHeading));
  const showStatement = isInlineFieldVisible(inlineEdit, 'statement', Boolean(cleanStatement));

  if (!safeLogo && !showHeading && !showStatement) {
    return showEmpty ? (
      <S.Section data-brand-statement>
        <S.Inner>
          <S.Statement $italic={false}>Add a logo or lead statement to preview this section.</S.Statement>
        </S.Inner>
      </S.Section>
    ) : null;
  }

  return (
    <S.Section data-brand-statement aria-labelledby={cleanHeading ? headingId : undefined}>
      {showAccentGraphic && (
        <S.AccentGraphic aria-hidden="true">
          <svg viewBox="0 0 512.65 549.31" fill="none">
            <path
              fill="#FEDF50"
              d="M305.75,549.31c-114.09,0-206.9-92.82-206.9-206.9s92.82-206.9,206.9-206.9s206.9,92.82,206.9,206.9S419.84,549.31,305.75,549.31z M305.75,140.09c-111.56,0-202.31,90.76-202.31,202.31s90.76,202.31,202.31,202.31s202.31-90.76,202.31-202.31S417.3,140.09,305.75,140.09z"
            />
            <path
              fill="#F57E23"
              d="M2.3,434.66c-1.27,0-2.3-1.03-2.3-2.3s1.03-2.3,2.3-2.3c56.82,0,110.25-22.13,150.43-62.31c40.18-40.18,62.31-93.6,62.31-150.43C215.03,100.02,119.6,4.59,2.3,4.59C1.03,4.59,0,3.56,0,2.3S1.03,0,2.3,0c58.05,0,112.63,22.61,153.67,63.65c41.05,41.05,63.65,95.62,63.65,153.67c0,58.05-22.6,112.63-63.65,153.68C114.92,412.05,60.35,434.66,2.3,434.66z"
            />
          </svg>
        </S.AccentGraphic>
      )}
      <S.Inner>
        {safeLogo && (
          <InlineImage field="logoUrl" altField="logoAlt" currentAlt={logoAlt} label="Replace logo">
            <S.Logo src={safeLogo} alt={logoAlt ?? ''} loading="lazy" />
          </InlineImage>
        )}
        {showHeading && (
          <S.Heading id={headingId}>
            <InlineText field="heading" value={heading ?? ''} label="Heading" />
          </S.Heading>
        )}
        {showStatement && (
          <S.Statement $italic={italic}>
            <InlineText field="statement" value={statement ?? ''} label="Lead statement" multiline />
          </S.Statement>
        )}
      </S.Inner>
    </S.Section>
  );
}
