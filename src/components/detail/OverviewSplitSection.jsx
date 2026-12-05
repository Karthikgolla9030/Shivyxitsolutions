import { DetailSection } from './DetailSection';

/**
 * Narrative overview split pairing context & key operational points on the left
 * with structured architectural or strategic focus cards on the right.
 */
export function OverviewSplitSection({
  id = 'overview',
  surface = 'white',
  eyebrow,
  title,
  summary,
  highlights = [],
  sideTitle,
  sideEyebrow,
  pillars = [],
}) {
  return (
    <DetailSection id={id} surface={surface}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:gap-gutter-xl items-start">
        <div data-animate="reveal" className="lg:col-span-6 flex flex-col gap-gutter-sm lg:gap-gutter-md">
          {eyebrow && (
            <span className="font-label text-label-md text-light-primary uppercase tracking-wider">
              {eyebrow}
            </span>
          )}
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-corporate-navy text-balance">
            {title}
          </h2>
          {summary && (
            <p className="font-body text-body-sm lg:text-body-md text-slate-body text-pretty">
              {summary}
            </p>
          )}
          {highlights.length > 0 && (
            <ul className="flex flex-col gap-gutter-xs pt-gutter-xs">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-gutter-xs font-body text-body-sm lg:text-body-md text-corporate-navy"
                >
                  <span
                    className="material-symbols-outlined text-brand-blue text-title-md shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div
          data-animate="stagger-group"
          className="lg:col-span-6 card-corporate p-gutter-md lg:p-gutter-xl flex flex-col gap-gutter-md"
        >
          {(sideEyebrow || sideTitle) && (
            <div className="flex flex-col gap-1 pb-gutter-xs border-b border-border-subtle">
              {sideEyebrow && (
                <span className="font-label text-label-md text-light-primary uppercase tracking-wider">
                  {sideEyebrow}
                </span>
              )}
              {sideTitle && (
                <h3 className="font-title text-title-md lg:text-title-lg text-corporate-navy">
                  {sideTitle}
                </h3>
              )}
            </div>
          )}
          <div className="flex flex-col gap-gutter-sm lg:gap-gutter-md">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                data-animate="stagger-item"
                className="flex items-start gap-gutter-sm"
              >
                <span className="w-9 h-9 rounded-md bg-ice-surface text-brand-blue inline-flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    {pillar.icon}
                  </span>
                </span>
                <div className="flex flex-col gap-0.5">
                  <h4 className="font-title text-title-sm lg:text-title-md text-corporate-navy">
                    {pillar.title}
                  </h4>
                  <p className="font-body text-body-sm text-slate-body">{pillar.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DetailSection>
  );
}
