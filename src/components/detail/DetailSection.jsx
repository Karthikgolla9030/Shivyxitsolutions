const SURFACE_CLASSES = {
  white: 'bg-light-surface',
  soft: 'bg-light-background',
  ice: 'bg-ice-surface',
  container: 'bg-ice-container',
};

/**
 * Shared responsive band wrapper for all modular detail sections, guaranteeing
 * consistent SHIVYX spacing, surface cadence, and section heading hierarchy.
 */
export function DetailSection({
  id,
  surface = 'white',
  eyebrow,
  title,
  description,
  align = 'left',
  action = null,
  children,
}) {
  const bgClass = SURFACE_CLASSES[surface] || SURFACE_CLASSES.white;
  const isCentered = align === 'center';

  return (
    <section id={id} className={`${bgClass} py-section-sm lg:py-section-lg border-b border-border-subtle`}>
      <div className="max-w-7xl mx-auto px-page-margin lg:px-12 flex flex-col gap-gutter-md lg:gap-gutter-xl">
        {(eyebrow || title || description || action) && (
          <div
            data-animate="reveal"
            className={
              isCentered
                ? 'max-w-3xl lg:mx-auto lg:text-center flex flex-col lg:items-center gap-gutter-sm'
                : 'flex flex-wrap items-end justify-between gap-gutter-md'
            }
          >
            <div className={isCentered ? 'flex flex-col lg:items-center gap-gutter-sm' : 'max-w-3xl flex flex-col gap-gutter-sm'}>
              {eyebrow && (
                <span className="font-label text-label-md text-light-primary uppercase tracking-wider">
                  {eyebrow}
                </span>
              )}
              {title && (
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-corporate-navy text-balance">
                  {title}
                </h2>
              )}
              {description && (
                <p className="font-body text-body-sm lg:text-body-md text-slate-body text-pretty">
                  {description}
                </p>
              )}
            </div>
            {action}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
