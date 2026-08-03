import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { isTouch } from '../lib/motion.js';

// Custom cursor: precise dot + lagging ring (subtle trail). Expands over
// interactive elements; pulls magnetic CTAs toward the pointer.
export default function CustomCursor() {
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    if (isTouch()) return;
    const dotEl = dot.current, ringEl = ring.current;
    const rx = gsap.quickTo(ringEl, 'x', { duration: 0.5, ease: 'power3' });
    const ry = gsap.quickTo(ringEl, 'y', { duration: 0.5, ease: 'power3' });
    const dx = gsap.quickTo(dotEl, 'x', { duration: 0.12, ease: 'power2' });
    const dy = gsap.quickTo(dotEl, 'y', { duration: 0.12, ease: 'power2' });

    let magnet = null;
    const move = (e) => {
      rx(e.clientX); ry(e.clientY);
      dx(e.clientX); dy(e.clientY);
      if (magnet) {
        const r = magnet.getBoundingClientRect();
        const mx = e.clientX - (r.left + r.width / 2);
        const my = e.clientY - (r.top + r.height / 2);
        gsap.to(magnet, { x: mx * 0.3, y: my * 0.3, duration: 0.4, ease: 'power3' });
      }
    };
    const over = (e) => {
      if (e.target.closest('a,button,[data-hover]')) {
        gsap.to(ringEl, { scale: 2.2, borderColor: 'rgba(236,207,134,0.9)', duration: 0.3 });
      }
      const mg = e.target.closest('[data-magnetic]');
      if (mg) magnet = mg;
    };
    const out = (e) => {
      if (e.target.closest('a,button,[data-hover]')) {
        gsap.to(ringEl, { scale: 1, borderColor: 'rgba(200,162,74,0.5)', duration: 0.3 });
      }
      const mg = e.target.closest('[data-magnetic]');
      if (mg && mg === magnet) {
        gsap.to(magnet, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1,0.4)' });
        magnet = null;
      }
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerover', over);
    window.addEventListener('pointerout', out);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerover', over);
      window.removeEventListener('pointerout', out);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[80] hidden md:block" aria-hidden>
      <div
        ref={ring}
        className="absolute -left-4 -top-4 h-8 w-8 rounded-full border"
        style={{ borderColor: 'rgba(200,162,74,0.5)' }}
      />
      <div ref={dot} className="absolute -left-[3px] -top-[3px] h-1.5 w-1.5 rounded-full bg-gold-bright" />
    </div>
  );
}
