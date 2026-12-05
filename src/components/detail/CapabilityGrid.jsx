import { Link } from 'react-router-dom';
import { DetailSection } from './DetailSection';

/**
 * Reusable grid of domain capabilities supporting 2- or 3-column layouts,
 * optional feature bullets per card, and optional return link.
 */
export function CapabilityGrid({
  id = 'capabilities',
  surface = 'white',
  eyebrow,
  title,
  description,
  columns = 2,
  backLink,
  items = [],
}) {
  const gridClass =
    columns === 3
      ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-sm lg:gap-gutter-lg items-stretch'
      : 'grid grid-cols-1 md:grid-cols-2 gap-gutter-sm lg:gap-gutter-lg items-stretch';

  const cardSurface = surface === 'ice' ? 'bg-light-surface' : 'bg-ice-surface';

  const actionNode = backLink ? (
    <Link
      to={backLink.to}
      className="inline-flex items-center gap-gutter-xs font-label text-label-md lg:text-label-lg text-light-primary hover:text-corporate-navy transition-colors duration-state-change"
    >
      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
        arrow_back
      </span>
      <span>{backLink.label}</span>
    </Link>
  ) : null;

  return (
    <DetailSection
      id={id}
      surface={surface}
      eyebrow={eyebrow}
      title={title}
      description={description}
      action={actionNode}
    >
      <div data-animate="stagger-group" className={gridClass}>
        {items.map((item) => (
          <article
            key={item.title}
            data-animate="stagger-item"
            className={`${cardSurface} border border-border-subtle rounded-lg p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-sm h-full`}
          >
            <div className={columns === 3 ? 'flex flex-col gap-gutter-sm' : 'flex items-start gap-gutter-md'}>
              <span className="w-10 h-10 rounded-md bg-light-surface border border-border-subtle text-brand-blue inline-flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  {item.icon}
                </span>
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-title-md text-corporate-navy">{item.title}</h3>
                <p className="font-body text-body-sm text-slate-body">{item.description}</p>
                {item.points && item.points.length > 0 && (
                  <ul className="flex flex-col gap-1 pt-gutter-xs font-body text-body-sm text-corporate-navy">
                    {item.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-gutter-xs">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-blue shrink-0 mt-2" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </DetailSection>
  );
}
