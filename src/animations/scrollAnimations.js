import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../lib/motion.js';

// Registers the generic scroll reveals used across sections. Elements with
// `.reveal` fade+rise once; containers with `[data-stagger]` stagger their
// direct `.reveal` children.
export function registerReveals(scope) {
  if (prefersReducedMotion()) return;

  gsap.utils.toArray('[data-stagger]').forEach((group) => {
    const items = group.querySelectorAll('.reveal');
    gsap.to(items, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power3.out',
      stagger: 0.09,
      scrollTrigger: { trigger: group, start: 'top 82%' },
    });
    items.forEach((el) => el.setAttribute('data-done', ''));
  });

  gsap.utils.toArray('.reveal:not([data-done])').forEach((el) => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 86%' },
    });
  });

  ScrollTrigger.refresh();
}
