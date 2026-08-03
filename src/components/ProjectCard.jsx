import { useRef } from 'react';
import FlowDiagram from './FlowDiagram.jsx';
import { prefersReducedMotion } from '../lib/motion.js';

export default function ProjectCard({ project, onOpen }) {
  const ref = useRef(null);

  const onMove = (e) => {
    if (prefersReducedMotion()) return;
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1000px) rotateY(${px * 7}deg) rotateX(${-py * 7}deg) translateZ(10px)`;
    el.style.setProperty('--gx', `${(px + 0.5) * 100}%`);
    el.style.setProperty('--gy', `${(py + 0.5) * 100}%`);
  };
  const onLeave = () => {
    ref.current.style.transform = 'perspective(1000px) rotateY(0) rotateX(0)';
  };

  return (
    <article
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={() => onOpen(project)}
      data-hover
      className="group relative w-full min-w-0 cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-6 transition-transform duration-200 ease-out will-change-transform sm:p-8 md:p-10"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* cursor-following light */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: 'radial-gradient(500px circle at var(--gx,50%) var(--gy,50%), rgba(200,162,74,0.12), transparent 55%)' }}
      />

      <div className="relative flex items-start justify-between">
        <span className="font-mono text-[11px] tracking-wide2 text-gold">PROJECT {project.index}</span>
        <span className="translate-x-2 font-mono text-lg text-gold opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">↗</span>
      </div>

      <h3 className="relative mt-5 font-display text-3xl text-bone md:text-4xl">{project.title}</h3>
      <p className="relative mt-4 max-w-lg font-light leading-relaxed text-bone/65">{project.blurb}</p>

      {/* tech — emphasised on hover */}
      <div className="relative mt-6 flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <span key={t} className="rounded-full border border-white/10 px-3 py-1 font-mono text-[10px] tracking-wide2 uppercase text-muted transition-colors group-hover:border-gold/40 group-hover:text-gold-bright">
            {t}
          </span>
        ))}
      </div>

      {/* architecture flow */}
      <div className="relative mt-8 rounded-xl border border-white/5 bg-ink-950/60 p-4">
        <FlowDiagram steps={project.flow} id={project.id} />
      </div>

      <div className="relative mt-7 flex items-center gap-4">
        <span className="font-mono text-[11px] tracking-wide2 uppercase text-bone/80 transition-colors group-hover:text-gold-bright">
          View details →
        </span>
        {project.link && (
          <span className="font-mono text-[11px] tracking-wide2 uppercase text-gold/70">
            {project.linkLabel} ↗
          </span>
        )}
      </div>
    </article>
  );
}
