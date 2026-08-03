import { useEffect, useRef } from 'react';
import { CONSTELLATION } from '../data/skills.js';
import { getPointer } from '../lib/pointer.js';
import { prefersReducedMotion } from '../lib/motion.js';
import SectionHeading from './SectionHeading.jsx';

export default function TechConstellation() {
  const wrap = useRef(null);
  const canvas = useRef(null);

  useEffect(() => {
    const cv = canvas.current;
    const ctx = cv.getContext('2d');
    const pointer = getPointer();
    const reduce = prefersReducedMotion();
    const dpr = Math.min(window.devicePixelRatio, 2);
    let w, h, cx, cy, raf, nodes;

    const layout = () => {
      const rect = wrap.current.getBoundingClientRect();
      w = cv.width = rect.width * dpr;
      h = cv.height = rect.height * dpr;
      cv.style.width = rect.width + 'px';
      cv.style.height = rect.height + 'px';
      cx = w / 2;
      cy = h / 2;
      const maxR = Math.min(w, h) * 0.44;
      const n = CONSTELLATION.length;
      nodes = CONSTELLATION.map((label, i) => {
        const ang = i * 2.399963; // golden angle → even spread
        const r = maxR * Math.sqrt((i + 0.6) / n);
        const hx = cx + Math.cos(ang) * r;
        const hy = cy + Math.sin(ang) * r * 0.82;
        return { label, hx, hy, x: hx, y: hy, ph: i * 1.3, size: (i % 4 === 0 ? 2.6 : 1.8) * dpr };
      });
    };
    layout();

    const font = `${11 * dpr}px 'JetBrains Mono', monospace`;
    const linkDist = 150 * dpr;
    const repelR = 150 * dpr;

    const frame = (time) => {
      const t = time * 0.001;
      ctx.clearRect(0, 0, w, h);
      const rect = wrap.current.getBoundingClientRect();
      const inView = rect.bottom > 0 && rect.top < window.innerHeight;
      const mx = (pointer.px - rect.left) * dpr;
      const my = (pointer.py - rect.top) * dpr;

      // update
      for (const nd of nodes) {
        const fx = nd.hx + (reduce ? 0 : Math.cos(t * 0.5 + nd.ph) * 6 * dpr);
        const fy = nd.hy + (reduce ? 0 : Math.sin(t * 0.6 + nd.ph) * 6 * dpr);
        const dx = nd.x - mx, dy = nd.y - my;
        const d = Math.hypot(dx, dy);
        if (d < repelR && d > 0 && inView) {
          const f = (1 - d / repelR) * 10 * dpr;
          nd.x += (dx / d) * f;
          nd.y += (dy / d) * f;
        }
        nd.x += (fx - nd.x) * 0.06;
        nd.y += (fy - nd.y) * 0.06;
      }

      // links
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < linkDist) {
            ctx.strokeStyle = `rgba(200,162,74,${(1 - d / linkDist) * 0.16})`;
            ctx.lineWidth = dpr;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // nodes + labels
      ctx.font = font;
      ctx.textAlign = 'center';
      for (const nd of nodes) {
        const near = Math.hypot(nd.x - mx, nd.y - my) < repelR && inView;
        ctx.beginPath();
        ctx.arc(nd.x, nd.y, nd.size * (near ? 1.6 : 1), 0, Math.PI * 2);
        ctx.fillStyle = near ? '#eccf86' : 'rgba(200,162,74,0.75)';
        ctx.fill();
        ctx.fillStyle = near ? 'rgba(245,245,240,0.95)' : 'rgba(245,245,240,0.5)';
        ctx.fillText(nd.label, nd.x, nd.y - 12 * dpr);
      }

      if (!reduce) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    if (reduce) requestAnimationFrame(frame); // draw one static frame

    const onResize = () => layout();
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <section id="constellation" className="relative mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
      <SectionHeading eyebrow="Technology Constellation" title="The stack, in orbit." className="mb-8 text-center [&_h2]:mx-auto" />
      <div ref={wrap} className="relative mx-auto h-[70vh] max-h-[640px] w-full">
        <canvas ref={canvas} className="absolute inset-0" />
        {/* central label */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
          <p className="font-mono text-[10px] tracking-luxe uppercase text-muted">Core</p>
          <p className="font-display text-3xl text-bone md:text-4xl">
            AI <span className="gold-text italic">Engineering</span>
          </p>
        </div>
      </div>
    </section>
  );
}
