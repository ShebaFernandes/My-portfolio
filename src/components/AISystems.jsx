import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ARCHITECTURE } from '../data/skills.js';
import SectionHeading from './SectionHeading.jsx';
import { prefersReducedMotion } from '../lib/motion.js';

export default function AISystems() {
  const root = useRef(null);
  const [hover, setHover] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('.arch-node', {
        opacity: 0, y: 26, duration: 0.6, ease: 'power3.out', stagger: 0.12,
        scrollTrigger: { trigger: '.arch-stack', start: 'top 75%' },
      });
      gsap.to('.arch-spine-fill', {
        scaleY: 1, ease: 'none',
        scrollTrigger: { trigger: '.arch-stack', start: 'top 70%', end: 'bottom 80%', scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="systems" ref={root} className="relative mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-40">
      <SectionHeading eyebrow="Architecture" title="Systems I've built." className="mb-16" />

      <div className="grid gap-12 md:grid-cols-2 md:items-center">
        {/* node stack */}
        <div className="arch-stack relative mx-auto w-full max-w-sm">
          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/10">
            <div className="arch-spine-fill absolute inset-0 origin-top scale-y-0 bg-gradient-to-b from-gold to-gold-amber" />
          </div>
          <div className="relative flex flex-col gap-4">
            {ARCHITECTURE.map((n, i) => (
              <button
                key={n.key}
                onMouseEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                data-hover
                className={`arch-node relative z-10 rounded-xl border px-5 py-3.5 text-center font-mono text-[12px] tracking-wide2 uppercase transition-all duration-300 ${
                  hover === i
                    ? 'border-gold/60 bg-gold/10 text-gold-bright shadow-[0_0_28px_-6px_rgba(200,162,74,0.5)]'
                    : 'border-white/10 bg-ink-900 text-bone/70'
                }`}
              >
                {n.key}
              </button>
            ))}
          </div>
        </div>

        {/* description panel */}
        <div className="md:pl-6">
          <p className="font-mono text-[11px] tracking-wide2 uppercase text-gold">
            {ARCHITECTURE[hover].key}
          </p>
          <p className="mt-4 min-h-[5rem] font-display text-2xl leading-snug text-bone md:text-3xl">
            {ARCHITECTURE[hover].desc}
          </p>
          <p className="mt-6 text-sm font-light text-muted">
            Hover any layer to see how it fits — a request flows from the person,
            through the application and reasoning layers, out to tools and
            knowledge, and back.
          </p>
        </div>
      </div>
    </section>
  );
}
