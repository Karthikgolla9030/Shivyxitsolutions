import { DetailSection } from './DetailSection';

/**
 * Expected business outcomes band expressing qualitative operational improvements
 * without fabricating unverified client metrics or promises.
 */
export function OutcomesSection({
  id = 'outcomes',
  surface = 'white',
  eyebrow,
  title,
  description,
  items = [],
}) {
  const colsClass =
    items.length === 4
      ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-sm lg:gap-gutter-lg items-stretch'
      : 'grid grid-cols-1 md:grid-cols-3 gap-gutter-sm lg:gap-gutter-lg items-stretch';

  const cardSurface = surface === 'ice' ? 'bg-light-surface' : 'bg-ice-surface';

  return (
    <DetailSection id={id} surface={surface} eyebrow={eyebrow} title={title} description={description}>
      <div data-animate="stagger-group" className={colsClass}>
        {items.map((item) => (
          <article
            key={item.title}
            data-animate="stagger-item"
            className={`${cardSurface} border border-border-subtle rounded-lg p-gutter-md lg:p-gutter-xl flex flex-col gap-gutter-sm h-full`}
          >
            <span className="w-10 h-10 rounded-md bg-light-surface border border-border-subtle text-brand-blue inline-flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                {item.icon || 'task_alt'}
              </span>
            </span>
            <h3 className="font-title text-title-md text-corporate-navy">{item.title}</h3>
            <p className="font-body text-body-sm text-slate-body">{item.description}</p>
          </article>
        ))}
      </div>
    </DetailSection>
  );
}
