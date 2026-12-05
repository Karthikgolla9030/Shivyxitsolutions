import { CAPABILITIES_STRIP, PARTNER_TECHNOLOGIES } from '../../data/siteData';

export function PartnerMetricsSection() {
  return (
    <>
      <section aria-label="Technology partners and overview" className="bg-light-surface">
        <div className="border-b border-border-subtle">
          <div
            data-animate="reveal"
            className="max-w-7xl mx-auto px-page-margin lg:px-12 py-section-sm lg:py-gutter-xl flex flex-col items-center gap-gutter-sm lg:gap-gutter-md text-center"
          >
            <span className="font-label text-label-md text-light-primary uppercase tracking-wider">
              POWERED BY INDUSTRY-LEADING TECHNOLOGIES
            </span>
            <div className="flex flex-wrap items-center justify-center gap-x-gutter-md lg:gap-x-gutter-xl gap-y-gutter-xs lg:gap-y-gutter-sm max-w-4xl">
              {PARTNER_TECHNOLOGIES.map((tech) => (
                <span key={tech} className="font-title text-title-md text-slate-body">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-ice-surface border-b border-border-subtle">
          <div
            data-animate="reveal"
            className="max-w-4xl mx-auto px-page-margin lg:px-12 py-section-sm flex flex-col items-center text-center gap-gutter-sm lg:gap-gutter-md"
          >
            <span className="font-label text-label-md text-light-primary uppercase tracking-wider">
              YOUR TRUSTED TECHNOLOGY PARTNER
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-corporate-navy text-balance">
              Helping Businesses Build, Scale, and Innovate
            </h2>
            <p className="font-body text-body-sm lg:text-body-lg text-slate-body max-w-prose text-pretty">
              SHIVYX IT SOLUTIONS empowers organizations with cutting-edge technologies, combining AI expertise, cloud-native architectures, and engineering excellence to deliver measurable business outcomes.
            </p>
          </div>
        </div>
      </section>

      <section aria-label="Company capabilities" className="bg-light-surface border-b border-border-subtle">
        <div
          data-animate="stagger-group"
          className="max-w-7xl mx-auto px-page-margin lg:px-12 py-section-sm lg:py-gutter-lg grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-gutter-lg lg:gap-gutter-md"
        >
          {CAPABILITIES_STRIP.map((cap) => (
            <div key={cap.label} data-animate="stagger-item" className="flex items-center gap-gutter-sm">
              <span className="w-8 h-8 lg:w-9 lg:h-9 rounded bg-ice-surface text-brand-blue inline-flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md lg:text-title-lg" aria-hidden="true">
                  {cap.icon}
                </span>
              </span>
              <p className="font-body text-body-sm text-corporate-navy">{cap.label}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
