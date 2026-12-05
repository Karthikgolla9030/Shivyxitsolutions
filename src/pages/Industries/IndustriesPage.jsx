import { Link } from 'react-router-dom';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { CtaBanner } from '../../components/common/CtaBanner';
import { PageHero } from '../../components/sections/PageHero';
import { INDUSTRIES_LIST } from '../../data/siteData';

export function IndustriesPage() {
  useDocumentMeta({
    title: 'Industries — SHIVYX IT SOLUTIONS',
    description:
      'Domain-focused software engineering and IT solutions for retail, healthcare, education, banking, manufacturing, real estate, and logistics.',
  });

  return (
    <>
      <PageHero
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Industries' }]}
        eyebrow="INDUSTRIES WE SERVE"
        title="Domain-Focused Technology Solutions"
        description="We combine software engineering expertise with deep industry context to deliver secure, compliant, and scalable platforms across seven core sectors."
        primaryCta={{ label: 'Discuss Your Industry', to: '/contact' }}
        secondaryCta={{ label: 'Explore Services', to: '/services' }}
        image={{
          src: '/assets/images/industries-consulting.jpg',
          alt: 'Industry consultants collaborating on enterprise digital transformation',
        }}
      />

      <section
        id="industries-grid"
        className="bg-light-background py-section-sm lg:py-section-lg border-b border-border-subtle"
      >
        <div className="max-w-7xl mx-auto px-page-margin lg:px-12 flex flex-col gap-gutter-md lg:gap-gutter-xl">
          <div
            data-animate="stagger-group"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-sm lg:gap-gutter-lg items-stretch"
          >
            {INDUSTRIES_LIST.map((ind) => (
              <article
                key={ind.title}
                data-animate="stagger-item"
                className="group card-corporate-interactive p-gutter-md lg:p-gutter-xl flex flex-col justify-between gap-gutter-sm lg:gap-gutter-md h-full"
              >
                <div className="flex flex-col gap-gutter-xs lg:gap-gutter-sm">
                  <span className="hidden lg:inline-flex w-11 h-11 rounded-lg bg-ice-surface text-brand-blue items-center justify-center">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      {ind.icon}
                    </span>
                  </span>
                  <h2 className="font-title text-title-md lg:text-title-lg text-corporate-navy">
                    {ind.title}
                  </h2>
                  <p className="font-body text-body-sm text-slate-body">{ind.description}</p>
                </div>
                <Link
                  to={`/industries/${ind.slug}`}
                  className="font-label text-label-md text-light-primary hover:text-corporate-navy uppercase tracking-wider pt-gutter-sm border-t border-border-subtle"
                >
                  Explore Industry →
                </Link>
              </article>
            ))}
          </div>

          <div
            data-animate="stagger-group"
            className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-sm lg:gap-gutter-lg items-stretch"
          >
            <article
              data-animate="stagger-item"
              className="group card-corporate-interactive p-gutter-md lg:p-gutter-xl flex flex-col justify-between gap-gutter-sm lg:gap-gutter-md h-full"
            >
              <div className="flex flex-col gap-gutter-xs lg:gap-gutter-sm">
                <span className="hidden lg:inline-flex w-11 h-11 rounded-lg bg-ice-surface text-brand-blue items-center justify-center">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    local_shipping
                  </span>
                </span>
                <h2 className="font-title text-title-md lg:text-title-lg text-corporate-navy">
                  Logistics &amp; Transportation
                </h2>
                <p className="font-body text-body-sm text-slate-body">
                  Fleet tracking, dispatch management, and real-time supply chain visibility.
                </p>
              </div>
              <Link
                to="/industries/logistics-transportation"
                className="font-label text-label-md text-light-primary hover:text-corporate-navy uppercase tracking-wider pt-gutter-sm border-t border-border-subtle"
              >
                Explore Industry →
              </Link>
            </article>

            <article className="bg-ice-container border border-border-subtle rounded-lg p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-sm lg:gap-gutter-md h-full">
              <div className="flex flex-col gap-gutter-xs lg:gap-gutter-sm">
                <span className="hidden lg:inline-flex w-11 h-11 rounded-lg bg-light-surface border border-border-subtle text-brand-blue items-center justify-center">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    tune
                  </span>
                </span>
                <h2 className="font-title text-title-md lg:text-title-lg text-corporate-navy">
                  Custom Industry Solutions
                </h2>
                <p className="font-body text-body-sm text-slate-body">
                  Tailored digital transformation and workflow automation designed for your specific operational requirements.
                </p>
              </div>
              <Link
                to="/contact"
                className="font-label text-label-md text-light-primary hover:text-corporate-navy uppercase tracking-wider pt-gutter-sm border-t border-border-subtle"
              >
                Request Custom Scope →
              </Link>
            </article>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Have an Industry-Specific Challenge?"
        description="Speak with SHIVYX IT SOLUTIONS to design a reliable platform for your sector."
        primaryLabel="Contact Us"
        primaryTo="/contact"
        secondaryLabel="Schedule a Call"
        secondaryTo="/contact"
      />
    </>
  );
}
