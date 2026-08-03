// Consistent eyebrow + title block used across sections.
export default function SectionHeading({ eyebrow, title, className = '' }) {
  return (
    <div className={className}>
      {eyebrow && <p className="reveal label mb-5">{eyebrow}</p>}
      <h2 className="reveal font-display text-4xl leading-[1.05] text-bone md:text-6xl">
        {title}
      </h2>
    </div>
  );
}
