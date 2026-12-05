import { DetailSection } from './DetailSection';

/**
 * Concrete scenario / use-case cards showing real-world domain applications,
 * pairing operational context with how SHIVYX delivers the capability.
 */
export function UseCasesSection({
  id = 'use-cases',
  surface = 'white',
  eyebrow = 'KEY USE CASES',
  title,
  description,
  items = [],
}) {
  const colsClass =
    items.length === 4
      ? 'grid grid-cols-1 md:grid-cols-2 gap-gutter-sm lg:gap-gutter-lg items-stretch'
      : 'grid grid-cols-1 md:grid-cols-3 gap-gutter-sm lg:gap-gutter-lg items-stretch';

  const cardSurface = surface === 'ice' ? 'bg-light-surface' : 'bg-ice-surface';

  return (
    <DetailSection id={id} surface={surface} eyebrow={eyebrow} title={title} description={description}>
      <div data-animate="stagger-group" className={colsClass}>
        {items.map((item, idx) => (
          <article
            key={item.title}
            data-animate="stagger-item"
            className={`${cardSurface} border border-border-subtle rounded-lg p-gutter-md lg:p-gutter-xl flex flex-col justify-between gap-gutter-sm h-full`}
          >
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between gap-gutter-xs">
                <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                  {item.context || `USE CASE ${String(idx + 1).padStart(2, '0')}`}
                </span>
                {item.icon && (
                  <span className="material-symbols-outlined text-brand-blue text-title-md" aria-hidden="true">
                    {item.icon}
                  </span>
                )}
              </div>
              <h3 className="font-title text-title-md text-corporate-navy">{item.title}</h3>
              <p className="font-body text-body-sm text-slate-body">{item.description}</p>
            </div>
            {item.outcome && (
              <div className="pt-gutter-xs border-t border-border-subtle flex items-start gap-gutter-xs font-body text-body-sm text-corporate-navy">
                <span className="material-symbols-outlined text-brand-blue text-title-md shrink-0 mt-0.5" aria-hidden="true">
                  check_circle
                </span>
                <span>{item.outcome}</span>
              </div>
            )}
          </article>
        ))}
      </div>
    </DetailSection>
  );
}
