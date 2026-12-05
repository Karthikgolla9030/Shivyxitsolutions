import { DetailSection } from './DetailSection';

/**
 * Problem-focused challenge grid highlighting domain bottlenecks and,
 * optionally, how SHIVYX addresses each operational friction point.
 */
export function IndustryChallengeSection({
  id = 'challenges',
  surface = 'white',
  eyebrow,
  title,
  description,
  items = [],
}) {
  const cardSurface = surface === 'ice' ? 'bg-light-surface' : 'bg-ice-surface';

  return (
    <DetailSection id={id} surface={surface} eyebrow={eyebrow} title={title} description={description}>
      <div
        data-animate="stagger-group"
        className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm lg:gap-gutter-lg items-stretch"
      >
        {items.map((item, idx) => (
          <article
            key={item.title}
            data-animate="stagger-item"
            className={`${cardSurface} border border-border-subtle rounded-lg p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-sm h-full`}
          >
            <div className="flex items-start gap-gutter-md">
              <span className="w-10 h-10 rounded-md bg-light-surface border border-border-subtle text-brand-blue inline-flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  {item.icon}
                </span>
              </span>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-mono-sm text-light-primary">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="font-title text-title-md text-corporate-navy">{item.title}</h3>
                <p className="font-body text-body-sm text-slate-body">{item.description}</p>
              </div>
            </div>

            {item.resolution && (
              <div className="pt-gutter-sm border-t border-border-subtle flex items-start gap-gutter-xs font-body text-body-sm text-corporate-navy">
                <span
                  className="material-symbols-outlined text-light-primary text-title-md shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
                <span>{item.resolution}</span>
              </div>
            )}
          </article>
        ))}
      </div>
    </DetailSection>
  );
}
