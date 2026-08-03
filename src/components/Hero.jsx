import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import AIOrb from '../three/AIOrb.jsx';
import { PERSONAL } from '../data/personal.js';
import { prefersReducedMotion } from '../lib/motion.js';

export default function Hero() {
  const root = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.25, defaults: { ease: 'power3.out' } });
      tl.from('.hero-eyebrow', { opacity: 0, y: 20, duration: 0.8 })
        .from('.hero-line', { opacity: 0, yPercent: 110, duration: 1.1, stagger: 0.12 }, '-=0.4')
        .from('.hero-sub', { opacity: 0, y: 20, duration: 0.9 }, '-=0.7')
        .from('.hero-copy', { opacity: 0, y: 20, duration: 0.9 }, '-=0.7')
        .from('.hero-cta', { opacity: 0, y: 20, duration: 0.8, stagger: 0.1 }, '-=0.7')
        .from('.hero-scroll', { opacity: 0, duration: 0.8 }, '-=0.4');
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" ref={root} className="relative min-h-screen overflow-hidden">
      {/* 3D neural core */}
      <div className="absolute inset-0 md:left-[35%]">
        <AIOrb />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_60%_50%,transparent_30%,#050505_78%)]" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 pt-28 md:px-10">
        <p className="hero-eyebrow label mb-6">{PERSONAL.tagline}</p>

        <h1 className="max-w-4xl font-display text-[13vw] leading-[0.92] text-bone md:text-8xl">
          <span className="block overflow-hidden">
            <span className="hero-line block">Building intelligent</span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-line block">systems that</span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-line block gold-text italic">actually work.</span>
          </span>
        </h1>

        <p className="hero-copy mt-8 max-w-xl font-light leading-relaxed text-muted">
          Building practical AI systems that turn complex problems into useful,
          reliable, production-ready experiences.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a href="#projects" data-magnetic className="btn btn-primary rounded-full px-7 py-3.5 font-mono text-[11px] tracking-wide2 uppercase">
            View my work
          </a>
          <a href="#contact" data-magnetic className="btn btn-ghost rounded-full px-7 py-3.5 font-mono text-[11px] tracking-wide2 uppercase">
            Let's connect
          </a>
          <a
            href={PERSONAL.resume}
            target="_blank"
            rel="noreferrer"
            className="hero-cta font-mono text-[11px] tracking-wide2 uppercase text-muted underline-offset-4 transition-colors hover:text-gold-bright hover:underline"
          >
            Download résumé ↓
          </a>
        </div>
      </div>

      <div className="hero-scroll absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2">
        <span className="font-mono text-[9px] tracking-luxe uppercase text-muted">Scroll</span>
        <span className="h-10 w-px animate-pulse bg-gradient-to-b from-gold to-transparent" />
      </div>
    </section>
  );
}
