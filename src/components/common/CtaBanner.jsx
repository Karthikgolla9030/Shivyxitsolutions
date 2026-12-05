import { Button } from './Button';

export function CtaBanner({
  title,
  description,
  primaryLabel = 'Contact Us',
  primaryTo = '/contact',
  secondaryLabel,
  secondaryTo = '/contact',
  primaryIsExternal = false,
  mobileCompactStack = false,
}) {
  return (
    <section id="contact-cta" className="bg-light-background py-section-sm lg:py-section-lg">
      <div className="max-w-5xl mx-auto px-page-margin lg:px-12">
        <div
          data-animate="cta"
          className="bg-ice-container border border-border-subtle rounded-lg p-gutter-lg lg:p-gutter-xl flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md lg:gap-gutter-xl"
        >
          <div className="flex flex-col gap-gutter-sm max-w-xl">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-corporate-navy">
              {title}
            </h2>
            {description && (
              <p className="font-body text-body-sm lg:text-body-lg text-slate-body">
                {description}
              </p>
            )}
          </div>
          {mobileCompactStack && secondaryLabel ? (
            <div className="shrink-0">
              {/* Industry Detail Mobile CTA Stack (< 768px): Compact, left-aligned, Schedule Consultation slightly wider */}
              <div className="flex flex-col items-start gap-2.5 md:hidden">
                {primaryIsExternal ? (
                  <Button
                    href={primaryTo}
                    variant="primary"
                    className="w-auto min-h-[40px] !justify-start !text-left !px-4 !py-2 border border-transparent"
                  >
                    <span>{primaryLabel}</span>
                  </Button>
                ) : (
                  <Button
                    to={primaryTo}
                    variant="primary"
                    className="w-auto min-h-[40px] !justify-start !text-left !px-4 !py-2 border border-transparent"
                  >
                    <span>{primaryLabel}</span>
                  </Button>
                )}

                <Button
                  to={secondaryTo}
                  variant="secondary"
                  className="w-[146px] min-h-[40px] !justify-start !text-left !px-4 !py-2 hover:bg-ice-surface"
                >
                  <span>{secondaryLabel}</span>
                </Button>
              </div>

              {/* Tablet & Desktop CTA Buttons (>= 768px): Original horizontal arrangement */}
              <div className="hidden md:flex md:flex-wrap items-center gap-gutter-sm lg:gap-gutter-md">
                {primaryIsExternal ? (
                  <Button href={primaryTo} variant="primary">
                    <span>{primaryLabel}</span>
                  </Button>
                ) : (
                  <Button to={primaryTo} variant="primary">
                    <span>{primaryLabel}</span>
                  </Button>
                )}
                <Button to={secondaryTo} variant="secondary" className="hover:bg-ice-surface">
                  <span>{secondaryLabel}</span>
                </Button>
              </div>
            </div>
          ) : (
            <div
              className={
                secondaryLabel
                  ? 'grid grid-cols-2 lg:flex lg:flex-wrap items-center gap-gutter-sm lg:gap-gutter-md shrink-0'
                  : 'flex flex-wrap items-center gap-gutter-md shrink-0'
              }
            >
              {primaryIsExternal ? (
                <Button href={primaryTo} variant="primary" fullWidthMobile>
                  <span>{primaryLabel}</span>
                </Button>
              ) : (
                <Button to={primaryTo} variant="primary" fullWidthMobile>
                  <span>{primaryLabel}</span>
                </Button>
              )}

              {secondaryLabel && (
                <Button
                  to={secondaryTo}
                  variant="secondary"
                  fullWidthMobile
                  className="hover:bg-ice-surface"
                >
                  <span>{secondaryLabel}</span>
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
