import { DetailSection } from './DetailSection';

/**
 * Highlighted domain requirement band suited for security/compliance considerations,
 * integration standards, quality gates, or data governance frameworks.
 */
export function ChecklistFocusSection({
  id = 'focus',
  surface = 'soft',
  eyebrow,
  title,
  description,
  checklistTitle,
  items = [],
  tagsTitle,
  tags = [],
}) {
  return (
    <DetailSection id={id} surface={surface}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:gap-gutter-xl items-start">
        <div data-animate="reveal" className="lg:col-span-5 flex flex-col gap-gutter-sm lg:gap-gutter-md">
          {eyebrow && (
            <span className="font-label text-label-md text-light-primary uppercase tracking-wider">
              {eyebrow}
            </span>
          )}
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-corporate-navy text-balance">
            {title}
          </h2>
          {description && (
            <p className="font-body text-body-sm lg:text-body-md text-slate-body text-pretty">
              {description}
            </p>
          )}
          {tags.length > 0 && (
            <div className="flex flex-col gap-gutter-xs pt-gutter-xs">
              {tagsTitle && (
                <span className="font-label text-label-sm text-slate-body uppercase tracking-wider">
                  {tagsTitle}
                </span>
              )}
              <div className="flex flex-wrap gap-gutter-xs">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded bg-ice-surface border border-border-subtle text-corporate-navy font-label text-label-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div
          data-animate="stagger-group"
          className="lg:col-span-7 card-corporate p-gutter-md lg:p-gutter-xl flex flex-col gap-gutter-sm lg:gap-gutter-md"
        >
          {checklistTitle && (
            <h3 className="font-title text-title-md lg:text-title-lg text-corporate-navy pb-gutter-xs border-b border-border-subtle">
              {checklistTitle}
            </h3>
          )}
          <ul className="flex flex-col gap-gutter-sm">
            {items.map((item) => (
              <li
                key={item.title || item}
                data-animate="stagger-item"
                className="flex items-start gap-gutter-sm"
              >
                <span
                  className="material-symbols-outlined text-brand-blue text-title-md shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  {item.icon || 'verified_user'}
                </span>
                <div className="flex flex-col gap-0.5">
                  {item.title ? (
                    <>
                      <span className="font-title text-title-sm lg:text-title-md text-corporate-navy">
                        {item.title}
                      </span>
                      <span className="font-body text-body-sm text-slate-body">{item.description}</span>
                    </>
                  ) : (
                    <span className="font-body text-body-sm lg:text-body-md text-corporate-navy">
                      {item}
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </DetailSection>
  );
}
