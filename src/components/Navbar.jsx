import { useEffect, useState } from 'react';
import { PERSONAL } from '../data/personal.js';

const LINKS = [
  ['About', '#about'],
  ['Experience', '#experience'],
  ['Projects', '#projects'],
  ['Skills', '#skills'],
  ['Contact', '#contact'],
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-white/5 bg-ink-950/80 backdrop-blur-md py-3'
          : 'py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-10">
        <a href="#hero" className="font-display text-lg tracking-wide2 text-bone">
          SHEBA FERNANDES
        </a>

        <nav className="hidden items-center gap-9 md:flex">
          {LINKS.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="font-mono text-[11px] tracking-wide2 uppercase text-muted transition-colors hover:text-gold-bright"
            >
              {label}
            </a>
          ))}
          <span className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
            </span>
            <span className="font-mono text-[9px] tracking-wide2 uppercase text-bone/70">
              Available for AI roles
            </span>
          </span>
        </nav>

        {/* mobile toggle */}
        <button
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="flex h-9 w-9 items-center justify-center md:hidden"
        >
          <div className="space-y-1.5">
            <span className={`block h-px w-6 bg-bone transition-transform ${open ? 'translate-y-[6px] rotate-45' : ''}`} />
            <span className={`block h-px w-6 bg-bone transition-opacity ${open ? 'opacity-0' : ''}`} />
            <span className={`block h-px w-6 bg-bone transition-transform ${open ? '-translate-y-[6px] -rotate-45' : ''}`} />
          </div>
        </button>
      </div>

      {/* mobile menu */}
      {open && (
        <nav className="border-t border-white/5 bg-ink-950/95 px-6 py-6 backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-5">
            {LINKS.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="font-mono text-xs tracking-wide2 uppercase text-muted"
              >
                {label}
              </a>
            ))}
            <span className="mt-2 font-mono text-[9px] tracking-wide2 uppercase text-gold">
              ● {PERSONAL.status}
            </span>
          </div>
        </nav>
      )}
    </header>
  );
}
