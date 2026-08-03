import { SKILL_GROUPS } from '../data/skills.js';
import SectionHeading from './SectionHeading.jsx';

export default function TechStack() {
  return (
    <section id="skills" className="relative mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-36">
      <SectionHeading eyebrow="Technology Stack" title="The tools I build with." className="mb-16" />

      <div className="grid gap-x-12 gap-y-12 md:grid-cols-2" data-stagger>
        {SKILL_GROUPS.map((group) => (
          <div key={group.label} className="reveal">
            <div className="mb-5 flex items-center gap-4">
              <span className="font-mono text-[11px] tracking-wide2 uppercase text-gold">{group.label}</span>
              <span className="h-px flex-1 bg-white/10" />
            </div>
            <div className="flex flex-wrap gap-2.5">
              {group.items.map((item) => (
                <span
                  key={item}
                  data-hover
                  className="cursor-default rounded-full border border-white/10 bg-white/[0.02] px-4 py-2 text-sm text-bone/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/40 hover:text-gold-bright hover:shadow-[0_6px_24px_-10px_rgba(200,162,74,0.6)]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
