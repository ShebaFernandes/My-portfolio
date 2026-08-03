import { PERSONAL } from '../data/personal.js';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 px-6 py-10 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 md:flex-row md:justify-between">
        <span className="font-display text-lg tracking-wide2 text-bone">SHEBA FERNANDES</span>
        <span className="font-mono text-[10px] tracking-wide2 uppercase text-muted">
          AI Engineer • Generative AI • Intelligent Systems
        </span>
        <div className="flex items-center gap-6 font-mono text-[10px] tracking-wide2 uppercase text-muted">
          <a href={PERSONAL.github} target="_blank" rel="noreferrer" className="transition-colors hover:text-gold-bright">GitHub</a>
          <a href={PERSONAL.linkedin} target="_blank" rel="noreferrer" className="transition-colors hover:text-gold-bright">LinkedIn</a>
          <a href={`mailto:${PERSONAL.email}`} className="transition-colors hover:text-gold-bright">Email</a>
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-7xl text-center font-mono text-[10px] tracking-wide2 uppercase text-muted/60 md:text-right">
        © 2026 Sheba Fernandes
      </p>
    </footer>
  );
}
