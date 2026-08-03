import { useRef } from 'react';
import { LAB_MODULES } from '../data/skills.js';
import SectionHeading from './SectionHeading.jsx';
import { prefersReducedMotion } from '../lib/motion.js';

function Module({ mod }) {
  const ref = useRef(null);
  const onMove = (e) => {
    if (prefersReducedMotion()) return;
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(700px) rotateY(${px * 10}deg) rotateX(${-py * 10}deg) translateY(-4px)`;
  };
  const onLeave = () => {
    ref.current.style.transform = 'perspective(700px) rotateY(0) rotateX(0)';
  };
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      data-hover
      className="reveal group relative flex h-44 flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-[transform,border-color] duration-200 ease-out hover:border-gold/40"
    >
      <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gold/10 blur-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      {/* mini node cluster */}
      <div className="flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-1.5 w-1.5 rounded-full bg-gold/40 transition-all duration-300 group-hover:bg-gold-bright"
            style={{ transitionDelay: `${i * 60}ms` }}
          />
        ))}
      </div>
      <div>
        <h3 className="font-display text-2xl text-bone">{mod.key}</h3>
        <p className="mt-2 text-sm font-light leading-snug text-muted opacity-70 transition-opacity duration-300 group-hover:opacity-100">
          {mod.desc}
        </p>
      </div>
    </div>
  );
}

export default function AILab() {
  return (
    <section id="lab" className="relative overflow-hidden bg-ink-900/60 py-28 md:py-40">
      {/* animated connecting-line network */}
      <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.12]" preserveAspectRatio="none">
        <defs>
          <linearGradient id="labline" x1="0" x2="1">
            <stop offset="0" stopColor="#c8a24a" stopOpacity="0" />
            <stop offset="0.5" stopColor="#c8a24a" />
            <stop offset="1" stopColor="#c8a24a" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[18, 38, 58, 78].map((y, i) => (
          <line key={i} x1="0" y1={`${y}%`} x2="100%" y2={`${y + 6}%`} stroke="url(#labline)" strokeWidth="1" strokeDasharray="6 10">
            <animate attributeName="stroke-dashoffset" from="0" to="-160" dur={`${6 + i}s`} repeatCount="indefinite" />
          </line>
        ))}
      </svg>

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeading eyebrow="AI Lab" title="A working research environment." className="mb-16" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
          {LAB_MODULES.map((m) => (
            <Module key={m.key} mod={m} />
          ))}
        </div>
      </div>
    </section>
  );
}
