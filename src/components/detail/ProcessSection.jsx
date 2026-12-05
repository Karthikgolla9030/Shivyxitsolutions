import { DetailSection } from './DetailSection';

/**
 * Execution roadmap section supporting 3-, 4-, or 5-step delivery methodologies
 * tailored to a specific service or solution lifecycle.
 */
export function ProcessSection({
  id = 'approach',
  surface = 'ice',
  eyebrow,
  title,
  description,
  phases = [],
}) {
  const colsClass =
    phases.length === 5
      ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-gutter-sm lg:gap-gutter-md items-stretch'
      : phases.length === 3
        ? 'grid grid-cols-1 md:grid-cols-3 gap-gutter-sm lg:gap-gutter-lg items-stretch'
        : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-sm lg:gap-gutter-lg items-stretch';

  return (
    <DetailSection
      id={id}
      surface={surface}
      eyebrow={eyebrow}
      title={title}
      description={description}
      align="center"
    >
      <div data-animate="timeline-group" className={colsClass}>
        {phases.map((item, idx) => (
          <article
            key={item.title}
            data-animate="timeline-step"
            className="card-corporate p-gutter-md lg:p-gutter-lg flex flex-col gap-gutter-xs lg:gap-gutter-sm h-full"
          >
            <span className="font-mono text-mono-sm text-light-primary">
              {item.phase || `PHASE ${String(idx + 1).padStart(2, '0')}`}
            </span>
            <h3 className="font-title text-title-md text-corporate-navy">{item.title}</h3>
            <p className="font-body text-body-sm text-slate-body">{item.description}</p>
          </article>
        ))}
      </div>
    </DetailSection>
  );
}
