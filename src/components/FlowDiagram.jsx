// Animated architecture data-flow: nodes with a gold pulse travelling the path.
export default function FlowDiagram({ steps, id }) {
  return (
    <div className="relative flex flex-wrap items-center justify-center gap-x-1 gap-y-2 sm:flex-nowrap sm:justify-between">
      {/* animated pulse track */}
      <div className="pointer-events-none absolute inset-x-2 top-1/2 h-px -translate-y-1/2 overflow-hidden">
        <div className="h-full w-full bg-white/10" />
        <div
          className="absolute top-0 h-px w-16 bg-gradient-to-r from-transparent via-gold-bright to-transparent"
          style={{ animation: `flow-${id} 3.2s linear infinite` }}
        />
      </div>
      {steps.map((s, i) => (
        <div key={s + i} className="relative z-10 flex items-center">
          <span className="rounded-md border border-white/10 bg-ink-900 px-2.5 py-1.5 font-mono text-[9px] tracking-wide2 uppercase text-bone/75">
            {s}
          </span>
          {i < steps.length - 1 && <span className="mx-0.5 text-gold/50">→</span>}
        </div>
      ))}
      <style>{`@keyframes flow-${id}{from{left:-4rem}to{left:100%}}`}</style>
    </div>
  );
}
