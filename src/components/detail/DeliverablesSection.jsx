import { DetailSection } from './DetailSection';

/**
 * Concrete handover deliverables band, optionally paired with a technology
 * considerations or engagement readiness card when configured by the topic.
 */
export function DeliverablesSection({
  id = 'deliverables',
  surface = 'soft',
  eyebrow = 'KEY DELIVERABLES',
  title = 'What You Receive',
  deliverables = [],
  sideEyebrow,
  sideTitle,
  techStack = [],
  sideNotes = [],
}) {
  const hasSide = techStack.length > 0 || sideNotes.length > 0;

  return (
    <DetailSection id={id} surface={surface}>
      {hasSide ? (
        <div
          data-animate="stagger-group"
          className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:gap-gutter-xl items-start"
        >
          <div
            data-animate="stagger-item"
            className="lg:col-span-7 card-corporate p-gutter-md lg:p-gutter-xl flex flex-col gap-gutter-sm lg:gap-gutter-md"
          >
            <span className="font-label text-label-md text-light-primary uppercase tracking-wider">
              {eyebrow}
            </span>
            <h2 className="font-headline text-title-lg lg:text-headline-md text-corporate-navy">
              {title}
            </h2>
            <ul className="flex flex-col gap-gutter-sm font-body text-body-sm lg:text-body-md text-corporate-navy">
              {deliverables.map((item) => (
                <li key={item} className="flex items-start gap-gutter-sm">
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
          </div>

          <div
            data-animate="stagger-item"
            className="lg:col-span-5 card-corporate p-gutter-md lg:p-gutter-xl flex flex-col gap-gutter-sm lg:gap-gutter-md"
          >
            {sideEyebrow && (
              <span className="font-label text-label-md text-light-primary uppercase tracking-wider">
                {sideEyebrow}
              </span>
            )}
            {sideTitle && (
              <h3 className="font-headline text-title-lg lg:text-headline-md text-corporate-navy">
                {sideTitle}
              </h3>
            )}
            {techStack.length > 0 && (
              <div className="flex flex-wrap gap-gutter-xs">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded bg-ice-surface text-corporate-navy font-label text-label-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
            {sideNotes.length > 0 && (
              <ul className="flex flex-col gap-gutter-xs pt-gutter-xs font-body text-body-sm text-slate-body">
                {sideNotes.map((note) => (
                  <li key={note} className="flex items-start gap-gutter-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-blue shrink-0 mt-2" aria-hidden="true" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ) : (
        <div
          data-animate="reveal"
          className="card-corporate p-gutter-md lg:p-gutter-xl flex flex-col gap-gutter-md"
        >
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-md text-light-primary uppercase tracking-wider">
              {eyebrow}
            </span>
            <h2 className="font-headline text-title-lg lg:text-headline-md text-corporate-navy">
              {title}
            </h2>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm lg:gap-gutter-md font-body text-body-sm lg:text-body-md text-corporate-navy">
            {deliverables.map((item) => (
              <li key={item} className="flex items-start gap-gutter-sm">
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
        </div>
      )}
    </DetailSection>
  );
}
