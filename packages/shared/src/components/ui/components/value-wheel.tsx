'use client';

import { useRef } from 'react';
import type { MarketingBlockProps } from '../../../lib/shared/index';
import styled from 'styled-components';
import { getScrollTriggerScroller, gsap, registerGsapScrollTrigger, useGSAP } from './gsap-scroll';
import { InlineText, isInlineFieldVisible, useInlineEdit } from './inline-editable';

interface ParsedNumericValue {
  prefix: string;
  target: number;
  decimals: number;
  hasCommas: boolean;
  suffix: string;
}

function parseNumericValue(raw: string): ParsedNumericValue | null {
  const match = raw.match(/^([^\d.-]*)(-?\d[\d,]*(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const [, prefix = '', numStr = '', suffix = ''] = match;
  const cleaned = numStr.replace(/,/g, '');
  const target = Number.parseFloat(cleaned);
  if (!Number.isFinite(target)) return null;
  const decimalPart = cleaned.split('.')[1];
  return {
    prefix,
    target,
    decimals: decimalPart ? decimalPart.length : 0,
    hasCommas: numStr.includes(','),
    suffix,
  };
}

function formatNumericValue(parsed: ParsedNumericValue, current: number): string {
  const { prefix, decimals, hasCommas, suffix } = parsed;
  const fixed = decimals > 0 ? current.toFixed(decimals) : String(Math.round(current));
  if (!hasCommas) return `${prefix}${fixed}${suffix}`;
  const [intPart = '0', decPart] = fixed.split('.');
  const formattedInt = Number(intPart).toLocaleString('en-US');
  return decPart !== undefined ? `${prefix}${formattedInt}.${decPart}${suffix}` : `${prefix}${formattedInt}${suffix}`;
}

const Wheel = styled.figure`
  display: grid;
  justify-items: center;
  align-content: start;
  gap: 1rem;
  margin: 0;
  padding: 1.25rem 0.75rem;
  text-align: center;

  @container (max-width: 55rem) { padding: 0.75rem 0; gap: 0.625rem; }
  @container (max-width: 33rem) {
    grid-template-columns: 6rem minmax(0, 1fr);
    align-items: center;
    justify-items: start;
    gap: 1rem;
    text-align: start;
  }
`;

const Circle = styled.div`
  display: grid;
  place-items: center;
  width: min(100%, 16.5rem);
  aspect-ratio: 1;
  padding: 0.75rem;
  border: 0.3rem solid currentColor;
  border-radius: 50%;
  font-size: clamp(1.5rem, 4vw, 4.6rem);
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  overflow-wrap: anywhere;

  @container (max-width: 55rem) {
    width: min(100%, 11rem);
    font-size: clamp(1.375rem, 4cqi, 2.75rem);
  }
  @container (max-width: 33rem) { border-width: 0.2rem; padding: 0.25rem; }
`;

const Caption = styled.figcaption`
  max-width: 28ch;
  font-size: clamp(1rem, 1.4vw, 1.4rem);
  line-height: 1.3;
`;

export function ValueWheel({
  value,
  caption,
  circleColor = '#b16d00',
  appearance = 'outline',
  enableAnimation = true,
}: MarketingBlockProps<'valueWheel'>) {
  const inlineEdit = useInlineEdit();
  const wheelRef = useRef<HTMLElement>(null);
  const valueRef = useRef<HTMLSpanElement>(null);
  const colour = circleColor.trim() || '#b16d00';
  const filled = appearance === 'filled';
  const showCaption = isInlineFieldVisible(inlineEdit, 'caption', Boolean(caption?.trim()));
  const rawValue = value ?? '';

  useGSAP(() => {
    const wheel = wheelRef.current;
    const valueEl = valueRef.current;
    if (!wheel || !valueEl || !enableAnimation || inlineEdit?.enabled) return;
    if (!registerGsapScrollTrigger()) return;

    const parsed = parseNumericValue(rawValue);
    if (!parsed) return;

    const trigger = wheel.closest('[data-grid-row]') ?? wheel;
    const scroller = getScrollTriggerScroller(trigger);
    const motion = gsap.matchMedia();

    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const counter = { current: 0 };
      valueEl.textContent = formatNumericValue(parsed, 0);

      gsap.from('[data-value-wheel-circle]', {
        scale: 0.9,
        opacity: 0,
        duration: 0.65,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger,
          scroller,
          start: 'top 85%',
          once: true,
        },
      });

      gsap.to(counter, {
        current: parsed.target,
        duration: 1.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger,
          scroller,
          start: 'top 85%',
          once: true,
        },
        onUpdate: () => {
          valueEl.textContent = formatNumericValue(parsed, counter.current);
        },
        onComplete: () => {
          valueEl.textContent = rawValue;
        },
      });

      return () => {
        valueEl.textContent = rawValue;
      };
    }, wheel);

    return () => {
      motion.revert();
      valueEl.textContent = rawValue;
    };
  }, { scope: wheelRef, dependencies: [rawValue, enableAnimation, inlineEdit?.enabled], revertOnUpdate: true });

  return (
    <Wheel ref={wheelRef}>
      <Circle
        data-value-wheel-circle
        style={{
          borderColor: colour,
          backgroundColor: filled ? colour : undefined,
          color: filled ? '#fff' : colour,
        }}
      >
        <span ref={valueRef}>
          <InlineText field="value" value={rawValue} label="Circle value" placeholder="0" />
        </span>
      </Circle>
      {showCaption && (
        <Caption>
          <InlineText field="caption" value={caption ?? ''} label="Caption" multiline />
        </Caption>
      )}
    </Wheel>
  );
}
