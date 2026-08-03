import { PERSONAL, STATS } from '../data/personal.js';
import { useCountUp } from '../hooks/useCountUp.js';

function Stat({ stat }) {
  const [ref, value] = useCountUp(stat.value, { decimals: stat.decimals || 0 });
  const shown = stat.decimals ? value.toFixed(stat.decimals) : Math.round(value);
  return (
    <div ref={ref} className="reveal">
      <div className="font-display text-5xl text-bone md:text-6xl">
        {stat.prefix || ''}
        <span className="gold-text">{shown}</span>
        {stat.suffix || ''}
      </div>
      <div className="mt-2 font-mono text-[11px] tracking-wide2 uppercase text-muted">
        {stat.label}
      </div>
    </div>
  );
}

export default function About() {
  const { education } = PERSONAL;
  return (
    <section id="about" className="relative mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-40">
      <div className="grid gap-14 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="reveal label mb-6">About</p>
          <h2 className="reveal font-display text-4xl leading-[1.05] text-bone md:text-6xl">
            {PERSONAL.aboutHeading}
          </h2>
          <p className="reveal mt-8 max-w-xl text-lg font-light leading-relaxed text-bone/70">
            {PERSONAL.about}
          </p>

          <div className="reveal mt-10 card-surface rounded-2xl p-6">
            <p className="font-mono text-[10px] tracking-wide2 uppercase text-gold">Education</p>
            <p className="mt-3 font-display text-xl text-bone">{education.degree}</p>
            <p className="mt-1 text-muted">{education.school}</p>
            <div className="mt-3 flex gap-6 font-mono text-[11px] tracking-wide2 uppercase text-muted">
              <span>CGPA {education.cgpa}</span>
              <span>{education.period}</span>
            </div>
          </div>
        </div>

        <div className="md:col-span-5">
          <div className="grid grid-cols-2 gap-8 md:gap-10" data-stagger>
            {STATS.map((s) => (
              <Stat key={s.label} stat={s} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
