'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Images, X } from 'lucide-react';
import { isSafeAssetUrl, type MarketingBlockProps } from '../../../lib/shared/index';
import * as S from './event-gallery.styles';
import {
  InlineImage,
  InlineText,
  isInlineFieldVisible,
  useInlineEdit,
} from './inline-editable';

interface EventGalleryProps extends MarketingBlockProps<'eventGallery'> {
  showEmpty?: boolean;
}

interface ResolvedEvent {
  originalIndex: number;
  title: string;
  rawTitle: string;
  date?: string;
  rawDate: string;
  categoryKey: string;
  categoryLabel: string;
  coverImageUrl: string;
  coverImageAlt: string;
  photos: string[];
}

function normalizeCategory(raw?: string): { key: string; label: string } {
  const label = raw?.trim() ?? '';
  return { key: label.toLowerCase(), label };
}

export function EventGallery({
  heading,
  initialVisibleCount = 9,
  loadMoreLabel = 'Load more',
  events,
  showEmpty = false,
}: EventGalleryProps) {
  const inlineEdit = useInlineEdit();
  const headingId = useId();
  const selectId = useId();
  const lightboxTitleId = useId();
  const touchStartX = useRef<number | null>(null);

  const pageSize = Math.max(1, initialVisibleCount || 9);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [visibleCount, setVisibleCount] = useState(pageSize);
  const [activeLightbox, setActiveLightbox] = useState<{ eventIndex: number; photoIndex: number } | null>(null);

  const resolvedEvents: ResolvedEvent[] = [];
  for (let originalIndex = 0; originalIndex < events.length; originalIndex += 1) {
    const event = events[originalIndex];
    if (!event) continue;
    const rawCover = event.coverImageUrl?.trim() ?? '';
    const safePhotos = (event.photos ?? [])
      .map((url) => url.trim())
      .filter((url) => Boolean(url) && isSafeAssetUrl(url));
    const safeCover = rawCover && isSafeAssetUrl(rawCover) ? rawCover : safePhotos[0];
    if (!safeCover) continue;

    const dedupedPhotos = [safeCover, ...safePhotos.filter((url) => url !== safeCover)];
    const { key, label } = normalizeCategory(event.category);
    resolvedEvents.push({
      originalIndex,
      title: event.title.trim() || 'Event',
      rawTitle: event.title,
      date: event.date?.trim() || undefined,
      rawDate: event.date ?? '',
      categoryKey: key,
      categoryLabel: label,
      coverImageUrl: safeCover,
      coverImageAlt: event.coverImageAlt?.trim() || event.title.trim() || 'Event gallery photo',
      photos: dedupedPhotos,
    });
  }

  const categoryMap = new Map<string, string>();
  for (const item of resolvedEvents) {
    if (item.categoryKey && !categoryMap.has(item.categoryKey)) {
      categoryMap.set(item.categoryKey, item.categoryLabel);
    }
  }
  const categories = [...categoryMap.entries()].sort((a, b) => a[1].localeCompare(b[1]));

  const effectiveCategory = selectedCategory === 'all' || categoryMap.has(selectedCategory)
    ? selectedCategory
    : 'all';

  const filteredEvents = effectiveCategory === 'all'
    ? resolvedEvents
    : resolvedEvents.filter((event) => event.categoryKey === effectiveCategory);

  const shownEvents = filteredEvents.slice(0, visibleCount);
  const remainingCount = filteredEvents.length - shownEvents.length;

  const lightboxEvent = activeLightbox ? filteredEvents[activeLightbox.eventIndex] : undefined;
  const lightboxPhotoIndex = lightboxEvent && activeLightbox
    ? Math.min(activeLightbox.photoIndex, lightboxEvent.photos.length - 1)
    : 0;
  const lightboxPhoto = lightboxEvent?.photos[lightboxPhotoIndex];

  useEffect(() => {
    if (!lightboxEvent) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setActiveLightbox(null);
      } else if (event.key === 'ArrowLeft') {
        setActiveLightbox((current) => {
          if (!current || !lightboxEvent) return current;
          const total = lightboxEvent.photos.length;
          return { ...current, photoIndex: (current.photoIndex - 1 + total) % total };
        });
      } else if (event.key === 'ArrowRight') {
        setActiveLightbox((current) => {
          if (!current || !lightboxEvent) return current;
          const total = lightboxEvent.photos.length;
          return { ...current, photoIndex: (current.photoIndex + 1) % total };
        });
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxEvent]);

  const cleanHeading = heading?.trim();
  const showHeading = isInlineFieldVisible(inlineEdit, 'heading', Boolean(cleanHeading));

  if (!resolvedEvents.length) {
    return showEmpty ? (
      <S.Section data-event-gallery>
        {showHeading && (
          <S.Heading id={headingId}>
            <InlineText field="heading" value={heading ?? ''} label="Heading" />
          </S.Heading>
        )}
        <S.EmptyState>Add events with photos to preview the filterable event gallery.</S.EmptyState>
      </S.Section>
    ) : null;
  }

  function handleSelectCategory(nextCategory: string) {
    setSelectedCategory(nextCategory);
    setVisibleCount(pageSize);
    setActiveLightbox(null);
  }

  function stepLightbox(delta: -1 | 1) {
    if (!lightboxEvent) return;
    const total = lightboxEvent.photos.length;
    setActiveLightbox((current) =>
      current ? { ...current, photoIndex: (current.photoIndex + delta + total) % total } : null,
    );
  }

  const isInline = Boolean(inlineEdit?.enabled);

  return (
    <S.Section data-event-gallery aria-labelledby={cleanHeading ? headingId : undefined}>
      {showHeading && (
        <S.Heading id={headingId}>
          <InlineText field="heading" value={heading ?? ''} label="Heading" />
        </S.Heading>
      )}

      {categories.length > 0 && (
        <S.FilterBar>
          <S.FilterPills role="group" aria-label="Filter events by location">
            <S.FilterPill
              type="button"
              $active={effectiveCategory === 'all'}
              aria-pressed={effectiveCategory === 'all'}
              onClick={() => handleSelectCategory('all')}
            >
              All
            </S.FilterPill>
            {categories.map(([key, label]) => (
              <S.FilterPill
                key={key}
                type="button"
                $active={effectiveCategory === key}
                aria-pressed={effectiveCategory === key}
                onClick={() => handleSelectCategory(key)}
              >
                {label}
              </S.FilterPill>
            ))}
          </S.FilterPills>

          <S.MobileFilterWrap>
            <S.MobileFilterLabel htmlFor={selectId}>Filter by location</S.MobileFilterLabel>
            <S.MobileFilterSelect
              id={selectId}
              value={effectiveCategory}
              onChange={(event) => handleSelectCategory(event.target.value)}
            >
              <option value="all">All locations ({resolvedEvents.length})</option>
              {categories.map(([key, label]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </S.MobileFilterSelect>
          </S.MobileFilterWrap>
        </S.FilterBar>
      )}

      <S.Grid>
        {shownEvents.map((item, index) => {
          const titleField = `events.${item.originalIndex}.title`;
          const dateField = `events.${item.originalIndex}.date`;
          const showDate = isInlineFieldVisible(inlineEdit, dateField, Boolean(item.date));

          return (
            <S.CardItem key={`${item.originalIndex}-${index}`}>
              <article>
                <S.CardButton
                  as={isInline ? 'div' : 'button'}
                  type={isInline ? undefined : 'button'}
                  aria-label={
                    isInline
                      ? undefined
                      : `Open photo gallery for ${item.title}${item.date ? ` (${item.date})` : ''}, ${item.photos.length} ${item.photos.length === 1 ? 'photo' : 'photos'}`
                  }
                  onClick={
                    isInline
                      ? undefined
                      : () => setActiveLightbox({ eventIndex: index, photoIndex: 0 })
                  }
                >
                  <S.ImageFrame>
                    <InlineImage
                      field={`events.${item.originalIndex}.coverImageUrl`}
                      altField={`events.${item.originalIndex}.coverImageAlt`}
                      currentAlt={item.coverImageAlt}
                      label="Replace cover"
                      fill
                    >
                      <S.CardImage src={item.coverImageUrl} alt={item.coverImageAlt} loading="lazy" />
                    </InlineImage>
                    {!isInline && (
                      <S.CardOverlay aria-hidden="true">
                        <ArrowRight size={28} strokeWidth={2} />
                      </S.CardOverlay>
                    )}
                    {item.photos.length > 1 && (
                      <S.PhotoCountBadge aria-hidden="true">
                        <Images size={13} />
                        {item.photos.length}
                      </S.PhotoCountBadge>
                    )}
                  </S.ImageFrame>
                  <S.CardDetails>
                    <S.CardTitle>
                      <InlineText
                        field={titleField}
                        value={isInline ? item.rawTitle : item.title}
                        label="Event title"
                        placeholder="Event"
                      />
                    </S.CardTitle>
                    {showDate && (
                      <S.CardDate>
                        <InlineText field={dateField} value={item.rawDate} label="Event date" />
                      </S.CardDate>
                    )}
                  </S.CardDetails>
                </S.CardButton>
              </article>
            </S.CardItem>
          );
        })}
      </S.Grid>

      {remainingCount > 0 && (
        <S.Actions>
          <S.LoadMoreButton
            as={isInline ? 'div' : 'button'}
            type={isInline ? undefined : 'button'}
            onClick={isInline ? undefined : () => setVisibleCount((count) => count + pageSize)}
          >
            <InlineText
              field="loadMoreLabel"
              value={loadMoreLabel?.trim() || 'Load more'}
              label="Load more label"
            />
          </S.LoadMoreButton>
        </S.Actions>
      )}

      {lightboxEvent && lightboxPhoto && (
        <S.LightboxBackdrop
          role="dialog"
          aria-modal="true"
          aria-labelledby={lightboxTitleId}
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveLightbox(null);
          }}
        >
          <S.LightboxHeader>
            <S.LightboxMeta>
              <strong id={lightboxTitleId}>{lightboxEvent.title}</strong>
              <span>
                {lightboxEvent.date ? `${lightboxEvent.date} · ` : ''}
                Photo {lightboxPhotoIndex + 1} of {lightboxEvent.photos.length}
              </span>
            </S.LightboxMeta>
            <S.LightboxIconButton
              type="button"
              aria-label="Close gallery"
              onClick={() => setActiveLightbox(null)}
            >
              <X size={20} aria-hidden="true" />
            </S.LightboxIconButton>
          </S.LightboxHeader>

          <S.LightboxStage
            onTouchStart={(event) => {
              touchStartX.current = event.changedTouches[0]?.clientX ?? null;
            }}
            onTouchEnd={(event) => {
              const startX = touchStartX.current;
              const endX = event.changedTouches[0]?.clientX;
              touchStartX.current = null;
              if (startX === null || endX === undefined || lightboxEvent.photos.length <= 1) return;
              const delta = endX - startX;
              if (Math.abs(delta) >= 40) {
                stepLightbox(delta > 0 ? -1 : 1);
              }
            }}
          >
            {lightboxEvent.photos.length > 1 ? (
              <S.LightboxNav
                type="button"
                data-dir="prev"
                aria-label="Previous photo"
                onClick={() => stepLightbox(-1)}
              >
                <ChevronLeft size={22} aria-hidden="true" />
              </S.LightboxNav>
            ) : <span aria-hidden="true" />}

            <S.LightboxFigure>
              <S.LightboxImage
                src={lightboxPhoto}
                alt={`${lightboxEvent.title} — photo ${lightboxPhotoIndex + 1} of ${lightboxEvent.photos.length}`}
              />
            </S.LightboxFigure>

            {lightboxEvent.photos.length > 1 ? (
              <S.LightboxNav
                type="button"
                data-dir="next"
                aria-label="Next photo"
                onClick={() => stepLightbox(1)}
              >
                <ChevronRight size={22} aria-hidden="true" />
              </S.LightboxNav>
            ) : <span aria-hidden="true" />}
          </S.LightboxStage>

          {lightboxEvent.photos.length > 1 && (
            <S.LightboxThumbs aria-label="Event photos">
              {lightboxEvent.photos.map((photoUrl, photoIdx) => (
                <S.LightboxThumb
                  key={`${photoUrl}-${photoIdx}`}
                  type="button"
                  $active={photoIdx === lightboxPhotoIndex}
                  aria-label={`View photo ${photoIdx + 1}`}
                  aria-current={photoIdx === lightboxPhotoIndex ? 'true' : undefined}
                  onClick={() => setActiveLightbox((current) =>
                    current ? { ...current, photoIndex: photoIdx } : null,
                  )}
                >
                  <img src={photoUrl} alt="" loading="lazy" />
                </S.LightboxThumb>
              ))}
            </S.LightboxThumbs>
          )}
        </S.LightboxBackdrop>
      )}
    </S.Section>
  );
}
