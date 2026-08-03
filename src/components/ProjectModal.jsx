import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import FlowDiagram from './FlowDiagram.jsx';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = project ? 'hidden' : '';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} details`}
        >
          <div className="absolute inset-0 bg-ink-950/85 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            className="card-surface relative max-h-[85vh] w-full max-w-2xl overflow-auto rounded-3xl p-8 md:p-10"
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-start justify-between">
              <span className="font-mono text-[11px] tracking-wide2 text-gold">PROJECT {project.index}</span>
              <button onClick={onClose} aria-label="Close" data-hover className="font-mono text-sm text-muted transition-colors hover:text-bone">
                ✕ ESC
              </button>
            </div>

            <h3 className="mt-4 font-display text-4xl text-bone">{project.title}</h3>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="rounded-full border border-gold/30 px-3 py-1 font-mono text-[10px] tracking-wide2 uppercase text-gold-bright">
                  {t}
                </span>
              ))}
            </div>

            <p className="mt-6 font-light leading-relaxed text-bone/75">{project.blurb}</p>
            <p className="mt-4 font-light leading-relaxed text-bone/60">{project.detail}</p>

            <p className="mt-8 font-mono text-[10px] tracking-wide2 uppercase text-muted">Architecture</p>
            <div className="mt-3 rounded-xl border border-white/5 bg-ink-950/60 p-4">
              <FlowDiagram steps={project.flow} id={`${project.id}-modal`} />
            </div>

            <div className="mt-8">
              {project.link ? (
                <a href={project.link} target="_blank" rel="noreferrer" className="btn btn-primary rounded-full px-6 py-3 font-mono text-[11px] tracking-wide2 uppercase">
                  {project.linkLabel || 'Open project'} ↗
                </a>
              ) : (
                <span className="font-mono text-[10px] tracking-wide2 uppercase text-muted">
                  Link coming soon
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
