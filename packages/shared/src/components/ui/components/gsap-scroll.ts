'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let scrollTriggerRegistered = false;

export function supportsGsapMotion(): boolean {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function';
}

export function registerGsapScrollTrigger(): boolean {
  if (!supportsGsapMotion()) {
    gsap.registerPlugin(useGSAP);
    return false;
  }
  if (!scrollTriggerRegistered) {
    gsap.registerPlugin(useGSAP, ScrollTrigger);
    scrollTriggerRegistered = true;
  }
  return true;
}

export function getScrollTriggerScroller(trigger: Element): Element | undefined {
  return trigger.closest('[data-preview-scroller]') ?? undefined;
}

export { gsap, ScrollTrigger, useGSAP };
