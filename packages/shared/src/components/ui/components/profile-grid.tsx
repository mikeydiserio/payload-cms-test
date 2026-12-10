'use client';

import { useEffect, useId, useState } from 'react';
import { UserRound, X } from 'lucide-react';
import { isSafeAssetUrl, type MarketingBlockProps } from '../../../lib/shared/index';
import * as S from './profile-grid.styles';

type ProfileGridData = MarketingBlockProps<'profileGrid'>;
type ProfileItem = ProfileGridData['profiles'][number];

interface ProfileGridProps extends ProfileGridData {
  showEmpty?: boolean;
}

function renderParagraph(paragraph: string, index: number) {
  const trimmed = paragraph.trim();
  const isItalicLine = trimmed.length > 2 && trimmed.startsWith('*') && trimmed.endsWith('*') && !trimmed.slice(1, -1).includes('*');
  return (
    <p key={index}>
      {isItalicLine ? <em>{trimmed.slice(1, -1)}</em> : trimmed}
    </p>
  );
}

export function ProfileGrid({
  heading,
  showDivider = false,
  profiles,
  showEmpty = false,
}: ProfileGridProps) {
  const headingId = useId();
  const modalTitleId = useId();
  const [activeProfile, setActiveProfile] = useState<ProfileItem | null>(null);
  const cleanHeading = heading?.trim();
  const visibleProfiles = profiles.filter((profile) => profile.name.trim());

  useEffect(() => {
    if (!activeProfile) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setActiveProfile(null);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProfile]);

  if (!visibleProfiles.length) {
    return showEmpty ? (
      <S.Section data-profile-grid>
        {cleanHeading && <S.Heading id={headingId}>{cleanHeading}</S.Heading>}
        <S.EmptyNote>Add profiles in the inspector to preview this grid.</S.EmptyNote>
      </S.Section>
    ) : null;
  }

  return (
    <S.Section data-profile-grid aria-labelledby={cleanHeading ? headingId : undefined}>
      {cleanHeading && <S.Heading id={headingId}>{cleanHeading}</S.Heading>}

      <S.Grid>
        {visibleProfiles.map((profile, index) => {
          const portrait = profile.imageUrl?.trim();
          const safePortrait = portrait && isSafeAssetUrl(portrait) ? portrait : undefined;
          const hasBio = Boolean(profile.biography?.trim());

          const cardInner = (
            <>
              <S.Figure>
                {safePortrait ? (
                  <img src={safePortrait} alt={profile.imageAlt?.trim() || profile.name} loading="lazy" />
                ) : (
                  <S.PlaceholderPortrait aria-hidden="true">
                    <UserRound size={56} strokeWidth={1.25} />
                  </S.PlaceholderPortrait>
                )}
              </S.Figure>
              <S.CaptionBar>
                <S.Name>{profile.name}</S.Name>
                {profile.role?.trim() && <S.Role>{profile.role.trim()}</S.Role>}
              </S.CaptionBar>
            </>
          );

          return (
            <S.CardFrame key={`${profile.name}-${index}`}>
              {hasBio ? (
                <S.CardButton
                  type="button"
                  onClick={() => setActiveProfile(profile)}
                  aria-label={`Read biography for ${profile.name}${profile.role?.trim() ? `, ${profile.role.trim()}` : ''}`}
                >
                  {cardInner}
                </S.CardButton>
              ) : (
                <S.CardStatic>{cardInner}</S.CardStatic>
              )}
            </S.CardFrame>
          );
        })}
      </S.Grid>

      {showDivider && <S.Divider />}

      {activeProfile && (
        <S.ModalBackdrop
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveProfile(null);
          }}
        >
          <S.ModalDialog role="dialog" aria-modal="true" aria-labelledby={modalTitleId}>
            <S.ModalClose type="button" aria-label="Close biography" onClick={() => setActiveProfile(null)}>
              <X size={20} aria-hidden="true" />
            </S.ModalClose>
            <S.ModalTitle id={modalTitleId}>
              {activeProfile.role?.trim()
                ? `${activeProfile.role.trim()} – ${activeProfile.name}`
                : activeProfile.name}
            </S.ModalTitle>
            <S.ModalBody>
              {(activeProfile.biography ?? '')
                .split(/\n\s*\n/)
                .filter((chunk) => chunk.trim())
                .map(renderParagraph)}
            </S.ModalBody>
          </S.ModalDialog>
        </S.ModalBackdrop>
      )}
    </S.Section>
  );
}
