import { DetailSection } from './DetailSection';

/**
 * Grouped technology architecture section breaking down relevant engineering
 * layers (e.g. Frontend / APIs / Cloud / BI) tailored to the selected topic.
 */
export function TechnologySection({
  id = 'technology',
  surface = 'white',
  eyebrow = 'TECHNOLOGY CONSIDERATIONS',
  title,
  description,
  groups = [],
}) {
  const colsClass =
    groups.length === 2
      ? 'grid grid-cols-1 md:grid-cols-2 gap-gutter-sm lg:gap-gutter-lg items-stretch'
      : groups.length === 4
        ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-sm lg:gap-gutter-lg items-stretch'
        : 'grid grid-cols-1 md:grid-cols-3 gap-gutter-sm lg:gap-gutter-lg items-stretch';

  return (
    <DetailSection id={id} surface={surface} eyebrow={eyebrow} title={title} description={description}>
      <div data-animate="stagger-group" className={colsClass}>
        {groups.map((group) => (
          <article
            key={group.category}
            data-animate="stagger-item"
            className="card-corporate p-gutter-md lg:p-gutter-xl flex flex-col gap-gutter-sm h-full"
          >
            <div className="flex items-center gap-gutter-xs pb-gutter-xs border-b border-border-subtle">
              {group.icon && (
                <span className="material-symbols-outlined text-brand-blue text-title-md" aria-hidden="true">
                  {group.icon}
                </span>
              )}
              <h3 className="font-title text-title-md text-corporate-navy">{group.category}</h3>
            </div>
            {group.rationale && (
              <p className="font-body text-body-sm text-slate-body">{group.rationale}</p>
            )}
            <div className="flex flex-wrap gap-gutter-xs pt-gutter-xs">
              {group.items.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded bg-ice-surface text-corporate-navy font-label text-label-sm lg:text-label-md"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </DetailSection>
  );
}
