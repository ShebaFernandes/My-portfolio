// Honour the OS setting, but allow ?motion=on / ?motion=off to override for
// previewing (handy when the environment forces reduced motion).
export const prefersReducedMotion = () => {
  if (typeof window === 'undefined') return false;
  const q = new URLSearchParams(window.location.search).get('motion');
  if (q === 'on') return false;
  if (q === 'off') return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

export const isTouch = () =>
  typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;

export const isMobile = () =>
  typeof window !== 'undefined' && window.innerWidth < 768;
