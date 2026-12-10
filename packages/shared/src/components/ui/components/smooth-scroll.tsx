'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { registerGsapScrollTrigger, ScrollTrigger } from './gsap-scroll';

export function SmoothScroll() {
  useEffect(() => {
    const hasScrollTrigger = registerGsapScrollTrigger();
    const lenis = new Lenis({
      autoRaf: true,
      anchors: true,
      allowNestedScroll: true,
      respectReducedMotion: true,
      stopInertiaOnNavigate: true,
    });

    const handleScroll = () => ScrollTrigger.update();
    if (hasScrollTrigger) {
      lenis.on('scroll', handleScroll);
    }

    return () => {
      if (hasScrollTrigger) {
        lenis.off('scroll', handleScroll);
      }
      lenis.destroy();
    };
  }, []);

  return null;
}
