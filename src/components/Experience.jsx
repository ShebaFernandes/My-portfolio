import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EXPERIENCE } from '../data/experience.js';
import SectionHeading from './SectionHeading.jsx';
import { prefersReducedMotion } from '../lib/motion.js';

export default function Experience() {
  const root = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      // draw the vertical spine as you scroll
      gsap.to('.exp-progress', {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: '.exp-track', start: 'top 70%', end: 'bottom 75%', scrub: true },
      });
      // activate each node + reveal its content
      gsap.utils.toArray('.exp-item').forEach((item) => {
        gsap.from(item.querySelector('.exp-content'), {
          opacity: 0, x: 40, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: item, start: 'top 78%' },
        });
        ScrollTrigger.create({
          trigger: item, start: 'top 70%',
          onEnter: () => item.querySelector('.exp-dot').classList.add('is-on'),
          onLeaveBack: () => item.querySelector('.exp-dot').classList.remove('is-on'),
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={root} className="relative mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-40">
      <SectionHeading eyebrow="Engineering Experience" title="Six months, four disciplines." className="mb-6" />

      <div className="reveal mt-8 flex flex-col gap-1 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-2xl text-bone">{EXPERIENCE.company}</p>
          <p className="mt-1 font-mono text-[11px] tracking-wide2 uppercase text-gold">
            {EXPERIENCE.role} · {EXPERIENCE.period}
          </p>
        </div>
        <p className="mt-4 max-w-md text-sm font-light leading-relaxed text-muted md:mt-0 md:text-right">
          {EXPERIENCE.summary}
        </p>
      </div>

      <div className="exp-track relative mt-16 pl-8 md:pl-0">
        {/* spine */}
        <div className="absolute left-[7px] top-0 h-full w-px bg-white/10 md:left-1/2 md:-translate-x-1/2">
          <div className="exp-progress absolute inset-0 origin-top scale-y-0 bg-gradient-to-b from-gold to-gold-amber" />
        </div>

        <div className="flex flex-col gap-14">
          {EXPERIENCE.timeline.map((m, i) => (
            <div
              key={m.month}
              className={`exp-item relative md:grid md:grid-cols-2 md:gap-16 ${
                i % 2 === 0 ? '' : 'md:[direction:rtl]'
              }`}
            >
              {/* dot */}
              <span className="exp-dot absolute left-[-25px] top-1 h-3.5 w-3.5 rounded-full border border-gold/50 bg-ink-950 transition-all duration-500 md:left-1/2 md:-translate-x-1/2" />
              <div className={`exp-content card-surface rounded-2xl p-7 [direction:ltr] ${i % 2 === 0 ? 'md:col-start-2' : ''}`}>
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-4xl text-gold/40">{m.month}</span>
                  <h3 className="font-display text-2xl text-bone">{m.title}</h3>
                </div>
                <ul className="mt-4 space-y-2">
                  {m.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-sm text-bone/70">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`.exp-dot.is-on{background:#c8a24a;border-color:#eccf86;box-shadow:0 0 18px 3px rgba(200,162,74,0.6)}`}</style>
    </section>
  );
}
