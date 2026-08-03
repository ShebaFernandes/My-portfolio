import { useEffect, useRef } from 'react';
import { getPointer } from '../lib/pointer.js';
import { prefersReducedMotion, isMobile } from '../lib/motion.js';

// Lightweight ambient dust behind the whole page. Slowly floats, repels from
// the cursor, and drifts back. Skipped entirely under reduced motion.
export default function ParticleField() {
  const ref = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const pointer = getPointer();
    const dpr = Math.min(window.devicePixelRatio, 2);
    let w, h, raf;

    const resize = () => {
      w = canvas.width = window.innerWidth * dpr;
      h = canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
    };
    resize();

    const COUNT = isMobile() ? 26 : Math.min(60, Math.floor(window.innerWidth / 26));
    const parts = Array.from({ length: COUNT }, () => {
      const x = Math.random() * w, y = Math.random() * h;
      return {
        x, y, ox: x, oy: y, r: (Math.random() * 1.8 + 0.5) * dpr,
        vx: (Math.random() - 0.5) * 0.12 * dpr, vy: (Math.random() - 0.5) * 0.12 * dpr,
        a: Math.random() * 0.4 + 0.08, gold: Math.random() > 0.6,
      };
    });

    window.addEventListener('resize', resize);

    const loop = () => {
      ctx.clearRect(0, 0, w, h);
      const mx = pointer.px * dpr, my = pointer.py * dpr;
      for (const p of parts) {
        const dx = p.x - mx, dy = p.y - my;
        const dist = Math.hypot(dx, dy);
        const R = 120 * dpr;
        if (dist < R && dist > 0) {
          const f = (1 - dist / R) * 1.1;
          p.x += (dx / dist) * f;
          p.y += (dy / dist) * f;
        }
        // drift + gentle return home
        p.x += p.vx + (p.ox - p.x) * 0.003;
        p.y += p.vy + (p.oy - p.y) * 0.003;

        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        const c = p.gold ? '200,162,74' : '210,216,226';
        glow.addColorStop(0, `rgba(${c},${p.a})`);
        glow.addColorStop(1, `rgba(${c},0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-[1]" aria-hidden />;
}
