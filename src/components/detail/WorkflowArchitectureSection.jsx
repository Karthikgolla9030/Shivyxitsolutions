import { DetailSection } from './DetailSection';

/**
 * Connected domain workflow / architecture stages showing operational sequences
 * (e.g., clinical intake -> EHR sync, order checkout -> fulfillment, CI/CD release).
 */
export function WorkflowArchitectureSection({
  id = 'workflow',
  surface = 'ice',
  eyebrow,
  title,
  description,
  steps = [],
}) {
  const colsClass =
    steps.length === 3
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
        {steps.map((step, idx) => (
          <article
            key={step.title}
            data-animate="timeline-step"
            className="card-corporate p-gutter-md lg:p-gutter-lg flex flex-col justify-between gap-gutter-sm h-full"
          >
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between">
                <span className="font-mono text-mono-sm text-light-primary">
                  {step.stage || `STAGE ${String(idx + 1).padStart(2, '0')}`}
                </span>
                {step.icon && (
                  <span className="material-symbols-outlined text-brand-blue text-title-md" aria-hidden="true">
                    {step.icon}
                  </span>
                )}
              </div>
              <h3 className="font-title text-title-md text-corporate-navy">{step.title}</h3>
              <p className="font-body text-body-sm text-slate-body">{step.description}</p>
            </div>
            {step.output && (
              <p className="pt-gutter-xs border-t border-border-subtle font-label text-label-sm text-corporate-navy">
                {step.output}
              </p>
            )}
          </article>
        ))}
      </div>
    </DetailSection>
  );
}
