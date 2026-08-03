import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { PERSONAL } from '../data/personal.js';
import { prefersReducedMotion } from '../lib/motion.js';

export default function Contact() {
  const root = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('.contact-line', {
        opacity: 0, yPercent: 110, duration: 1.1, ease: 'power3.out', stagger: 0.1,
        scrollTrigger: { trigger: root.current, start: 'top 65%' },
      });
      gsap.from('.contact-btn', {
        opacity: 0, y: 24, duration: 0.8, ease: 'power3.out', stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: 'top 55%' },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={root} className="relative overflow-hidden px-6 py-32 md:px-10 md:py-48">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[50vh] w-[80vw] -translate-x-1/2 rounded-full bg-gold/10 blur-[150px]" />
      <div className="relative mx-auto max-w-4xl text-center">
        <p className="label mb-8">Let's Build</p>
        <h2 className="font-display text-5xl leading-[0.98] text-bone md:text-8xl">
          <span className="block overflow-hidden"><span className="contact-line block">Let's build something</span></span>
          <span className="block overflow-hidden"><span className="contact-line block gold-text italic">intelligent.</span></span>
        </h2>
        <p className="mx-auto mt-8 max-w-xl font-light leading-relaxed text-muted">
          Have an AI problem worth solving? I'm interested in building useful
          systems with ambitious teams.
        </p>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <a href={`mailto:${PERSONAL.email}`} data-magnetic className="contact-btn btn btn-primary rounded-full px-8 py-4 font-mono text-[11px] tracking-wide2 uppercase">
            Email me
          </a>
          <a href={PERSONAL.linkedin} target="_blank" rel="noreferrer" data-magnetic className="contact-btn btn btn-ghost rounded-full px-8 py-4 font-mono text-[11px] tracking-wide2 uppercase">
            LinkedIn
          </a>
          <a href={PERSONAL.github} target="_blank" rel="noreferrer" data-magnetic className="contact-btn btn btn-ghost rounded-full px-8 py-4 font-mono text-[11px] tracking-wide2 uppercase">
            GitHub
          </a>
        </div>
        <a
          href={PERSONAL.resume}
          target="_blank"
          rel="noreferrer"
          className="contact-btn mt-8 inline-block font-mono text-[11px] tracking-wide2 uppercase text-muted underline-offset-4 transition-colors hover:text-gold-bright hover:underline"
        >
          Download résumé ↓
        </a>
      </div>
    </section>
  );
}
