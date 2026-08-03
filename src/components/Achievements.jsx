import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ACHIEVEMENTS } from '../data/achievements.js';
import SectionHeading from './SectionHeading.jsx';
import { prefersReducedMotion, isMobile } from '../lib/motion.js';

function Trophy() {
  return (
    <svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden>
      <path d="M14 6h20v8a10 10 0 01-20 0z" fill="none" stroke="#c8a24a" strokeWidth="1.4" />
      <path d="M14 9H8a6 6 0 006 8M34 9h6a6 6 0 01-6 8" fill="none" stroke="#c8a24a" strokeWidth="1.4" />
      <path d="M20 24h8l-1 6h-6z M16 42h16M22 36h4" fill="none" stroke="#c8a24a" strokeWidth="1.4" />
      <circle cx="24" cy="12" r="2.4" fill="#eccf86" className="animate-pulseGlow" />
    </svg>
  );
}

function Card({ item, horizontal }) {
  return (
    <div
      className={`ach-card card-surface relative flex h-full shrink-0 flex-col justify-between rounded-3xl p-8 md:p-10 ${
        horizontal ? 'w-[82vw] sm:w-[440px]' : 'w-full'
      }`}
    >
      <div className="flex items-start justify-between">
        <Trophy />
        <span className="rounded-full border border-gold/40 px-3 py-1 font-mono text-[10px] tracking-wide2 uppercase text-gold-bright">
          {item.badge}
        </span>
      </div>
      <div className="mt-8">
        <h3 className="font-display text-3xl leading-tight text-bone">{item.title}</h3>
        <p className="mt-4 font-light leading-relaxed text-bone/65">{item.detail}</p>
        {item.meta.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2">
            {item.meta.map(([k, v]) => (
              <div key={k}>
                <span className="font-mono text-[10px] tracking-wide2 uppercase text-muted">{k}</span>
                <p className="text-sm text-bone/80">{v}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Achievements() {
  const root = useRef(null);
  const track = useRef(null);
  // Decide layout once: horizontal pinned scroll only when animation is allowed
  // and we're on a wide screen. Otherwise cards stack vertically (all visible).
  const [horizontal] = useState(() => !prefersReducedMotion() && !isMobile());

  useEffect(() => {
    if (!horizontal) return;
    const ctx = gsap.context(() => {
      const el = track.current;
      const distance = () => el.scrollWidth - window.innerWidth + 96;
      gsap.to(el, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    }, root);
    return () => ctx.revert();
  }, [horizontal]);

  return (
    <section
      id="achievements"
      ref={root}
      className={`relative overflow-hidden py-24 ${horizontal ? 'md:min-h-screen md:flex md:flex-col md:justify-center md:py-0' : ''}`}
    >
      <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
        <SectionHeading eyebrow="Proof of Building" title="Shipped, ranked, recognised." className="mb-12" />
      </div>
      <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
        <div
          ref={track}
          className={horizontal ? 'flex gap-6 md:w-max' : 'flex flex-col gap-6'}
        >
          {ACHIEVEMENTS.map((a) => (
            <Card key={a.title} item={a} horizontal={horizontal} />
          ))}
        </div>
      </div>
    </section>
  );
}
