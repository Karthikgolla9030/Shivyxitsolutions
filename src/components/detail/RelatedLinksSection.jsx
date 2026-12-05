import { Link } from 'react-router-dom';
import { DetailSection } from './DetailSection';

/**
 * Cross-navigation band connecting a Service, Industry, or Solution page
 * directly to complementary SHIVYX capabilities, solutions, or technologies.
 */
export function RelatedLinksSection({
  id = 'related',
  surface = 'soft',
  eyebrow = 'RELATED CAPABILITIES',
  title = 'Explore Connected Services & Solutions',
  description,
  items = [],
  techTitle,
  technologies = [],
}) {
  const colsClass =
    items.length === 2
      ? 'grid grid-cols-1 md:grid-cols-2 gap-gutter-sm lg:gap-gutter-lg items-stretch'
      : 'grid grid-cols-1 md:grid-cols-3 gap-gutter-sm lg:gap-gutter-lg items-stretch';

  return (
    <DetailSection id={id} surface={surface} eyebrow={eyebrow} title={title} description={description}>
      {items.length > 0 && (
        <div data-animate="stagger-group" className={colsClass}>
          {items.map((item) => (
            <article
              key={`${item.to}-${item.title}`}
              data-animate="stagger-item"
              className="group card-corporate-interactive p-gutter-md lg:p-gutter-lg flex flex-col justify-between gap-gutter-sm h-full"
            >
              <div className="flex flex-col gap-gutter-xs">
                {item.category && (
                  <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                    {item.category}
                  </span>
                )}
                <h3 className="font-title text-title-md text-corporate-navy">{item.title}</h3>
                <p className="font-body text-body-sm text-slate-body">{item.description}</p>
              </div>
              <div className="pt-gutter-xs border-t border-border-subtle">
                <Link
                  to={item.to}
                  className="inline-flex items-center gap-1 font-label text-label-md text-light-primary hover:text-corporate-navy uppercase tracking-wider transition-colors duration-state-change"
                >
                  <span>{item.ctaLabel || 'Explore Details'}</span>
                  <span aria-hidden="true" className="transition-transform duration-state-change group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}

      {technologies.length > 0 && (
        <div
          data-animate="reveal"
          className="card-corporate p-gutter-md lg:p-gutter-lg flex flex-col md:flex-row md:items-center justify-between gap-gutter-sm"
        >
          <span className="font-label text-label-md text-corporate-navy uppercase tracking-wider shrink-0">
            {techTitle || 'Relevant Technologies'}
          </span>
          <div className="flex flex-wrap gap-gutter-xs">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded bg-ice-surface text-corporate-navy font-label text-label-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      )}
    </DetailSection>
  );
}
