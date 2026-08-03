import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

// Lenis smooth scroll driven from the GSAP ticker so ScrollTrigger stays in
// perfect sync (no jitter). Smooth wheel is always on for a premium feel;
// touch stays native so mobile momentum never breaks. Set ?motion=off to
// disable if you specifically want native scrolling.
export function useLenis() {
  useEffect(() => {
    const disabled =
      new URLSearchParams(window.location.search).get('motion') === 'off';
    if (disabled) {
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      // easeOutExpo — quick start, long buttery glide to rest
      easing: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.6,
      smoothTouch: false, // keep native momentum on touch devices
    });

    lenis.on('scroll', ScrollTrigger.update);
    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // anchor links → smooth scroll to the target section
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const el = document.querySelector(id);
      if (el) {
        e.preventDefault();
        lenis.scrollTo(el, { offset: -10 });
      }
    };
    document.addEventListener('click', onClick);

    const refresh = setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => {
      clearTimeout(refresh);
      document.removeEventListener('click', onClick);
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);
}
